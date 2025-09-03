// foodPartnermodel requiring from models folder
const foodPartnerModel = require('../models/foodpartner.model')

// user model requiring user model folder
const userModel = require('../models/user.model')

// requiring security terms
const jwt = require('jsonwebtoken')

async function authFoodPartner(req,res,next){
    // extracting token from cookie
    const {token} = req.cookies;

    // if token not there so send error 
    if(!token){
        return res.status(401).json({
            message:"token nahi hai"
        })
    }

    // if token correct then trying to check tokenand find user related to that token  and replacing the old foodpartner in the req with the new authrized foodpartner
    try {
        // decoded and object where id also present
        const decoded = jwt.verify(token,process.env.JWT_SECRET)
        // based on that id we find foodpartner 
        const foodPartner = await foodPartnerModel.findById(decoded.id)
        // setting req.foodpartner = foodpartner
        req.foodPartner = foodPartner;
        next();
    } catch (error) {
        res.status(401).json({
            message:"Invalid token"
        })
    }



}

async function authUser(req,res,next){
    const {token} = req.cookies;

    if(!token){
        return res.status(401).json({
            message:"token nahi hai"
        })
    }

    try {
        const decoded = jwt.verify(token,process.env.JWT_SECRET)
        const user = await userModel.findById(decoded.id)
        req.user = user;
        next();
    } catch (error) {
        res.status(401).json({
            message:"Invalid token"
        })
    }


}

module.exports = {authFoodPartner,authUser}