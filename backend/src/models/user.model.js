const mongoose = require('mongoose')

// user schema(structure) creating
const userSchema = new mongoose.Schema({
    fullName:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String
    }
},{
    timestamps:true
})

// user model creating for saving the user in mongodb
const userModel = mongoose.model('users',userSchema)

// exporting the usermodel
module.exports = userModel;


