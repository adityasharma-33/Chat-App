import { useEffect, useState } from "react";
import socket from "../Utils/SockeSetup";
import { useNavigate } from "react-router";

function UserList({ allUsers }) {
  console.log(allUsers);
  const navigate = useNavigate();
  const handleClick = (otherUserId)=>{
    const payload = {otherUserId};
    console.log(otherUserId);
    console.log('clicked');
    if(socket.connected){
socket.emit('join-room',payload);
    }
     else {
    socket.once("connect", () => {
      socket.emit("join-room",payload);
    });
  }
   
    
  }
  useEffect(()=>{
    socket.on('room-joined',({roomId,id})=>{
      console.log('join succesfully')
     navigate(`/chat/${id}/${roomId}`);
    });
     return () => {
      socket.off("room-joined");
    };
  },[]);
  
  return (
    <div className="space-y-2">
      {allUsers?.map((user) => (
        <div
          key={user._id}
          onClick={() => handleClick(user._id)}
          className="
            flex items-center gap-4 p-3 rounded-xl cursor-pointer
            bg-gray-800 hover:bg-gray-700
          "
        >
          {/* Avatar */}
          <div
            className={`
              avatar
              ${user.online ? "avatar-online" : ""}
            `}
          >
            <div
              className={`
                w-11 rounded-full
                shadow-md
                ${user.online ? "ring ring-green-400 ring-offset-2 ring-offset-gray-800" : ""}
              `}
            >
              {user.profile_Photo ? (
                <img
                  src={user.profile_Photo}
                  alt={user.userName || "User"}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gray-600 text-white text-lg font-bold">
                  {user.userName?.[0]?.toUpperCase() || "U"}
                </div>
              )}
            </div>
          </div>

          {/* User Info */}
          <div className="flex-1">
            <p className="font-semibold text-white leading-tight">
              {user.userName
                ? user.userName.charAt(0).toUpperCase() +
                  user.userName.slice(1)
                : "Unknown User"}
            </p>

            <p
              className={`text-xs mt-0.5 ${
                user.online ? "text-green-400" : "text-gray-400"
              }`}
            >
              {user.online ? "Online" : "Offline"}
            </p>
          </div>

          {/* Status Dot */}
          <div className="pr-1">
            {user.online && (
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500" />
              </span>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

export default UserList;
