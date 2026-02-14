import React, { useState } from 'react'

import { FaEye,FaEyeSlash } from "react-icons/fa";

import axios from "axios"
import { serverUrl } from '../App';
import { ClipLoader } from "react-spinners";
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { setUserData } from '../store/userSlicer';
function SignIn() {
      const [inputClicked,setInputClicked]=useState({
            username:false,
            password:false
        });
        const [showPassword,setShowPassword]=useState();
        const [username,setUserName]=useState("");
        const [password,setPassword]=useState("");
        const [loading,setLoading]=useState(false);
        const navigate=useNavigate();
        const dispatch=useDispatch();
        const userData=useSelector((state)=>state.user)
    
        const handleSignUp=async (e) => {
            e.preventDefault();
            setLoading(true)
            try {
                const result=await axios.post(`${serverUrl}/api/auth/signin`,{username,password},{withCredentials:true});
                dispatch(setUserData(result.data))
                console.log(result.data)
                setLoading(false)
            } catch (error) {
                console.log(error);
                setLoading(false)
            }
            
        }
  return (
    <div className='w-full h-screen bg-gradient-to-b from-black to-gray-900 flex flex-col justify-center items-center'>
        <div className='w-[90%] lg:max-w-[60%] h-[600px] bg-white rounded-2xl flex items-center justify-center overflow-hidden border-2 border-[#1a1f23]'>
        <div className='w-full lg:w-[50%] h-full bg-white flex flex-col items-center p-[10px] gap-[20px]'>

            <div className='flex items-center gap-[10px] text-[20px] font-semibold mt-[40px]'>
                <span>Login Page</span>
                
            </div>
             <div className='relative flex items-center justify-start w-[90%] h-[50px] rounded-2xl border-2 border-black ' onClick={()=>setInputClicked({...inputClicked,username:true})}>
                <label htmlFor="username" className={`text-gray-700 absolute left-[20px] p-[5px] bg-white text-[15px] ${inputClicked.username?"top-[-15px]":""}`}>Enter Your UserName</label>
                    <input type="text" id='username' className='w-[100%] h-[100%] rounded-2xl px-[20px] outline-none border-0 cursor-pointer' required value={username} onChange={(e)=>setUserName(e.target.value)}/>
            </div>
            <div className='relative flex items-center justify-start w-[90%] h-[50px] rounded-2xl border-2 border-black' onClick={()=>setInputClicked({...inputClicked,password:true})}>
                <label htmlFor="password" className={`text-gray-700 absolute left-[20px] p-[5px] bg-white text-[15px] ${inputClicked.password?"top-[-15px]":""}`}>Enter Your Password</label>
                    <input type={showPassword?"text":"password"} id='password' className='w-[100%] h-[100%] rounded-2xl px-[20px] outline-none border-0  cursor-pointer' required value={password} onChange={(e)=>setPassword(e.target.value)}/>
                    
                    <div className='absolute right-[20px]  cursor-pointer text-gray-600' onClick={() => setShowPassword(prev => !prev)}>
                    {showPassword ? <FaEyeSlash  /> : <FaEye />}

                    </div>

                    
                
                
            </div>
     <button className='w-[70%] px-[20px] h-[50px] py-[10px] bg-black text-white font-semibold  cursor-pointer rounded-2xl mt-[30px]'   onClick={handleSignUp} disabled={loading} >
                    {loading?<ClipLoader size={30} color='white'/>:"Sign Up"}
                        
                    </button>

                    <p className='cursor-pointer text-gray-800'>Want to create An Account? <span className='border-b-2 border-b-black pb-[3px] text-black' onClick={()=>navigate("/signup")}>Sign In</span></p>

            </div>

            

        </div>
    </div>
  )
}

export default SignIn