const express = require('express');
const { authUser } = require('../middlewares/auth.middlewares');
const getFoodPartnerById = require('../controllers/food-partner.controller');


const router = express.Router()

router.get('/:id',authUser,getFoodPartnerById)



module.exports = router;