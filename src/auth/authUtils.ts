'use strict'
import jwt, { SignOptions } from 'jsonwebtoken'

const createTokenPair = async (
  payload: object,
  publicKey: string,   // giữ param để không phải sửa nhiều nơi (thực tế sẽ là secret)
  privateKey: string   // giữ param để không phải sửa nhiều nơi (thực tế sẽ là secret)
) => {
  try {
    // Với HS256: secret là string, không cần keypair bất đối xứng
    const secret = privateKey

    const signOptionsAccess: SignOptions = {
      algorithm: 'HS256',
      expiresIn: '2 days',
    }

    const signOptionsRefresh: SignOptions = {
      algorithm: 'HS256',
      expiresIn: '7 days',
    }

    const accessToken = jwt.sign(payload, secret, signOptionsAccess)
    const refreshToken = jwt.sign(payload, secret, signOptionsRefresh)

    // Verify thử để debug (HS256 verify dùng cùng secret)
    jwt.verify(accessToken, secret)

    return { accessToken, refreshToken }
  } catch (error) {
    console.log('createTokenPair error', error)
    throw error
  }
}

export { createTokenPair }