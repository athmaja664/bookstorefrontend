import React, { useState } from 'react'
import AdminHeader from '../components/AdminHeader'
import AdminSidebar from '../components/AdminSidebar'
import BookStoreFooter from '../../components/BookStoreFooter'
import Header from '../../users/components/Header'
import { UpdateAdminJobAPI } from '../../services/allAPI.JS'
import { useEffect } from 'react'

function AdminSettings() {
 
    const[adminDetails,setAdminDetails]=useState({
      username:"",
          password:"",
          cpassword:"",
          role:"",
          profile:""
          
        })
             const[preview,setPreview]=useState('')
             const[token,setToken]=useState('')
        const UploadFile=async(e)=>{
          setAdminDetails({...adminDetails,profile:e.target.files[0]})
          console.log(adminDetails.profile);
          const url=URL.createObjectURL(e.target.files[0])
        console.log(url);
        setPreview(url)
        setAdminDetails({...adminDetails,profile:url})
          
        }
        const handleUpdate=async()=>{
console.log(adminDetails);
const updatedToken=token.replace(/"/g,"")//remove  " "
    const reqHeader={
      Authorization : `Bearer ${updatedToken}`
    }
    const reqBody=new FormData()
    for(let key in adminDetails){
      
        reqBody.append(key,adminDetails[key])
      }
try{
  const response=await UpdateAdminJobAPI(reqBody,reqHeader)
    console.log(response);
    if(response.status==200){
      alert(response.data.meessage)
    }else{
      alert(response.message)
    }
    
      console.log(adminDetails);

}catch(err){
  console.log("error"+err);
  
}
        }
        useEffect(()=>{
          setToken(sessionStorage.getItem("token"))
        },[])
        
  return (

    <div className="min-h-screen flex flex-col">
      <Header />
      <AdminHeader />

      {/* Main Content Section (Sidebar + Settings Page) */}
      <div className="flex flex-1">
        {/* Sidebar on the Left */}
        <div className="w-1/5">
          <AdminSidebar />
        </div>

        {/* Settings Content on the Right */}
        <div className="w-4/5 p-10">
          <div className="flex justify-between">
            {/* Left Side - Text Section */}
            <div className="w-1/2 pr-6">
              <h2 className="text-2xl font-semibold mb-4">Settings</h2>
              <p className="text-gray-700 mb-4">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Perspiciatis id maxime quia asperiores in cupiditate voluptatum
                quisquam nemo vitae odio, facilis aperiam. Ipsum incidunt labore
                asperiores! Blanditiis soluta fuga aut? Lorem ipsum dolor sit
                amet consectetur adipisicing elit. Sed neque, facilis?
              </p>
              <p className="text-gray-700">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Perspiciatis id maxime quia asperiores in cupiditate voluptatum
                quisquam nemo vitae odio, facilis aperiam. Ipsum incidunt labore
                asperiores! Blanditiis soluta fuga aut? Lorem ipsum dolor sit
                amet consectetur adipisicing elit. Sed neque, facilis,
                consequatur quos eveniet inventore ipsam beatae iure fugiat
                eligendi quae laborum incidunt eum quis, est blanditiis
                exercitationem velit excepturi?
              </p>
            </div>

            {/* Right Side - Form Section */}
            <div className="w-1/2 bg-blue-100 p-6 rounded-lg">
              <div className="relative flex justify-center items-center bg-blue-200 rounded-md h-32 mb-6">
                <label htmlFor="imgfile">
            <input id='imgfile' type="file" hidden onChange={(e)=>UploadFile(e)} />
            {
              preview ? <img  src={preview} width={'100px'}  height={"100px"}/>: <img  src="https://cdn-icons-png.flaticon.com/128/10337/10337203.png" width={'100px'}  height={"100px"}/>
            }
            
            {/* <button className="absolute bottom-2 right-3 bg-yellow-400 text-white p-2 rounded-md hover:bg-yellow-500 transition">
                  ✏️ 
                </button>  */}
            </label>
                {/* <p>🖼️ image</p>
                <button className="absolute bottom-2 right-3 bg-yellow-400 text-white p-2 rounded-md hover:bg-yellow-500 transition">
                  ✏️
                </button> */}
              </div>

              <form className="space-y-4">
                <input value={adminDetails.username}  onChange={e=>setAdminDetails({...adminDetails,username:e.target.value})}
                  type="text"
                  placeholder="Ann"
                  className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
                <input value={adminDetails.password}  onChange={e=>setAdminDetails({...adminDetails,password:e.target.value})}
                  type="password"
                  placeholder="admin123"
                  className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
                <input value={adminDetails.cpassword}  onChange={e=>setAdminDetails({...adminDetails,cpassword:e.target.value})}
                  type="password"
                  placeholder="admin123"
                  className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                />

                <div className="flex gap-4">
                  <button 
                    type="reset"
                    className="w-1/2 bg-orange-500 text-white py-2 rounded-md hover:bg-orange-600 transition"
                  >
                    Reset
                  </button>
                  <button
                    type="button" onClick={handleUpdate}
                    className="w-1/2 bg-green-600 text-white py-2 rounded-md hover:bg-green-700 transition"
                  >
                    Update
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      <BookStoreFooter />
    </div>
  )
}

export default AdminSettings
