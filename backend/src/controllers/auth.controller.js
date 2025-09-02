const userModel = require('../models/user.model')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')




const registerUser = async (req,res) =>{
    const {fullName,email,password} = req.body;

    const isUserAlreadyExist = await userModel.findOne({email})

    if(isUserAlreadyExist){
        return res.status(409).json({
            message:"User already exists"
        })
    }  


// 43:25





    const hashedPassword = await bcrypt.hash(password,10)

    const newUser = await userModel.create({
        fullName,
        email,
        password:hashedPassword
    })

    const generatedToken = jwt.sign({id:newUser._id},process.env.JWT_SECRET)

    res.cookie('token',generatedToken)

    res.status(201).json({
        message:"User registered successfully",
        user:{
            _id:newUser._id,
            fullname:newUser.fullName,
            email:newUser.email
        }
    })
}   

module.exports = {registerUser}