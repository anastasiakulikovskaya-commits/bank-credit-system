const {Schema, model} = require('mongoose')
const {ObjectId} = require('bson')

const ProfileInfo = new Schema({
    accountId: {type:ObjectId, required:true, unique:true},
    firstname: {type:String, required:true},
    surname: {type:String, required:true},
    lastname: {type:String},
    birth: {type:Date, required:true},
    telephone: {type:String},
    email: {type:String},
    salary: {type:Number, required:true},
    company: {type:String, required:true},
    position: {type:String, required:true},
    passportNumber: {type:String, required:true},
    passportIdentification: {type:String, required:true},
    passportDate: {type:Date, required:true},
    passportPlace: {type:String, required:true}
})

const ProfileInfoModel = model('ProfileInfo', ProfileInfo);
module.exports = ProfileInfoModel;