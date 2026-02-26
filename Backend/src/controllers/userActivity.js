const Message = require('../models/message');
const User = require('../models/user');
const Conversation = require('../models/conversation');
const StoreMsg = async(req,res)=>{
try{
const {conversationId,senderId,encryptedMSg,encryptedSessionKey} = req.body;
const message = await Message.create({
    conversationId,senderId,encryptedMSg,encryptedSessionKey
})
res.status(201).json({
message,
msg : "msg stored successfully in DB"
})
}
catch(error){
    res.status(500).json({
        error : error.message
    })
}
}


const Getmessage = async(req,res)=>{
console.log('run getmessage');
    try{
const {conversationId} = req.params;
const page = Number(req.query.page) || 1;
const limit = Number(req.query.limit) || 20
const skip = (page-1)*limit;
const message = await Message.find({
    conversation : conversationId
})
.sort({ createdAt : -1})
.skip(skip)
.limit(limit)
.populate("sender", " userName emailId profile_Photo");
res.status(200).json({
    messages : message.reverse(),
    page,
    limit,
});
    }
    catch(error){
        res.status(500).json({
            error : error.message,
        })
    }
}
const GetallUser = async (req,res)=>{
    console.log("get all user run");
    try{
        const page = Number(req.query.page) || 1;
        const limit = Number(req.query.limit) || 20;
        const skip = (page-1)*limit
        const totalUsers = await User.countDocuments();
        const users = await User.find()
        .sort({createdAt : -1})
        .skip(skip)
        .limit(limit);
        const hasmore = users.length + skip < totalUsers;
       res.status(200).json({
            users: users.reverse(), // reverse if you want oldest first
            page,
            limit,
            hasmore,
        });

    }
    catch(error){
        res.status(500).json({
            error : error.message,
        })
    }
}
const LastmsgUser = async(req,res)=>{
    const {id} = req.params;
    try{
        const lastusers = await Conversation.find({
            $or : [
               {userA : id},
               {userB : id}
            ]
        })
        .populate("userA", "userName phone_no profile_Photo")
.populate("userB", "userName phone_no profile_Photo")

        .sort({updatedAt : -1});
        res.status(200).json({
            users : lastusers
        })
    }
    catch(error){
        res.status(500).json({
            error : error.message,
        })
    }
}
const singleUser = async(req,res)=>{
   console.log('singleuser');
    try{
        const {id} = req.params;
        if(!id){
            throw new error("id is not present");
        }
        const user =  await User.findById(id);
        if(!user){
            throw new error('user is not present in Database');
        }
        res.status(200).json({
            user : user,
        })
        
    }
    catch(error){
        res.status(500).json({
            error : error.message,
        })
    }
}
const unseenmsg = async (req, res) => {
  console.log('unseenmsg');

  try {
    const {roomId} = req.params;
    const messages = await Message.find({
  conversation: roomId,
  status: { $in: ["sent", "delivered"] }
});
res.status(200).json(messages);

  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
};

module.exports = {StoreMsg,Getmessage,GetallUser,LastmsgUser,singleUser,unseenmsg};