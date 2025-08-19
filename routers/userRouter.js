const express = require('express')
const router = express.Router()
const {userRegister,userLogin} = require('../controllers/userAuthoController')


router.post('/sign/user',userRegister)
router.post('/login/user',userLogin)


module.exports = router