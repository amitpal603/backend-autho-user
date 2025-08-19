const User = require('../models/userSchema')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
require('dotenv').config()

const userRegister = async(req,res) => {
    const {userName,Email,Password} = req.body

    try {
        const checkExitsUser = await User.findOne({$or : [{userName},{Email}]})

        if(checkExitsUser)
        {
            return res.status(400).json({
                success: false,
                message: 'User already exist'
            })
        }

        const salt = await bcrypt.genSalt(10)
        const hasPassword = await bcrypt.hash(Password,salt)

        const newUser = new User({
            userName,
            Email,
            Password:hasPassword
        })
        await newUser.save()

        res.status(201).json({
            success : true,
            message: "user Sign-up successFully.."
        })
        
        
    } catch (error) {
        console.log(error.message);
        res.status(500).json({
            message: 'Internal server Error'
        }) 
    }
}

const userLogin  = async(req,res) => {
    const {Email,Password} = req.body
    try {
        const user = await User.findOne({Email})

        if(!user){
            res.status(400).json({
                success: false,
                message: 'Go to the sign-up your account and again login'
            })
        }

        const isPassword = await bcrypt.compare(Password,user.Password)
        
        if(!isPassword){
            res.status(400).json({
                success: false,
                message: 'Invalid Email or Password'
            })
        }

        const accessToken = jwt.sign({
            userId: user._id,
            userName: user.userName
        },process.env.private_key_jwt,{
            expiresIn: '9m'
        }) 

        res.status(200).json({
            success: true,
            message: 'login successFully..',
            accessToken
        })
    } catch (error) {
         console.log(error.message);
        res.status(500).json({
            message: 'Internal server Error'
        })
    }
}
module.exports = {userRegister,userLogin}