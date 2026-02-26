const express = require('express');
const authRouter = express.Router();
const {register,login,logout,} = require('../controllers/uesrAuthentication')
const userMiddleware = require('../middleware/userMiddleware')

authRouter.post("/register",register);
authRouter.post("/login",login);
authRouter.post("/logout",userMiddleware,logout);
authRouter.get("/checkauth",userMiddleware,(req,res)=>{
    try{
const user = req.result;
const reply = {
    _id : user._id,
    userName : user.userName,
    emailId : user.emailId,
    profile_Photo : user?.profile_Photo || 'https://i.pinimg.com/736x/1d/ec/e2/1dece2c8357bdd7cee3b15036344faf5.jpg',
}
res.status(201).json({
    user : reply,
    message : "user is Authenticated",
})
    }
    catch(error){
        res.status(400).send("Error : ",error.message);
    }

})

// authRouter.post("/deleteProfil")
module.exports = authRouter;