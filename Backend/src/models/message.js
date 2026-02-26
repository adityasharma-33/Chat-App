const mongoose = require('mongoose');
const {Schema} = mongoose;
const MessageScheam = new Schema({
    conversation : {
        type : Schema.Types.ObjectId,
        ref : "conversation",
        required : true,
    },
    sender : {
        type : Schema.Types.ObjectId,
        ref : 'user',
        required : true,
    },
    // encryptedMsg : {
    //     type : String,
    //     required : true,
    // },
    // encryptedSessionKey: {
    //     type : String,
    //     required : true,
    //   },
      msg : {
    type : String,
    required : true,
    },
     status: {
      type: String,
      enum: ["sent", "delivered", "seen"],
      default: "sent"
    }
},
{ timestamps: true });
const Message = mongoose.model('message',MessageScheam);
module.exports = Message;