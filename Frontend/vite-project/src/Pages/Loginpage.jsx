import {useForm} from "react-hook-form"
import {z} from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginUser } from "../AuthSlice";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import decryptAndImportPrivateKey from "../Utils/DecrypteKey";
import { setPrivateKey } from "../keySlice";
const LoginSchema = z.object({
id : z.union([
    z.string().email('invlaid email address or phone number'),
     z.string().regex(/^[6-9]\d{9}$/, "invlaid email address or phone number"),
]),
password : z.string().min(8,"password should be contain at leat 8 character")
})

function Loginpage(){
  // const [decryptingPrivatekey,setdecryptingPrivatekey] = useState(false);
// const [password,setPassword] = useState("");
const [watch,setWatch] = useState(false);
  const navigate = useNavigate();
  const {register,handleSubmit,formState: { errors },} = useForm({resolver : zodResolver(LoginSchema)});
  const {isAuthenticated,loading,error,user} = useSelector((state)=> state.auth);
  console.log("user is : ",user);
  const dispatch = useDispatch();
  useEffect(()=>{
    // if(!isAuthenticated){
    //   setPassword("");
    // }
    if(isAuthenticated ){
      // const key = decryptAndImportPrivateKey(user.encryptedPrivateKey,password);
      // setdecryptingPrivatekey(false);
      // dispatch(setPrivateKey(key));
        // setPassword("");
      navigate('/');
    }
  },[isAuthenticated,navigate]);
  function OnSubmit(data){
    // setdecryptingPrivatekey(true);
    // setPassword(data.password);
    dispatch(loginUser(data));
  }
    return(
        <>
        
        <div className="min-h-screen min-w-screen flex justify-center items-center">
             <div className="card bg-base-100 sm:bg-base-200 w-full max-w-sm shadow-sm">
                 <div className="card-body  px-4 py-4 sm:px-8 sm:py-8">
                    <h2 className="text-3xl text-center  font-semibold">Chat-APP</h2>
                   {
                    error && (
                      <div className="alert alert-error mb-4 text-sm mt-2">
            <span>{error}</span>
          </div>
                    )
                   }
                    <form onSubmit={handleSubmit(OnSubmit)}>
                        {/* email/phone  */}
                        <div className="form-contol ">
                            <label className="label mb-1">
                                <span className="label-text">Email / Phone_no</span>
                            </label>
                            <input {...register("id")} placeholder="email , phone number" className="input input-bordered w-full h-12 focus:border-transparent"/>
                            <p className="text-red-500 text-sm">
              {errors.id?.message}
            </p>
                        </div>
                        {/* password */}

          
                          <div className="form-contol mt-2">
                            <label className="label mb-1">
                                <span className="label-text">password</span>
                            </label>
                            <div className="relative w-full h-12">
                              <input type={watch ? "password" : "text"} {...register("password")} placeholder="password" className="input input-bordered w-full h-12 focus:border-transparent"/> 
                               <button type="button"
                               className="absolute top-1/2 right-2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                               onClick={()=>setWatch(!watch)}>
                                {
                                  watch ?  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" 
     viewBox="0 0 24 24" fill="none" stroke="currentColor" 
     stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
  <path d="M1 12s4.5-7 11-7 11 7 11 7-4.5 7-11 7S1 12 1 12z"/>
  <circle cx="12" cy="12" r="3.2"/>
  <line x1="3.5" y1="3.5" x2="20.5" y2="20.5"/>
</svg>
                                  : <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" 
     viewBox="0 0 24 24" fill="none" stroke="currentColor" 
     stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
  <path d="M1 12s4.5-7 11-7 11 7 11 7-4.5 7-11 7S1 12 1 12z"/>
  <circle cx="12" cy="12" r="3.2"/>
</svg>


                                }
                               </button>
                            </div>

                            {/* <input {...register("password")} placeholder="Password" className="input input-bordered w-full h-12 focus:border-transparent"/> */}
                            <p className="text-red-500 text-sm">
              {errors.password?.message}
            </p>
                        </div>
                        
                        <div className="flex justify-center mt-5">
                          {
        
                            // decryptingPrivatekey ?
                            //   <span className="loading loading-spinner text-primary"></span>
                            //  :
                            <button className="btn btn-primary w-full">Log in</button> 
                           
                          }
                            
                        </div>
    
                    </form>
                 </div>
           
              <div className="divider my-6"></div>       
                <div className="flex justify-center mb-4" >
                  <p className="font-light">Don't have an account? <a href="/register" className="link link-primary font-semibold">Sign-up</a></p>
                </div>
             </div>
        </div>
        </>
    )
}
export default Loginpage