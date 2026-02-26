import { use, useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Navigate, useNavigate } from "react-router";
import socket from "../Utils/SockeSetup";
import axiosClient from "../Utils/Axios";
function ConversationuserList({users}){
  const [onlineuser,setOnlineuser] = useState([]);
  const [convUsers,setconvUsers] = useState([]);
    console.log(users);
    const {user} = useSelector((state)=> state.auth);
    const navigate = useNavigate();
    async function getonlineuser(){
      const response = await axiosClient.get("/users/check/online-offline-status");
      setOnlineuser(response.data.online);
    }
   useEffect(()=>{
    const Convuser = users.map((data)=>{
      const isme = data.userA._id !== user._id;
      return isme ?
      {
        ...data.userA,
        online : onlineuser.includes(data.userA._id)
      } : 
      {
          ...data.userB,
          online: onlineuser.includes(data.userB._id),
        };

    })
    setconvUsers(Convuser);
   },[onlineuser,user,users])
 
   
    const handleClick = (otherUserId)=>{
      const payload = {otherUserId};
      if(socket.connected){
        socket.emit('join-room',payload);
      }
      else{
        socket.once("connect",()=>{
          socket.emit("join-room",payload);
        })
      }
    }
    useEffect(()=>{
      getonlineuser();
    },[]);
    useEffect(()=>{
      socket.on("room-joined",({roomId,id})=>{
        console.log('join-succesfully');
          navigate(`/chat/${id}/${roomId}`);
      })
      return()=>{
        socket.off("room-joined")
      }
    })
    return(
        <>
         <div className="space-y-2">
      {convUsers?.map((data) => (
        <div
        onClick={()=>handleClick(data?._id,data?.userName)}
          key={data.phone_no}
          className=" flex items-center gap-4 p-3 rounded-xl cursor-pointer
            bg-gray-800 hover:bg-gray-700"
        >
          {/* Avatar */}
          {/* <div className="sm:w-10 sm:h-10 w-7 h-7 rounded-full bg-gray-500 flex items-center justify-center overflow-hidden">
            {data?.profile_Photo ? (
              <img
                src={data.profile_Photo}
                alt={data.userName || "User"}
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="text-lg sm:font-semibold font-normal">
                {data?.userName?.[0].toUpperCase() || "U"}
              </span>
            )}
          </div> */}

          {/* Username */}
          {/* <div className="sm:font-medium  font-normal">
            {data?.userName.charAt(0).toUpperCase()+data?.userName.slice(1) || "Unknown User"}
          </div> */}
                  <div
            className={`
              avatar
              ${data.online ? "avatar-online" : ""}
            `}
          >
            <div
              className={`
                w-11 rounded-full
                shadow-md
                ${data.online ? "ring ring-green-400 ring-offset-2 ring-offset-gray-800" : ""}
              `}
            >
              {data.profile_Photo ? (
                <img
                  src={data.profile_Photo}
                  alt={data.userName || "User"}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gray-600 text-white text-lg font-bold">
                  {data.userName?.[0]?.toUpperCase() || "U"}
                </div>
              )}
            </div>
          </div>

          {/* User Info */}
          <div className="flex-1">
            <p className="font-semibold text-white leading-tight">
              {user.userName
                ? data.userName.charAt(0).toUpperCase() +
                  data.userName.slice(1)
                : "Unknown User"}
            </p>

            <p
              className={`text-xs mt-0.5 ${
                data.online ? "text-green-400" : "text-gray-400"
              }`}
            >
              {data.online ? "Online" : "Offline"}
            </p>
          </div>

          {/* Status Dot */}
          <div className="pr-1">
            {data.online && (
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500" />
              </span>
            )}
          </div>
        </div>
      ))}
    </div>
        </>
    )
}
export default ConversationuserList;