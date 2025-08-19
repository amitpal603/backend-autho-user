const mongoose = require('mongoose')
require('dotenv').config()

const connectDB = async() => {
    try {
        mongoose.connect(process.env.MONGODB_URI)
        console.log('connect your Database successFully..');
        
    } catch (error) {
        console.log(error.message);
        process.exit(1)
        
    }
}
module.exports = connectDB