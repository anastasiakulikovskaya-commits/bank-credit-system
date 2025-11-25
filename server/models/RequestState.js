const {Schema, model} = require('mongoose')

const RequestState = new Schema({
    name:{type:String, unique:true, required:true}
})

const RequestStateModel = model('RequestState', RequestState)
module.exports = RequestStateModel