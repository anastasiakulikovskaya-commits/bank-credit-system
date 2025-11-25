const {Schema, model} = require('mongoose')
const {ObjectId} = require('bson')

const Credit = new Schema({
    name: {type:String, required:true},
    type: {type:String, required:true},
    description: {type:String},
    minSum: {type:Number, required:true},
    maxSum: {type:Number, required:true},
    duration: {type:String, required:true},
    percent: {type:String, required:true},
    isDeleted: {type:Boolean}
})

const CreditModel = model('Credit', Credit);
module.exports = CreditModel;