'use strict'
import mongoose, {Schema, model} from 'mongoose';
const COLLECTION_NAME = 'apikeys';
const DOCUMENT_NAME = 'Apikey';
// Declare the Schema of the Mongo model
var apikeySchema = new Schema({
    key:{
        type:String,
        required:true,
        unique:true,
    },
    status:{
        type:Boolean,
        default:true,
    },
    permissions:{
        type:[String],
        required:true,
        enum:['0000','1111','2222'],
    },

},{
    timestamps:true,
    collection: COLLECTION_NAME
});

//Export the model
export default model(DOCUMENT_NAME, apikeySchema, COLLECTION_NAME);
