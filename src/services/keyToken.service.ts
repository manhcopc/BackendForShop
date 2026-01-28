'use strict';
// import keyTokenModel from '../models/keytoken.model';
import keytokenModel from '../models/keyToken.model';
class KeyTokenService {
    static createKeyToken = async ({userId, publicKey, privateKey, refreshToken}:{userId: string, publicKey: string, privateKey: string, refreshToken: string}) => {
        try {
            // const publicKeyString = publicKey.toString();
            // const token = await keytokenModel.create({  user: userId, publicKey: publicKeyString, privateKey });
            // Level 0
            // const token = await keytokenModel.create({  user: userId, publicKey, privateKey });

            // return token ? token.publicKey : null;
            // Level xxx
            const filter = { user: userId }, update = {
                publicKey, privateKey, refreshTokensUsed: [], refreshToken
            }, options = { upsert: true, new: true };
            
            const tokens = await keytokenModel.findOneAndUpdate(filter, update, options);

            return tokens ? tokens.publicKey : null;
        } catch (error) {
            return error;
        }
    }
}

export default KeyTokenService;