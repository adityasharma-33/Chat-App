import socket from "./SockeSetup";
const Room = (otherId)=>{
    const id = null;
socket.emit("join-room",({otherId}));
socket.on("room-joined",({roomId})=>{
id = roomId;
})
return id;
}

export default Room;