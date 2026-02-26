
import { useCallback, useEffect, useState } from "react";
import axiosClient from "../Utils/Axios";
// import UserList from "./UserList";
import Navigate from "./Navigate";
import ConversationuserList from "./ConversationuserList";
import { useSelector } from "react-redux";
function Conversation(){
    const [LastmsgUser,setLastmsguser] = useState([]);
    const [loading,setLoading] = useState(false);
    const {user} = useSelector((state)=> state.auth);
    console.log(LastmsgUser);
  
    const fetchuser = async()=>{
      try{
        setLoading(true);
        const response = await axiosClient.get(`/activity/lastmsguser/${user._id}`);
        setLastmsguser((prev)=>[
          ...prev,...response.data.users
        ]);
      
      }
      catch(error){
        console.log('error fetching user :',error)
      }
      finally{
        setLoading(false);
      }
    }
        useEffect(()=>{
             fetchuser();
        },[]);

if(loading){
  return(
   <div>Loading...</div>
  )
}
if(LastmsgUser.length == 0) {
  return(
    <>
    <div>
      No last conversation
    </div>
    </>
  )
}
    
    return(
        <>
            <div className="min-h-full min-w-full">
              
      <div className="mt-4">
        <ConversationuserList users={LastmsgUser}/>
      </div>



    </div>
        </>
    )
}

export default Conversation