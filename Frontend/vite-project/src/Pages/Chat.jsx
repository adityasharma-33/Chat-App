
import { useEffect, useState } from "react";
import { useParams } from "react-router";
import axiosClient from "../Utils/Axios";
import socket from "../Utils/SockeSetup";
import SendMsg from "../Utils/Sendmsg";
import { useSelector } from "react-redux";
import { useRef } from "react";
import { setMode } from "../Modeslice";
import { useDispatch } from "react-redux";
function Chat() {
  const {mode} = useSelector((state)=> state.Mode);
  const dispatch = useDispatch();
  const { id, roomId } = useParams();
  console.log(id, roomId);
  const [typing,setTyping] = useState(false);
  const {user} = useSelector((state)=> state.auth);
  const [userInfo, setUserInfo] = useState(null);
  const [message,setMessage] = useState("");
  const [allmsg,setAllmsg] = useState([]);
  const [prevchat,setPrevchat] = useState([]);

 
    const bottomRef = useRef(null);

  
function handleMode(){
dispatch(setMode(!mode))
}

    // fetching other user info
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axiosClient.get(`/activity/singleuser/${id}`);
        const msg = await axiosClient.get(`/activity/unseenmsg/${roomId}`);
        setUserInfo(res.data.user);
        setAllmsg(msg.data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchUser();
   }, [id]);
// Listening msg 
useEffect(() => {
    const handleNewMessage = (msgData) => {
      // only push messages for this room
      if (msgData.conversation === roomId) {
        socket.emit('message-delivered',({messageId : msgData?._id,conversationId : msgData?.conversation}))
        setAllmsg((prev) => [...prev, msgData]);
      }
    };

    socket.on("new-message", handleNewMessage);

    return () => {
      socket.off("new-message", handleNewMessage);
    };
  }, [roomId]);
  // scrool feature 
   useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [allmsg]);
  // msg update 
  // useEffect(()=>{
  
  //   const handlestatus = ({messageId,status})=>{
      
  //     setAllmsg((prev)=>(
  //       console.log(prev),
  //       prev.map(msg=>
  //         msg?._id === messageId
  //         ? {...msg,status}
  //         : msg
  //       )
  //     ))
  //   }
  //   socket.on('message-status-updated',handlestatus);
  //   return()=>{
  //        socket.off("message-status-updated", handlestatus);
  //   }
  // },[roomId]);
  // send msg 
  function sendmsg(){
    const trimMessage = message.trim();
    if(trimMessage.length == 0){
      return;
    }
    socket.emit('message',({roomId,message}));
    setMessage("");
    const msgData = {
     conversation : roomId,
        sender : user._id,
        msg : message,
    }
    setAllmsg((prev)=> [...prev,msgData]);
    setMessage("");
  }
  
// typing 
useEffect(()=>{
  const HandleType = ({userId})=>{
    if(userId !== user._id){
      setTyping(true);
    }
  }
  const HandleStopType = ({userId})=>{
    if(userId !== user._id){
      setTyping(false);
    }
  }
  socket.on('user-typing',HandleType)
  socket.on('user-stop-typing',HandleStopType)

  return()=>{
    socket.off('user-typing',HandleType);
    socket.off('user-stop-typing',HandleStopType);
  }
},[roomId])
useEffect(()=>{
  const handleseen = ({ messageId,status})=>{
    console.log(status);
  }
socket.on('message-seen-successfully',handleseen);
return ()=>{
  socket.off('message-seen-successfully',handleseen);
}
},[roomId])
useEffect(()=>{
  if(allmsg.length === 0){
    return;
  }
  allmsg.forEach((msg)=>{
    const senderId  = typeof msg.sender === 'object' ? msg.sender_.id : msg.sender;
    const isme = String(senderId) === String(user?.id);
    if(!isme && msg.status != 'seen'){
      messageSeen(msg._id);
    }
  })
},[allmsg])
let typingTimeOut;
const handleTyping = (e)=>{
  setMessage(e.target.value);
socket.emit('typing',{conversationId : roomId});
clearTimeout(typingTimeOut);
typingTimeOut = setTimeout(() => {
  socket.emit('stop-typing',{conversationId : roomId});
},1200);

}
const messageSeen = (messageId)=>{
socket.emit('message-seen',({messageId,
  conversation : roomId}));
}


  return (
  
  <div className="w-screen h-screen flex flex-col overflow-hidden">

    {/* ================= HEADER ================= */}
    <div className="sticky top-0 z-50 bg-base-200 shadow-sm">
      <div className="flex justify-between items-center px-4 py-3">
        <div className="flex sm:gap-4 gap-2 items-center">
          <div className="w-6 h-6 sm:w-10 sm:h-10 rounded-full bg-gray-500 flex items-center justify-center overflow-hidden">
            {userInfo?.profile_Photo ? (
              <img
                src={userInfo.profile_Photo}
                alt={userInfo?.userName || "User"}
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="text-lg font-semibold">
                {userInfo?.userName?.[0]?.toUpperCase() || "U"}
              </span>
            )}
          </div>
          <p className="text-sm font-semibold sm:text-lg">
            {userInfo?.userName?.toUpperCase() || "LOADING..."}
          </p>
        </div>

        <div>
          <label className="swap swap-rotate">
  {/* this hidden checkbox controls the state */}
  <input type="checkbox"
  checked={mode} 
  onClick={handleMode} />

  {/* sun icon */}
  <svg
    className="swap-on  sm:h-6 sm:w-6 h-4 w-4 fill-current"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24">
    <path
      d="M5.64,17l-.71.71a1,1,0,0,0,0,1.41,1,1,0,0,0,1.41,0l.71-.71A1,1,0,0,0,5.64,17ZM5,12a1,1,0,0,0-1-1H3a1,1,0,0,0,0,2H4A1,1,0,0,0,5,12Zm7-7a1,1,0,0,0,1-1V3a1,1,0,0,0-2,0V4A1,1,0,0,0,12,5ZM5.64,7.05a1,1,0,0,0,.7.29,1,1,0,0,0,.71-.29,1,1,0,0,0,0-1.41l-.71-.71A1,1,0,0,0,4.93,6.34Zm12,.29a1,1,0,0,0,.7-.29l.71-.71a1,1,0,1,0-1.41-1.41L17,5.64a1,1,0,0,0,0,1.41A1,1,0,0,0,17.66,7.34ZM21,11H20a1,1,0,0,0,0,2h1a1,1,0,0,0,0-2Zm-9,8a1,1,0,0,0-1,1v1a1,1,0,0,0,2,0V20A1,1,0,0,0,12,19ZM18.36,17A1,1,0,0,0,17,18.36l.71.71a1,1,0,0,0,1.41,0,1,1,0,0,0,0-1.41ZM12,6.5A5.5,5.5,0,1,0,17.5,12,5.51,5.51,0,0,0,12,6.5Zm0,9A3.5,3.5,0,1,1,15.5,12,3.5,3.5,0,0,1,12,15.5Z" />
  </svg>

  {/* moon icon */}
  <svg
    className="swap-off sm:h-6 sm:w-6 h-4 w-4 fill-current"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24">
    <path
      d="M21.64,13a1,1,0,0,0-1.05-.14,8.05,8.05,0,0,1-3.37.73A8.15,8.15,0,0,1,9.08,5.49a8.59,8.59,0,0,1,.25-2A1,1,0,0,0,8,2.36,10.14,10.14,0,1,0,22,14.05,1,1,0,0,0,21.64,13Zm-9.5,6.69A8.14,8.14,0,0,1,7.08,5.22v.27A10.15,10.15,0,0,0,17.22,15.63a9.79,9.79,0,0,0,2.1-.22A8.11,8.11,0,0,1,12.14,19.73Z" />
  </svg>
</label>
        </div>
      </div>
    </div>

    {/* ================= MESSAGES (SCROLL) ================= */}
    <div className="flex-1 overflow-y-auto px-4 py-2">
        <div className="text-center text-sm opacity-60 mb-4">
          End to end encryption
        </div>
  

 {
  allmsg.map((data, index) => {
    const senderId =
      typeof data.sender === "object" ? data.sender._id : data.sender;

    const isMe = String(senderId) === String(user?._id);

    return (
      <div cla key={data._id || index}>
        {isMe ? (
        
          <div className="chat chat-end">
            <div className="chat-bubble chat-bubble-primary">
              {data.msg}
            </div>
    
          </div>
        ) : (
        
          <div className="chat chat-start">
            <div className="chat-bubble">
              {data.msg}
            </div>
          </div>
        )}
      </div>
    );
  })

}
 {
  typing ? <div className="chat chat-start">
  <div className="chat-bubble chat-bubble-info">
    <span className="loading loading-dots loading-xs"></span>
  </div>
</div> : ""
 }

        <div ref={bottomRef} />
      </div>

    {/* ================= INPUT BAR (FIXED BOTTOM) ================= */}
    <div className="p-3 bg-base-200 border-t flex items-center gap-2">
      <input 
      onChange={handleTyping}
      value={message}
        type="text"
        placeholder="Type a message..."
        className="input input-bordered w-full"
      />
      <button onClick={sendmsg} className="btn btn-primary">Send</button>
    </div>

  </div>


  );
}

export default Chat;
