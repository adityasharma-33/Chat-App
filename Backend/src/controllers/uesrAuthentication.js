const validate = require('../utils/validator')
const bcrypt = require('bcrypt');
const User = require('../models/user');
const jwt = require('jsonwebtoken');
const LoginValidation = require('../utils/logValidator');
const redisClient = require('../config/redis')
const register = async(req,res)=>{
    console.log("register");
    try{
        validate(req.body);
        const {userName,emailId,phone_no,password} = req.body;
        req.body.password = await bcrypt.hash(password,10);
        const user = await User.create(req.body);
        const token = jwt.sign({_id : user._id,emailId : user.emailId, userName: user.userName},process.env.JWT_KEY,{expiresIn:'1h'});
        const reply = {
            _id : user._id,
            userName : user.userName,
            emailId : user.emailId,
            // encryptedPrivateKey : user.encryptedPrivateKey,
        }
        res.cookie('token',token,{maxAge:60*60*1000});
        res.status(201).json({
            user : reply,
            msg : "register succesfully"
        })
        
    }
    catch(error){
        res.status(400).send("Error:"+error.message);
        
    }
}

const login = async(req,res)=>{
    console.log("login")
    try{
        LoginValidation(req.body);
        const {id,password} = req.body;
        // const user =  await User.findOne({id});
        const user = await User.findOne({
  $or: [{ emailId: id }, { phone_no: id }]
});
        if(!user){
            throw new Error('Your Id is not register in this app')
        };
        const match =  await bcrypt.compare(password,user.password);
        if(!match){
            throw new Error("invalid credentials");
        }
        const token = jwt.sign({_id : user._id,emailId : user.emailId, userName: user.userName},process.env.JWT_KEY,{expiresIn:'1h'});
        const reply = {
            _id : user._id,
            userName : user.userName,
            emailId : user.emailId,
            profile_Photo : user?.profile_Photo || 'https://i.pinimg.com/736x/1d/ec/e2/1dece2c8357bdd7cee3b15036344faf5.jpg',
            // encryptedPrivateKey : user.encryptedPrivateKey,

        }
        res.cookie("token",token,{maxAge:60*60*1000});
        res.status(201).json({
            user : reply,
            msg : "user logged-in succesfully"
        })

    }
    catch(error){
        res.status(400).json({
            user : false,
            msg : 'invalid credential',
        })
    }
}

const logout = async(req,res)=>{
    try{
        const {token} = req.cookies;
        const payload = jwt.decode(token);
        await redisClient.set(`token : ${token}`,"Blocked");
        await redisClient.expire(`token : ${token}`,payload.exp);
        res.cookie("token",null,{expires:new Date(Date.now())});
        res.status(201).send('user loged out succesfully');

    }
    catch(error){
        res.status(401).send("Error : ",error.message);
    }
}

module.exports = {register,login,logout};