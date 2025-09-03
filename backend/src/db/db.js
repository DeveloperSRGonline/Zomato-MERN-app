const mongoose = require('mongoose')


function coonectToDB (){
    mongoose.connect(process.env.MONGO_URI)
    .then(()=>{
        console.log('Connecte to DB');
    })
    .catch((err)=>{
        console.log('Error in conneting with DB',err);
    })
}

module.exports = coonectToDB;