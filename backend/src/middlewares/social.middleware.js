const jwt = require('jsonwebtoken')
const userModel = require('../model/user.model')


async function socialmiddleware(req, res, next) {
    const token = req.cookies.token
    console.log("Cookies received by server:", req.cookies);
        if(!token){
            return res.status(401).json({message: 'Unauthorized access, please login'})
        }
    
        try{
            const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY)
            // @ts-ignore
            const user = await userModel.findOne({_id: decoded.userId})
            req.user = user
            next()
    
        } catch(err){
            console.error("DEBUG: JWT Verification Error:", err.message);
            return res.status(401).json({message: 'Invalid token, please login again'})
        }
}

module.exports = socialmiddleware
