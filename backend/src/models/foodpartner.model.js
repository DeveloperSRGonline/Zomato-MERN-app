const mongoose = require('mongoose');


// creating schema for foodpartner
const foodpartnerSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true,
    },
    email:{
        type:String,
        required:true,
    },
    password:{
        type:String,
        required:true,
    }
})

// creating model for foodpartner
const foodPartnerModel = mongoose.model('foodPartner',foodpartnerSchema);


// exporting the model to use in controller
module.exports = foodPartnerModel;