require('dotenv').config()
const express = require('express')
const cookieParser = require('cookie-parser')

// requiring routes
const authRoutes = require('../src/routes/auth.routes')


const app = express()// server create

// middlewares
app.use(express.json())
app.use(cookieParser())

//using routes
app.use('/api/auth',authRoutes)

module.exports = app;