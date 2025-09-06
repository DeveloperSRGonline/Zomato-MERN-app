const foodPartnerModel = require('../models/foodpartner.model')
const foodModel = require('../models/food.model')


async function getFoodPartnerById(req,res){

    const foodPartnerId = req.params.id;

    const foodPartner = await foodPartnerModel.findById(foodPartnerId) 
    const foodItemsByFoodPartner = await foodModel.find({foodPartner:foodPartnerId})

    if(!foodPartner){
        return res.status(404).json({
            message:"Food partner not found"
        })
    }

    res.status(200).json({
        message:"Food partner fetched successfully",
        foodPartner:{
            ...foodPartner.toObject(),// This part takes all the properties from the foodPartner database object and copies them into the new JSON object.
            totalMeals:foodItemsByFoodPartner.length,
            foodItems:foodItemsByFoodPartner
        }
    })

}

module.exports = getFoodPartnerById;

/*
    message: A string confirming that the food partner was successfully fetched.

foodPartner: An object containing the food partner's details.

...foodPartner.toObject(): This part takes all the properties from the foodPartner database object and copies them into the new JSON object.

totalMeals: foodItemsByFoodPartner.length: This part adds a new property called totalMeals. Its value is the number of items in the foodItemsByFoodPartner array. This is likely a count of all the meals associated with that specific food partner.
*/