const Message = require('../models/message');
const Conversation = require('../models/conversation');
const SaveMsg = async(userId,roomId,msg)=>{
    
 const message = await Message.create({
        conversation : roomId,
        sender : userId,
        msg : msg,
    });
        await Conversation.findByIdAndUpdate(roomId, {
            lastMessage: message._id
        });
    
   return message;
   
}

module.exports = SaveMsg;