const mongoose = require('mongoose')


function coonnectToDB (){
    mongoose.connect('mongodb+srv://shivamgarade05:gxOs7cWEjedr0Qli@cluster0.dhc1lej.mongodb.net/zomato')
    .then(()=>{
        console.log('Connecte to DB');
    })
    .catch((err)=>{
        console.log('Error in conneting with DB',err);
    })
}

module.exports = coonnectToDB;