const jwt = require('jsonwebtoken');
const redisClient = require('../config/redis')
const User = require('../models/user')
const userMiddleware = async(req,res,next)=>{
    console.log("middleware run");
    try{
        console.log("1");
 const {token} = req.cookies;
    if(!token){
        throw new Error("Token is not present");
        
    }
    const payload = jwt.verify(token,process.env.JWT_KEY);
    const {_id} = payload;
    if(!_id){
        throw new Error("Invalid Token");
    }
    const result = await User.findById(_id);
    if(!result){
    throw new Error("Invalid user");
    }
    const isBlocked = await redisClient.exists(`token : ${token}`);
    if(isBlocked){
        throw new Error("invalid token")
    }
    req.result = result;
    next();
    }
    catch(error){
        console.log('15')
        console.log("middleware error : ",error);
        res.status(403).json({
            error: "unAuthorized token",
            msg : error.message,
            
        })
    }
    
}
module.exports = userMiddleware;