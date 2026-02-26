
import { useDispatch, useSelector } from "react-redux";
import Homepage from "./Pages/Homepage";
import Loginpage from "./Pages/Loginpage";
import Registerpage from "./Pages/Registerpage";
import Alluserpage from "./Pages/Alluserpage";
import {Routes,Route, Navigate} from "react-router"
import { useCallback, useEffect } from "react";
import { checkAuth } from "./AuthSlice";
import Chat from "./Pages/Chat";
import socket from "./Utils/SockeSetup";


function App(){
  const dispatch = useDispatch();
  // const {user,isAuthenticated,loading,error} =  useSelector((state)=> state.auth);
  const { isAuthenticated, authLoading } = useSelector(
  (state) => state.auth
);
 useEffect(()=>{
  dispatch(checkAuth());
 },[dispatch])
 useEffect(()=>{
  if(isAuthenticated){
    socket.connect();
    console.log('user connected succesfully');
  }
  else{
    socket.disconnect();
    console.log('user disconnected succcesfully');
  }
 
  
 },[isAuthenticated]);
 if (authLoading) {
  return <p>Checking authentication...</p>;
}

  return(
    <>
    <Routes>
      <Route path="/login" element={isAuthenticated ? <Navigate to={'/'}/> : <Loginpage/>}/>
      <Route path="/register" element={isAuthenticated ? <Navigate to={'/'}/> : <Registerpage/> }/>
    <Route path="/" element={isAuthenticated ? <Homepage/> : <Navigate to={'/login'}/> }/>
    <Route path="/alluser" element={isAuthenticated ? <Alluserpage/> : <Navigate to={'/login'}/>}/>
      <Route path="/chat/:id/:roomId" element={isAuthenticated ? <Chat/> : <Navigate to={'/login'}/>}/>
    </Routes>
 
    </>
  )
}
export default App;
