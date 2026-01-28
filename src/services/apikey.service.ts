'use strict'
import { apiKey } from '../auth/checkAuth';
import apikeyModel from '../models/apikey.model';
import crypto from 'crypto';
const findById = async (key: string) => {
    // const newKey = await apikeyModel.create({ key: crypto.randomBytes(64).toString('hex'), permissions: ['0000'] });
    // console.log(newKey)
    const objKey = await apikeyModel.findOne({key, status:true}).lean();
    return objKey;
}
const createApiKey = async () => { 
    const newKey = await apikeyModel.create({
        key: crypto.randomBytes(64).toString('hex'),
        permissions: ['0000']
    })
    console.log('new API key created:', newKey);
    return newKey;
}
createApiKey().then(() => console.log('API key creation process completed.')).catch(err => console.error('Error creating API key:', err));
export {
    findById
}