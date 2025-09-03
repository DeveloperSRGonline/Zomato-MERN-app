require('dotenv').config()
const express = require('express')
const cookieParser = require('cookie-parser')

// requiring routes
const authRoutes = require('../src/routes/auth.routes')
const foodRoutes = require('../src/routes/food.routes')

// server create
const app = express()

// middlewares
app.use(express.json())
app.use(cookieParser())

//using routes
app.use('/api/auth',authRoutes)
app.use('/api/food',foodRoutes)


module.exports = app;