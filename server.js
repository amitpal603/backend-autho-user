const express = require('express')
require('dotenv').config()
const connectDB = require('./config/db')
const userRouter = require('./routers/userRouter')

connectDB()
const app = express()

app.use(express.json())
app.use('/api',userRouter)

app.get('/',(req,res) => {
    res.send('Welcome to my Home page..')
})

const PORT = process.env.PORT

app.listen(PORT,() => {
    console.log(`Server listen on the PORT no : ${PORT}`);
    
})