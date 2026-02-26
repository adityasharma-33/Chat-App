import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import GenrateKeys from "../Utils/Genrate_Public_and_Private_keys";
import { registerUser } from "../AuthSlice";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { setPrivateKey } from "../keySlice";
import decryptAndImportPrivateKey from "../Utils/DecrypteKey";
const RegisterSchema = z.object({
  userName: z.string().min(1, "Username is required"),
  emailId: z.string().email("Invalid email address"),
  phone_no: z
    .string()
    .regex(/^[6-9]\d{9}$/, "Invalid Indian mobile number"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .regex(/[A-Z]/, "Must contain at least one uppercase letter")
    .regex(/[a-z]/, "Must contain at least one lowercase letter")
    .regex(/[0-9]/, "Must contain at least one number")
    .regex(/[@$!%*?&#]/, "Must contain at least one special character"),
});

function Registerpage() {
    
    const [watch,setWatch] = useState(false);
  
  
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(RegisterSchema),
  });
  
  const {isAuthenticated,loading,error,user} =useSelector((state)=>state.auth);
  const dispatch = useDispatch();

  const onSubmit = async(data) => {
    
    try{
      console.log(data);
    dispatch(registerUser({
      ...data,
      
    }))
    }
    catch(error){
      console.log("Register falid",error);
    }
    
  
   
  };
 

  useEffect(()=>{
    if(isAuthenticated){
      navigate('/');
    }
  },[isAuthenticated,navigate]);

  return (
    <div className="min-h-screen flex justify-center items-center">
      <div className="card bg-base-200 w-full max-w-sm shadow-sm">
        <div className="card-body">
          <h2 className="text-3xl text-center font-semibold">Chat-APP</h2>
          {
            error && (
              <div className="alert alert-error mb-4 text-sm mt-2">
                <span>Email and phone-no should be unique</span>
              </div>
            )
          }
          <form onSubmit={handleSubmit(onSubmit)}>
            {/* Username */}
    
             <div className="form-contol mt-2">
                            <label className="label mb-1">
                                <span className="label-text">Username</span>
                            </label>
                            <input {...register("userName")} placeholder="username"  className="input input-bordered w-full h-12 focus:border-transparent"/>
                            <p className="text-red-500 text-sm">
              {errors.userName?.message}
            </p>
                        </div>

          {/* email  */}
            <div className="form-contol mt-2">
                            <label className="label mb-1">
                                <span className="label-text">Email</span>
                            </label>
                            <input {...register("emailId")} placeholder="email"  className="input input-bordered w-full h-12 focus:border-transparent"/>
                            <p className="text-red-500 text-sm">
              {errors.emailId?.message}
            </p>
                        </div>

{/* phone no  */}
            <div className="form-contol mt-2">
                            <label className="label mb-1">
                                <span className="label-text">Phone-no</span>
                            </label>
                            <input {...register("phone_no")} placeholder="phone_no"  className="input input-bordered w-full h-12 focus:border-transparent"/>
                            <p className="text-red-500 text-sm">
              {errors.phone_no?.message}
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

            <button className="btn btn-primary w-full mt-4">
              Sign-up
            </button>
          </form>
        </div>
           <div className="divider my-6"></div>
         <div className="flex justify-center mb-4">
        <p className="font-light">have an account? <a href="/login" className="link link-primary font-semibold">log in</a></p>
      </div>
      </div>
     
    </div>
  );
}

export default Registerpage;
