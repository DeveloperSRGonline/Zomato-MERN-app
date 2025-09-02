// app require
const app = require('./src/app')

// reqqiring connectToDB function 
const connectToDB = require('./src/db/db')

// calling connectToDB function
connectToDB()


// server start
app.listen(3000,()=>{
    console.log('Server is running on port 3000');
}) 