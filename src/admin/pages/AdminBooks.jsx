import React, { useEffect, useState } from 'react'
import AdminSidebar from '../components/AdminSidebar'
import AdminHeader from '../components/AdminHeader'
import { TabItem, Tabs } from "flowbite-react";
import { HiUserCircle } from "react-icons/hi";
import { MdDashboard } from "react-icons/md";
import { AllBookAdminAPI } from '../../services/allAPI.JS';
import { AllUserAdminAPI } from '../../services/allAPI.JS';

function AdminBooks() {

 const[allUsers,setAllUsers]=useState([])

  const[token,setToken]=useState('')
  const[allBooks,setAllBooks]=useState([])
console.log(token);

  const getAllAdminBooks=async()=>{
    const updatedToken=token.replace(/"/g,"")
    const reqHeader={
    Authorization:`Bearer ${updatedToken}`
  }
  console.log(updatedToken);
  
   console.log(reqHeader);
   try{
    const response=await AllBookAdminAPI(reqHeader)
    console.log(response?.data);
    setAllBooks(response.data)
   
    
   }
   catch(err){
    console.log("error"+err);
    
   }
  }
   const getAllAdminUsers=async()=>{
    const updatedToken=token.replace(/"/g,"")
    const reqHeader={
    Authorization:`Bearer ${updatedToken}`
  }
  console.log(updatedToken);
  
   console.log(reqHeader);
   try{
    const response=await AllUserAdminAPI(reqHeader)
    console.log(response?.data);
    
    setAllUsers(response.data)
    
   }
   catch(err){
    console.log("error"+err);
    
   }
  }

useEffect(()=>{
  setToken(sessionStorage.getItem('token'))
  if(token){
    getAllAdminBooks(),
    getAllAdminUsers()
  }
},[token])

  return (
    <div>
      <AdminHeader/>
      <div className="flex">
        <AdminSidebar/>
        <div className="flex-1 ml-30 min-h-screen p-6">
       
          <div className="text-center mb-6">
            <h1 className="text-4xl font-bold text-gray-800">All Books</h1>
          </div>
          
       
          <div className="overflow-x-auto">
            <Tabs aria-label="Full width tabs" variant="fullWidth" className="text-sm">
              <TabItem active title="Book List" icon={MdDashboard} className="py-2 px-4">
           
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
               {allBooks.map((item)=>(
               <div className=" p-4">
                    <img 
                      src={item.imageUrl} 
                      alt="Book Cover" 
                      className="w-full h-64 object-cover rounded-md mb-4"
                    />
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">{item.title}</h3>
                    <h1 className="text-blue-600 mb-2">{item.author}</h1>
                    <h1 className="text-lg font-bold text-black-600">{item.price}</h1>
                  </div>

               ))}
                  

                </div>
              </TabItem>
              
              <TabItem title="Users" icon={HiUserCircle} className="py-2 px-4">
                <div className="mt-6 ">
                 {allUsers.map((item)=>(
                   <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                 
                    <div className="bg-gray-100  p-4">
                      <div className="text-xl font-bold text-blue-600 mb-3 text-center">ID: 1</div>
                      <div className="flex items-center space-x-4">
                        {/* <img 
                          src={item.imagUrl} 
                          alt="User Avatar" 
                          className="w-16 h-16 rounded-full object-cover"
                        /> */}
                        <div>
                          <h3 className="text-lg font-semibold text-gray-800">{item.username} </h3>
                          <h1 className="text-gray-600 text-sm">{item.email} </h1>
                        </div>
                      </div>
                    </div>

                  </div>
                 ))}
                  
                 
                </div>
              </TabItem>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminBooks

