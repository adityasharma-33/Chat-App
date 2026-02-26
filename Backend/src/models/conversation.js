const mongoose = require('mongoose');
const {Schema} = require('mongoose');
const ConversationSchema =  new Schema({
userA : {
    type : Schema.Types.ObjectId,
    ref : "user",
    required : true,
},
userB : {
    type : Schema.Types.ObjectId,
    ref : "user",
    required : true,
},
lastMessage : {
    type : Schema.Types.ObjectId,
    ref : "message"
}

},{
    timestamps : true
})
ConversationSchema.index({userA : 1,userB:1},{unique:true});
const Conversation = mongoose.model('conversation',ConversationSchema);
module.exports = Conversation;
