import React from 'react'
import { Button, Checkbox, Label, TextInput } from "flowbite-react";
import { FiUser } from "react-icons/fi";
import { FiUserCheck } from "react-icons/fi";
import { useState } from 'react';
import { registerUserAPI } from '../services/allAPI.JS';
import { useNavigate } from "react-router-dom";
import { loginUserAPI } from '../services/allAPI.JS';
 import { ToastContainer, toast ,Bounce} from 'react-toastify';
import { GoogleLogin } from '@react-oauth/google';
import {jwtDecode} from 'jwt-decode'
import { GoogleloginUserAPI } from '../services/allAPI.JS';

function Auth({ register }) {
const navigate=useNavigate()
  //create a state to hold user data
   const[userData,setUserData]=useState({
    'username':"",
    'email':"",
    'password':""
   })
//console.log(userData);
const handleRegister=async()=>{
  console.log(userData);
  if(!userData.username || !userData.email || !userData.password){
    toast.warning('Please fill the form!', {
position: "top-center",
autoClose: 5000,
hideProgressBar: false,
closeOnClick: false,
pauseOnHover: true,
draggable: true,
progress: undefined,
theme: "colored",
transition: Bounce,
});
  }
  //api call
  try{
    const response =await registerUserAPI(userData)
  console.log(response);
   if(response.status === 201){ 
    toast.success('Registration Complete!', {
position: "top-center",
autoClose: 5000,
hideProgressBar: false,
closeOnClick: false,
pauseOnHover: true,
draggable: true,
progress: undefined,
theme: "colored",
transition: Bounce,
});
//set empty state values after registration done

setUserData({'username':"",'email':"",'password':''})
    setTimeout(()=>{
     navigate('/login')
    },4000)
    
   }
   else{
   toast.error('User Already Exiting!', {
position: "top-center",
autoClose: 5000,
hideProgressBar: false,
closeOnClick: false,
pauseOnHover: true,
draggable: true,
progress: undefined,
theme: "colored",
transition: Bounce,
});
    console.log(response.response.data.message); 
   }
  }
 
 catch(err){
  console.log(err);
 } 
}

const handleLogin = async () => {
  if (!userData.email || !userData.password) {
   toast.warning('Please fill the form!', {
position: "top-center",
autoClose: 5000,
hideProgressBar: false,
closeOnClick: false,
pauseOnHover: true,
draggable: true,
progress: undefined,
theme: "colored",
transition: Bounce,
});
  }

  try {
    const response = await loginUserAPI(userData);
    console.log(response);

    if (response.status === 200 || response.status === 201) {
      //store data to session storage
      sessionStorage.setItem('userDetails',JSON.stringify(response.data.user))
      sessionStorage.setItem('token',JSON.stringify(response.data.token))
     toast.success('Login Complete!', {
position: "top-center",
autoClose: 5000,
hideProgressBar: false,
closeOnClick: false,
pauseOnHover: true,
draggable: true,
progress: undefined,
theme: "colored",
transition: Bounce,
});
if(response.data.user.role=="BookStoreAdmin"){
  setTimeout(()=>{
     navigate("/admin-home");
    },4000)

}else{
  setTimeout(()=>{
    navigate('/')
  },4000)
}
//set empty state values after registration done

setUserData({'email':"",'password':''})
    
      
    } else {
      toast.error('Login Failed!', {
position: "top-center",
autoClose: 5000,
hideProgressBar: false,
closeOnClick: false,
pauseOnHover: true,
draggable: true,
progress: undefined,
theme: "colored",
transition: Bounce,
});
      console.log(response?.data?.message || "Unknown error");
    }
  } catch (err) {
    console.log(err.response?.data?.message || err.message);
    alert("Invalid credentials or server error");
  }
};

const handleGoogleLogin=async(credentialResponse)=>{
  console.log("google login",credentialResponse);
  const decode=jwtDecode(credentialResponse.credential)
  console.log(decode);
  const response=await GoogleloginUserAPI({email:decode.email,password:"googlepswd",username:decode.name,profile:decode.picture})
  console.log(response);
  if(response.status==200){
      sessionStorage.setItem('userDetails',JSON.stringify(response.data.user))
      sessionStorage.setItem('token',JSON.stringify(response.data.token))
     toast.success('Login Complete!', {
position: "top-center",
autoClose: 5000,
hideProgressBar: false,
closeOnClick: false,
pauseOnHover: true,
draggable: true,
progress: undefined,
theme: "colored",
transition: Bounce,
}); setTimeout(()=>{
    navigate('/')
  },4000)
  }
  
}
//toastify
const notify = () => toast("Wow so easy!");

  return (
    <div className="relative w-full h-screen">
      <img 
        src="https://cdn.pixabay.com/photo/2014/01/23/21/37/yellow-250780_1280.jpg" 
        alt="" 
        className="w-full h-screen object-cover"
      />

        <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center">
      {register ? '':''}
          <div className="flex flex-col items-center justify-center w-3/4 bg-yellow-100 p-6 rounded-lg shadow-lg">
            <h1 className="font2 text-3xl font-bold text-center mb-6 text-black"> {register ? <FiUser  className='ms-10' />:<FiUserCheck  className='ms-7'/>}{register ? 'Register':'Login'}</h1>
            <div className="flex w-full gap-4">
              <div className="w-1/2  p-4 text-center">
                <img src="https://cdn.pixabay.com/photo/2023/06/04/18/24/a-book-8040524_1280.jpg
" alt="" />
              </div>
              <div className="w-1/2 bg-white-100 p-4 text-center">
       <form className="flex max-w-md flex-col gap-4 bg-yellow-100 p-6 rounded-lg ">
      

       {
      register &&(<input onChange={e=>setUserData({...userData,username:e.target.value})} type="text" placeholder="User Name" className="border p-2 rounded" />)  
    }
    
      <input onChange={e=>setUserData({...userData,email:e.target.value})} type="email" placeholder="Email" className="border p-2 rounded" />
      <input onChange={e=>setUserData({...userData,password:e.target.value})} type="password" placeholder="Password" className="border p-2 rounded" />
      <button  onClick={register? handleRegister:handleLogin}  className="bg-blue-600 text-white px-4 py-2 rounded" type="button">
        {register? 'SignUp':'SignIn'}
      </button>
      <div>
        {/* //google_auth */}
        <GoogleLogin onClick={()=>handleGoogleLogin(credentialResponse)}
  onSuccess={credentialResponse => {
    console.log(credentialResponse);
handleGoogleLogin(credentialResponse)
    //credentialResponse decode =>JWT DECODE
  }}
  onError={() => {
    console.log('Login Failed');
  }}
/>
      </div>
    </form>
    {register &&  (<p>Already a User? <a href="/login"> <span className='text-blue-800'>Login</span></a></p>)}
 {!register && (<p>New User? <a href="/register"> <span className='text-blue-800'>Register</span></a></p>)}


              </div>
            </div>
          </div>
       
      </div>
      <ToastContainer
position="top-center"
autoClose={3000}
hideProgressBar={false}
newestOnTop={false}
closeOnClick={false}
rtl={false}
pauseOnFocusLoss
draggable
pauseOnHover
theme="light"
transition={Bounce}
/>
    </div>
    
  )
}

export default Auth
