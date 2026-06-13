const userModel = require('../model/user.model')
const jwt = require('jsonwebtoken')
//bcrypt convert password into non readable encrypted text
const bcrypt = require('bcryptjs')

async function registerController(req,res){
    const {username, password} = req.body;
    const existinguser = await userModel.findOne({
        username
})

    if (existinguser) {
        return res.status(409).json({
            message: 'User already exists'
        })
    }

    const user = await userModel.create({
        username,
        //hash means one way conversion it converts password into encrypted text but dont convert back into original
        password: await bcrypt.hash(password, 10)
    })
    const token = jwt.sign({id: user._id}, process.env.JWT_SECRET_KEY)
    res.cookie('token', token)
    res.status(201).json({
        message: 'User registered successfully',
        user,
        token
    })
}

async function loginController(req,res){
    const {username , password}= req.body
    const user = await userModel.findOne({username})
    if(!user){
        return res.status(400).json({message: "User not Found!"})
    }

    const isPasswordMatch = await bcrypt.compare(password, user.password)
    if(!isPasswordMatch){
        return res.status(400).json({message: "invalid password!"})
    }

    const token = jwt.sign({id:user._id}, process.env.JWT_SECRET_KEY)
    res.cookie("token", token)
    res.status(200).json({
        message: "User logged in successfully",
        user:{
            username: user.username,
            id: user._id
        }
    })
}

module.exports=  {registerController, loginController}
