const express = require('express')
const { registerUser } = require('../controllers/auth.controller')



const router = express.Router()

router.post('/user/register',registerUser)
// router.post('/user/login',loginUser)
// router.post('/user/logout',logoutUser)



module.exports = router;