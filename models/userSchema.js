const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    userName: {
        type: String,
        required: [true,'user name must be required'],
        unique: true
    },
    Email: {
        type: String,
        required: [true,'Email must be required'],
        unique: true
    },
    Password: {
        type: String,
        required: true,
    }
},{timestamps: true})

const User = mongoose.model('User',userSchema)

module.exports = User