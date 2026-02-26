const redisClient = require('../config/redis');
const status = async(req,res)=>{
    try{
         const onlineUserId = await redisClient.sMembers('online-users');
       res.status(200).json({
        online : onlineUserId,
       })
    }
    catch(error){
        res.status(500).json({
            error : error.message
        })
    }
}
module.exports = status;