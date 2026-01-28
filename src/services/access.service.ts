import shopModel from "../models/shop.model";
import bcrypt from "bcrypt";
import crypto from "crypto";
import keyTokenService from "./keyToken.service";
import { createTokenPair } from "../auth/authUtils";
import { getInfoData } from "../utils";
import { BadRequestError } from "../core/error.response";
import { findByEmail } from "./shop.service";

const RoleShop = {
  SHOP: 'SHOP',
  ADMIN: 'ADMIN',
  EDITER: 'EDITER',
  WRITER: 'WRITER',
}

class AccessService {
  /**
   1 - Check email in db
   2 - match password
   3 - create AccessToken & RefreshToken and save
   4 - generate tokens
   5 - get data return login
   */
  static login = async ({ email, password }: { email: string, password: string, refreshToken?: string }) => {
    const foundShop = await findByEmail(email);
    if (!foundShop) {
      throw new BadRequestError('Error: Shop not registered')
    }

    const match = await bcrypt.compare(password, foundShop.password);
    if (!match) {
      throw new BadRequestError('Error: Password not match')
    }

    // HS256 secret (một chuỗi bất kỳ đủ dài)
    const secret = crypto.randomBytes(64).toString('hex');

    const tokens = await createTokenPair(
      { userId: foundShop._id.toString(), email },
      secret,
      secret
    );

    if (!tokens) {
      throw new BadRequestError('Error: Failed to generate tokens');
    }

    await keyTokenService.createKeyToken({
      userId: foundShop._id.toString(),
      refreshToken: tokens.refreshToken,
      publicKey: secret,
      privateKey: secret
    });

    return {
      code: 200,
      metadata: {
        shop: getInfoData({ fields: ['_id', 'name', 'email', 'role', 'status'], object: foundShop }),
        tokens
      },
      message: 'Login successful',
      status: 'success'
    }
  }

  static signup = async ({ name, email, password }: { name: string, email: string, password: string }) => {
    // s1: check email exists
    const holderShop = await shopModel.findOne({ email }).lean();
    if (holderShop) {
      throw new BadRequestError('Error: Shop already registered')
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const newShop = await shopModel.create({ name, email, password: passwordHash, role: [RoleShop.SHOP] });

    if (!newShop) {
      throw new BadRequestError('Error: Cannot create shop')
    }

    // HS256 secret
    const secret = crypto.randomBytes(64).toString('hex');

    const tokens = await createTokenPair(
      { userId: newShop._id.toString(), email },
      secret,
      secret
    );

    if (!tokens) {
      throw new BadRequestError('Error: Failed to generate tokens');
    }

    const keyStore = await keyTokenService.createKeyToken({
      userId: newShop._id.toString(),
      refreshToken: tokens.refreshToken,
      publicKey: secret,
      privateKey: secret
    });

    if (!keyStore) {
      throw new BadRequestError('Key token error');
    }

    return {
      code: 201,
      metadata: {
        shop: getInfoData({ fields: ['_id', 'name', 'email', 'role', 'status'], object: newShop }),
        tokens
      },
      message: 'User created successfully',
      status: 'success'
    }
  }
}

export default AccessService;