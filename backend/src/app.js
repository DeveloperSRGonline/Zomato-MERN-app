require('dotenv').config()
const express = require('express')
const cookieParser = require('cookie-parser')
const cors = require('cors')

// requiring routes
const authRoutes = require('../src/routes/auth.routes')
const foodRoutes = require('../src/routes/food.routes')
const foodPartner = require('./routes/food-partner.routes')

// server create
const app = express()

// middlewares
app.use(cors({
    origin:['http://localhost:5173'],
    credentials:true
}))
app.use(express.json())
app.use(cookieParser())

//using routes
app.use('/api/auth',authRoutes)
app.use('/api/food',foodRoutes)
app.use('/api/food-partner',foodPartner)


module.exports = app;