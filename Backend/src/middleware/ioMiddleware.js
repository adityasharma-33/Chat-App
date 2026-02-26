const jwt = require('jsonwebtoken');
const User = require('../models/user');
const redisClient = require('../config/redis');
const ioMiddleware = async (socket, next) => {
    try {
        const token = socket.handshake.headers.cookie
            ?.split("; ")
            .find(row => row.startsWith("token="))
            ?.split("=")[1];
            
            if(!token){
                throw new Error("Invalid Token");
            }
            const payload = jwt.verify(token,process.env.JWT_KEY);
            const {_id} = payload;
            if(!_id){
                throw new Error("Invalid Token");
            }
            const user = await User.findById(_id);
            if(!user){
                throw new Error("Invlaid user");
            }
            const isBlocked =  await redisClient.exists(`token : ${token}`);
            if(isBlocked){
                throw new Error("Invalid Token");
            }
            socket.user = user;
            next();

}
    catch (error) {
            console.log("Socket auth error:", error.message);
        next(new Error("Unauthorized"));
    }
}

module.exports = ioMiddleware;

