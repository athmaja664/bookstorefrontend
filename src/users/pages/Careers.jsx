import React, { useEffect } from 'react'
import Header from '../components/Header'
import BookStoreFooter from '../../components/BookStoreFooter'
import { Button, Checkbox, Label, Modal, ModalBody, ModalHeader, TextInput } from "flowbite-react";
import { useState } from "react";
import { FileInput } from "flowbite-react";
import { AllUserJobAPI } from '../../services/allAPI.JS';

function Careers() {
const [openModal, setOpenModal] = useState(false);
  const [email, setEmail] = useState("");

  function onCloseModal() {
    setOpenModal(false);
    setEmail("");}

const[token,setToken]=useState('')
const[allJobs,setAllJobs]=useState([])
console.log(token);

const getAllJobs=async()=>{
  const updatedToken=token.replace(/"/g,"")
  console.log(updatedToken);
  
  const reqHeader={
    Authorization: `Bearer ${updatedToken}`
  }
  console.log(reqHeader);
  try{
    const response=await AllUserJobAPI(reqHeader)
    console.log(response);
    setAllJobs(response?.data)
    
  }
  catch(err){
    console.log("error"+err);
    
  }
  
}
useEffect(()=>{
  setToken(sessionStorage.getItem('token'))
  if(token){
    getAllJobs()
  }
},[token])

  return (
    <>
     <Header/>
    <div className="container mx-auto px-5 py-10">
 
  <h1 className="text-3xl font-bold text-center mb-5">Careers</h1>


  <p className="text-center max-w-3xl mx-auto mb-10 text-justify">
    Lorem ipsum dolor sit amet consectetur adipisicing elit. Distinctio inventore placeat nemo voluptatem iure, iste asperiores quia amet sint, similique corrupti praesentium delectus nesciunt odit laudantium. Beatae repudiandae amet odit! Lorem ipsum dolor sit amet, consectetur adipisicing elit. Soluta, doloremque ullam itaque atque totam quasi molestias cumque ducimus fuga voluptate suscipit vel distinctio omnis voluptates obcaecati quidem quas iure? Facere?
  </p>

  <h2 className="text-xl font-semibold mb-5 text-center">Current Openings</h2>

  <div className="flex justify-center mb-8">
    <input
      type="text"
      placeholder="Job Title"
      className="border p-2 rounded-l w-1/2 focus:outline-none"
    />
    <button  style={{ backgroundColor: "#1f2438ff"  }} className="bg-green-700 text-white px-4 rounded-r">
      Search
    </button>
  </div>


  <div className="bg-white  p-5 max-w-7xl mx-auto mb-5 ">
    <div className="  flex-col justify-between items-start mb-4">
      {allJobs.map((item)=>(
      <div className='w-full  border border-1 mb-2'>
        <h3 className="font-semibold text-lg ps-5 pt-4">Hr Assistant</h3>
      <button  onClick={() => setOpenModal(true)} style={{ backgroundColor: "#1f2438ff"  }} className="bg-blue-700 text-white px-4 py-2 ms-5 mt-4 mb-3 rounded hover:bg-blue-800 flex items-center">
        Apply
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-4 w-4 ml-1"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M12 5l7 7-7 7" />
        </svg>
      </button>
    <p className="mb-1"><span className="font-semibold ps-5 pt-4">📍 Location:</span> {item.location}</p>
    <p className="mb-1"><span className="font-semibold ps-5 pt-4">Job Type:</span> {item.jobtype}</p>
    <p className="mb-1"><span className="font-semibold ps-5 pt-4">Salary:</span> {item.salary}</p>
    <p className="mb-1"><span className="font-semibold ps-5 pt-4">Qualification:</span>{item.qualification} </p>
    <p className="mb-1"><span className="font-semibold ps-5 pt-4">Experience:</span> {item.experince}</p>
    <p className="mb-1"><span className="font-semibold ps-5 pt-4 pb-5">Description:</span> {item.description}</p>
      </div>
    ))}
      
 

       <Modal className='rounded-2xl shadow'  show={openModal} size="2xl" onClose={onCloseModal} popup>
        <ModalHeader className='text-center ps-30' style={{ backgroundColor: "#1f2438ff"  }}>Application Form</ModalHeader>
        <ModalBody style={{ backgroundColor: "#eee5c9ff" }}>
          <div className="space-y-6 pt-5">
           
            <div >
              <div className='flex'>
                <div className='w-1/2'><div className="mb-2 block text-black dark:text-black">
                
              </div><input
        type="text"
        placeholder="Full Name"
        className="w-full p-2 mt-5  border rounded"
      /></div>
                <div className='w-1/2'><div className="mb-2 block text-black dark:text-black">
               
              </div> <input
        type="text"
        placeholder="Qualification"
        className="w-full p-2 mt-5 ms-2 border rounded"
      /></div>
              </div>

              <div className='flex'>
                <div className='w-1/2'><div className="mb-2 block text-black dark:text-black">
               
              </div> <input
        type="email"
        placeholder="Email Id"
        className="w-full p-2 mt-5 border rounded"
      /></div>
                <div className='w-1/2'><div className="mb-2  text-black dark:text-black">
                
              </div> <input
        type="number"
        placeholder="Phone"
        className="w-full p-2 mt-5 ms-2 border rounded"
      /></div>
              </div>

              <textarea 
        placeholder="Cover Letter"
        className="w-full p-2 mt-5 border rounded"
      />
      

      
  

     <div className="flex mt-5 w-full items-center justify-center">
      <Label  style={{ backgroundColor: "white" }}
        htmlFor="dropzone-file"
        className="flex h-64 w-full cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-300 bg-gray-50 hover:bg-gray-100 dark:border-gray-600 dark:bg-gray-700 dark:hover:border-gray-500 dark:hover:bg-gray-600"
      >
        <div className="flex flex-col items-center justify-center pb-6 pt-5">
          <svg
            className="mb-4 h-8 w-8 text-gray-500 dark:text-gray-400"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 20 16"
          >
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2"
            />
          </svg>
          <p className="mb-2 text-sm text-gray-500 dark:text-gray-400">
            <span className="font-semibold">Click to upload</span> or drag and drop
          </p>
          <p className="text-xs text-gray-500 dark:text-gray-400">SVG, PNG, JPG or GIF (MAX. 800x400px)</p>
        </div>
        <FileInput id="dropzone-file" className="hidden" />
      </Label>
    </div>
            </div>
           
           
            <div className="w-full flex">
              <div className='w-1/2 ms-100 ' ><Button>Reset</Button></div>
              <div className='w-1/2 '><Button style={{ backgroundColor: "#1f5a31ff" }}>Submit</Button></div>
              
            </div>
            
          </div>
        </ModalBody>
            </Modal>
    </div>
   
    
  </div>
</div>
<BookStoreFooter/>
</>
  )
}

export default Careers