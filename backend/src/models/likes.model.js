const mongoose = require('mongoose')


const likesSchema = new mongoose.Schema({
    users:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'users',
        required:true
    },
    food:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'food',
        required:true
    }
},{
   timestamps:true
})


const likeModel = mongoose.model('likes',likesSchema)

module.exports = likeModel;