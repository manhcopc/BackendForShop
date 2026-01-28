// 'use strict';
import mongoose, { Schema, model} from 'mongoose';
// const  mongoose = require('mongoose'); // Erase if already required
const DOCUMENT_NAME = 'Key';
const COLLECTION_NAME = 'keys';

var keyTokenSchema = new Schema({
    user:{
        type:Schema.Types.ObjectId,
        required:true,
        ref:'Shop',
    },
    publicKey:{
        type:String,
        required:true,
    },
    privateKey:{
        type:String,
        required:true,
    },
    refreshTokensUsed: {
        type: Array, default: []
    },
    refreshToken: {
        type: String, required: false,
    }
}, {
    timestamps: true,
    collection: COLLECTION_NAME
});

//Export the model
// module.exports = model(DOCUMENT_NAME, keyTokenSchema);
export default model(DOCUMENT_NAME, keyTokenSchema);