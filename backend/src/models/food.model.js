const mongoose = require('mongoose')

// foodSchema creating 
const foodSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true,
    },
    video:{
        type:String,
        required:true,
    },
    description:{
        type:String,
    },
    foodPartner:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'foodPartner',
    }
})


// foodmodel creating
const foodModel = mongoose.model('food',foodSchema)

module.exports = foodModel;