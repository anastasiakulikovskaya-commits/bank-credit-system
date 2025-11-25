const {Schema, model} = require('mongoose')
const {ObjectId} = require('bson')

const CreditRequest = new Schema({
    creditId: {type:ObjectId, required:true},
    profileId: {type:ObjectId, required:true},
    date: {type:Date, required:true},
    state:{type:String, required:true, ref:'RequestState'},
    description: {type:String},
    sum: {type:Number, required:true},
})

const CreditRequestModel = model('CreditRequest', CreditRequest);
module.exports = CreditRequestModel;