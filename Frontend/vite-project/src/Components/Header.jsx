import { useDispatch, useSelector } from "react-redux";
import { logoutUser } from "../AuthSlice";
import Navigate from "./Navigate";
import { setMode } from "../Modeslice";
import { useEffect, useState } from "react";
import axios from "axios";
import axiosClient from "../Utils/Axios";

function Header(){
 const [upload,setUpload] = useState(false);
 const [file,setfile] = useState(null);
  const dispatch = useDispatch();
  const {user} = useSelector((state)=>state.auth)
   console.log(user);
  const handleClick = ()=>{
    dispatch(logoutUser());
  }
   const {mode} = useSelector((state) => state.Mode);
   console.log(mode);
  function handleMode(){
    dispatch(setMode(!mode));
  }
  useEffect(()=>{
console.log(mode)
  },[mode])
 const getSignature = async()=>{
      const {data} = await axiosClient.get(`http://localhost:5000/profile/generateSignature`,
      
      );
      return data;
    }
 const uploadImage = async()=>{
  if(upload == true){
    return;
  }
  if(!file){
    return;
  }
  if(!file.type.startsWith("image/")){
    alert("Only images allowed");
    return;
  }
  try{
   setUpload(true);
 const {signature,
    timestamp,
    public_id,
    api_key,
    upload_url } = await getSignature();

 const formData = new FormData();
 formData.append('file',file);
 formData.append('signature',signature);
 formData.append('timestamp',timestamp);
 formData.append('public_id',public_id);
 formData.append('api_key',api_key);
 
 const {data} = await axios.post(upload_url,
  formData
 );
  const saveData = await axiosClient.post(`http://localhost:5000/profile/save`,{
    cloudinarypublicId : data.public_id,
    secureurl : data.secure_url
  })
alert(saveData.data.msg);

  }
  catch(error){
    console.log("error : ",error);
  }
  finally{
    setUpload(false);
    setfile(null);
  }

 }
  
    return(
        <>
        <div className="w-full py-4 px-5">
        <div  className=" flex justify-between items-center ">
            {/* profile-picture */}
            <div>
                <div onClick={()=>document.getElementById('my_modal_2').showModal()}  className="avatar">
  <div className="ring-primary ring-offset-base-100 w-10 sm:w-15 rounded-full ring-2 ring-offset-2">
    <img src={user?.profile_Photo || "https://i.pinimg.com/736x/1d/ec/e2/1dece2c8357bdd7cee3b15036344faf5.jpg"} />
  </div>
</div>
            </div>
            {/* logout and dark/light */}
            <div className="flex items-center gap-5">
                {/* logout */}
                <div>
                  <button  className="btn btn-sm sm:btn-md btn-primary" onClick={()=>handleClick()}>logout</button>
                </div>
                {/* swap */}
                <div>
             <label className="swap swap-rotate">
  {/* this hidden checkbox controls the state */}
  <input type="checkbox"
  checked={mode}
  onChange={handleMode} />

  {/* sun icon */}
  
     <svg
    className="swap-on  sm:h-6 sm:w-6 h-4 w-4 fill-current"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24">
    <path
      d="M5.64,17l-.71.71a1,1,0,0,0,0,1.41,1,1,0,0,0,1.41,0l.71-.71A1,1,0,0,0,5.64,17ZM5,12a1,1,0,0,0-1-1H3a1,1,0,0,0,0,2H4A1,1,0,0,0,5,12Zm7-7a1,1,0,0,0,1-1V3a1,1,0,0,0-2,0V4A1,1,0,0,0,12,5ZM5.64,7.05a1,1,0,0,0,.7.29,1,1,0,0,0,.71-.29,1,1,0,0,0,0-1.41l-.71-.71A1,1,0,0,0,4.93,6.34Zm12,.29a1,1,0,0,0,.7-.29l.71-.71a1,1,0,1,0-1.41-1.41L17,5.64a1,1,0,0,0,0,1.41A1,1,0,0,0,17.66,7.34ZM21,11H20a1,1,0,0,0,0,2h1a1,1,0,0,0,0-2Zm-9,8a1,1,0,0,0-1,1v1a1,1,0,0,0,2,0V20A1,1,0,0,0,12,19ZM18.36,17A1,1,0,0,0,17,18.36l.71.71a1,1,0,0,0,1.41,0,1,1,0,0,0,0-1.41ZM12,6.5A5.5,5.5,0,1,0,17.5,12,5.51,5.51,0,0,0,12,6.5Zm0,9A3.5,3.5,0,1,1,15.5,12,3.5,3.5,0,0,1,12,15.5Z" />
  </svg>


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
        <div className="mt-5">
          <Navigate/>
        </div>
        
        {/* dialog-box */}
        <div  className="">
<dialog id="my_modal_2" className="modal">
  <div className="modal-box max-w-md w-full p-6 rounded-2xl">

    {/* Profile Image Preview */}
    <div className="flex flex-col items-center gap-4">

      <div className="relative group">
        <img
          src={
            file
              ? URL.createObjectURL(file)
              : user?.profile_Photo ||
                "https://i.pinimg.com/736x/1d/ec/e2/1dece2c8357bdd7cee3b15036344faf5.jpg"
          }
          alt="User"
          className="w-40 h-40 object-cover rounded-full border-4 border-primary shadow-lg"
        />

        {/* Edit Overlay */}
        <label className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition cursor-pointer">
          <span className="text-white text-sm font-semibold">
            Change
          </span>
          <input
            type="file"
            className="hidden"
            onChange={(e) => setfile(e.target.files[0])}
          />
        </label>
      </div>

      {/* Upload Button */}
      {file && (
        <button
          onClick={uploadImage}
          disabled={upload}
          className="btn btn-primary w-full"
        >
          {upload ? "Uploading..." : "Upload Image"}
        </button>
      )}
    </div>

  </div>

  <form method="dialog" className="modal-backdrop">
    <button>close</button>
  </form>
</dialog>


        </div>
    
         </div>
        </>
    )
}
export default Header;