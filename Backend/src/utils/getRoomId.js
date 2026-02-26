
const Conversation = require('../models/conversation');
const CreateConversationid  = async(userA,userB)=>{
    console.log(userA,userB);
    const [first,second] = [
        userA.toString(),
        userB.toString(),
    ].sort();
    let conversation = await Conversation.findOne({
        userA: first,
        userB: second,
    })
    if(!conversation){
        conversation = await Conversation.create({
            userA: first,
            userB : second,
        })
    }
    return conversation;
}
module.exports = CreateConversationid;
