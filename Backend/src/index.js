require('dotenv').config();
const express = require('express');
const http = require('http');
const {Server} = require('socket.io');
const app = express();
const main = require('./config/db');
const authRouter = require('./routers/userAuth');
const redisClient = require('./config/redis')
const cookieParser = require('cookie-parser');
const ioMiddleware = require('./middleware/ioMiddleware')
const User = require('./models/user');
const server = http.createServer(app);
const UserPicture = require('./routers/userProfile')
const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"],
    credentials: true,
  },
});
const conversationId = require('./utils/getRoomId')
const statusRouter = require('./routers/userStatus');
const SaveMsg = require('./utils/savemsg');
const ActvityRouter = require('./routers/useractivity');
const Message = require('./models/message')
const cors = require('cors');
app.use(
    cors({
        origin : "http://localhost:5173",
        credentials : true,
    })
);
app.use(express.json());
app.use(cookieParser());
app.use("/user",authRouter);
app.use("/users/check",statusRouter);
app.use("/activity",ActvityRouter);
app.use("/profile",UserPicture);
io.use(ioMiddleware);
 io.on('connection',(socket)=>{
    redisClient.sAdd('online-users', socket.user._id.toString());
    socket.broadcast.emit("user-online",socket.user._id);
            console.log("user connected");
            socket.on("message",async({roomId,message})=>{
                try{
                    let msg = await SaveMsg(socket.user._id,roomId,message);
               socket.to(roomId).emit("new-message",msg);
                }
               catch(error){
                console.log("error: ",error.message)
               }
               
            })
            // typing
            socket.on('typing',({conversationId})=>{
                socket.to(conversationId).emit("user-typing",{
                    userId : socket.user_id,
                })
            })
            socket.on('stop-typing',({conversationId})=>{
                socket.to(conversationId).emit('user-stop-typing',{
                    userId : socket.user_id
                })
            })
            // room join
            socket.on('join-room',async({otherUserId})=>{
                console.log("join room");
                const myId = socket.user._id;
                const conversation = await conversationId(myId,otherUserId);
                const roomId = conversation._id.toString();
                const id = otherUserId
                socket.join(roomId);

                // send room id to the client 
                socket.emit("room-joined",{roomId,id})
            })
            // Delivered ACk
            socket.on('message-delivered',async({messageId,conversationId})=>{
                try{
 await Message.findByIdAndUpdate(messageId,{status : "delivered"});
                socket.to(conversationId).emit("message-status-updated",{
                    messageId,
                    status : "delivered"
                })
                }
                catch(error){
                    console.log("error : ",error.message);
                }
               
            })
            // Seen Ack
            socket.on('message-seen',async({messageId,conversationId})=>{
                try{
                    await Message.findByIdAndUpdate(messageId,{status : "seen"});
                    socket.to(conversationId).emit('message-seen-successfully',({
                        messageId,
                        status : "Seen"
                    }))
                }
                catch(error){
                    console.log("error: ",error.message)
                }
            })
            socket.on("disconnect",()=>{
                redisClient.sRem('online-users', socket.user._id.toString());
                socket.broadcast.emit("user-offline",socket.user._id);
                console.log("user disconnect");
            })
        })

const InitialConnnection = async()=>{
    try{
        await Promise.all([main(),redisClient.connect()]);
        console.log('connected to DB');

        server.listen(process.env.PORT,()=>{
    console.log('listening at port no:',process.env.PORT);
})
    }
    catch(error){
        console.log("error",error);
    }
}

InitialConnnection();