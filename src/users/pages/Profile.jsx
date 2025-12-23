import React, { useEffect }  from 'react'
import Header from '../components/Header'
import BookStoreFooter from '../../components/BookStoreFooter'
import EditProfile from '../components/EditProfile';
import { Button, TabItem, Tabs } from "flowbite-react";
import { HiAdjustments, HiClipboardList, HiUserCircle } from "react-icons/hi";
import { MdDashboard } from "react-icons/md";
import { useState } from 'react';
import { AddBookAPI } from '../../services/allAPI.JS';


function Profile() {
  
  
  const[bookDetails,setBookDetails]=useState({
    title:"",
        author:"",
        noOfPages:"",
        imageUrl:"",
        price:"",
        discountPrice:"",
        abstract:"",
        publisher:"",
        language:"",
        isbn:"",
        category:"",
        uploadImage:[]
      })
      console.log(bookDetails);

      //to hold imgurl//1.display img
      const[preview,setPreview]=useState('')
      //to hold img list array
     const[previewList,setPreviewList]=useState([])
     const[token,setToken]=useState('')
       const {title,author,noOfPages,imageUrl,price,discountPrice,abstract,publisher,language,isbn,category} = bookDetails

       const handleUpload=(e)=>{
        console.log(e.target.files[0]);//target.files[0] taken from the browser console
        //create a varible imgarry 
        let imgArray = bookDetails.uploadImage 
        imgArray.push(e.target.files[0])
        console.log(imgArray); //o/p=>[file,file] in thr brower console
        
        setBookDetails({...bookDetails,uploadImage:imgArray})
       //2imgdisplay
        //convert the img file to url
        const url=URL.createObjectURL(e.target.files[0])
        console.log(url);
        setPreview(url)
  
        //to hold 3 img details
        let imgList=previewList
        imgList.push(url)
        console.log(imgList)
       setPreviewList(imgList)

       }
      
  const handleAddBook = async () => {
    console.log(token);
    console.log(bookDetails);
    
    
  if (
    title === "" ||
    author === "" ||
    noOfPages === "" ||
    imageUrl === "" ||
    price === "" ||
    discountPrice === "" ||
    abstract === "" ||
    publisher === "" ||
    language === "" ||
    isbn === "" ||
    category === ""

  ) {
    alert("please fill the form");
    console.log("please fill");
  } else {
    //api calling
    //define reqheader
    //1 to get token
    const updatedToken=token.replace(/"/g,"")//remove  " "
    const reqHeader={
      Authorization : `Bearer ${updatedToken}`
    }
    //define reqbody from data
    const reqBody=new FormData()
    //reqbody.append("title",title)
    for(let key in bookDetails){
      if(key!=="uploadImage"){
        reqBody.append(key,bookDetails[key])
      }
      else{
        bookDetails.uploadImage.forEach(item=>{
          reqBody.append("uploadImage",item)
        })
      }
    }
    
  const response=await AddBookAPI(reqBody,reqHeader)
  console.log(response);
  
    console.log(bookDetails);
  }
};


//get the token 
useEffect(()=>{
  setToken(sessionStorage.getItem("token"))
},[])


  return (
    <div className="min-h-screen bg-gray-100">
      <Header />

      <div style={{ backgroundColor: "black" }} className="text-white p-8 pt-16 min-h-[200px] relative w-full">
       
        <div className="absolute top-10 left-10 z-10">
          <img
            src="https://cdn-icons-png.flaticon.com/128/3177/3177440.png"
            alt="Profile"
            className="w-32 h-32 rounded-full object-cover border-4 border-white shadow-xl"
          />
        </div>

  
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-start gap-8">
            <div className="flex-1 ml-0 md:ml-48">
              <h1 className="text-2xl font-bold text-white mb-3">
                Sarah Johnson
              </h1>
              <div className="mb-4">
                <h1 className="text-gray-300 leading-relaxed text-justify">
                  Book lover with a passion for literary fiction and historical novels.
                  Always found with a book in hand, exploring different worlds through pages.
                  Favorite authors include Jane Austen, Gabriel García Márquez, and Haruki Murakami.
                  Love discussing books and sharing recommendations with fellow readers.
                </h1>
              </div>
                  <EditProfile/>
             
            </div>
          </div>
        </div>
      </div>

      <div className="">
        <a href="#" >
         
        </a>
        <a href="#" >
         
        </a>
        <a href="#" >
          
        </a>
      </div>

     <div className="flex justify-center mt-10 w-full">
  <div className="w-full max-w-4xl">
    <div className="flex justify-between border-b border-gray-300">
      <Tabs aria-label="Default tabs" variant="default" className="w-full  flex justify-between">
        <TabItem active title="Sell Book" icon={HiUserCircle}>
          <div className='bg-gray-300 min-h-screen flex justify-center items-center' >
  <div className='bg-gray-100 p-10 rounded-lg shadow-md w-4/5'>
   <h1 className="text-2xl font-semibold text-center mb-8">Book Details</h1>

   
        <div className="grid grid-cols-2 gap-6">
          <input onChange={e=>setBookDetails({...bookDetails,title:e.target.value})} type="text" placeholder="Title" className="p-2 border rounded" />
          <input onChange={e=>setBookDetails({...bookDetails,publisher:e.target.value})} type="text" placeholder="Publisher" className="p-2 border rounded" />
          <input onChange={e=>setBookDetails({...bookDetails,author:e.target.value})} type="text" placeholder="Author" className="p-2 border rounded" />
          <input onChange={e=>setBookDetails({...bookDetails,language:e.target.value})} type="text" placeholder="Language" className="p-2 border rounded" />
          <input onChange={e=>setBookDetails({...bookDetails,noOfPages:e.target.value})} type="number" placeholder="No of Pages" className="p-2 border rounded" />
          <input onChange={e=>setBookDetails({...bookDetails,isbn:e.target.value})}type="number" placeholder="ISBN" className="p-2 border rounded" />
          <input onChange={e=>setBookDetails({...bookDetails,imageUrl:e.target.value})}type="text" placeholder="Image URL" className="p-2 border rounded" />
          <input onChange={e=>setBookDetails({...bookDetails,category:e.target.value})}type="text" placeholder="Category" className="p-2 border rounded" />
          <input onChange={e=>setBookDetails({...bookDetails,price:e.target.value})} type="number" placeholder="Price" className="p-2 border rounded" />
          <input onChange={e=>setBookDetails({...bookDetails,discountPrice:e.target.value})}type="number" placeholder="Discount Price" className="p-2 border rounded" />
         
        </div>
  <div className='flex' >
    <div className='w-1/2'> <textarea onChange={e=>setBookDetails({...bookDetails,abstract:e.target.value})}
          placeholder="Abstract"
          className="w-full p-2 border rounded mt-6 h-24"
        ></textarea></div>

         <div className='ms-50 mt-5 mb-6 w-1/2'>
          <label htmlFor="imgfile">
            <input id='imgfile' type="file" hidden onChange={(e)=>handleUpload(e)} />
            {/* //3 img disply */}
            {
                          previewList.length<3? preview && preview?
                          <div className='flex justify-evenly'>
                            <img src={preview} width={'100px'} height={'100px'} alt="" />
                             <img src="https://cdn-icons-png.flaticon.com/128/3024/3024515.png" width={'50px'}  height={"20px"}/>
                             </div>
                            
                            :
                            <img src="https://cdn-icons-png.flaticon.com/128/3097/3097412.png" width={'100px'}  height={"100px"}/>
                            :""

                        }

                        {
                          preview && <div className='flex justify-evenly flex-wrap'>
                            {
                              previewList?.map(item=>(
                                <img src={item} alt="" width={"80px"} height={"80px"}/>

                              ))
                            }

                          </div>
                        }

          </label>

        </div>
  </div>
             
       
 

        <div className="flex justify-end gap-4 me-20 mt-6">
          <button type='button'  className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded">
            cancel
          </button>
          <button type='button' onClick={handleAddBook} className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded">
            Submit
          </button>
        </div>
        
  
  </div>


</div>
        </TabItem>

        <TabItem title="Book Status" icon={MdDashboard}>
          <div className='bg-gray-300 flex'>
            <div className='w-1/2 p-3'>
            <h1 className='text-xl'>Long walk to freedom</h1>
            <p>mm</p>
            <p className='text-blue-800'>$200</p>
            <img src="https://cdn-icons-png.flaticon.com/128/6188/6188726.png" width='80px' height='50px' alt="" />
            </div>
            <div className='w-1/2'>
            <img className='ms-30 mt-5 mb-5' src="https://cdn.pixabay.com/photo/2016/08/11/19/34/barack-1586628_1280.jpg" width="300px" height="200px" alt="" />
            <Button className='ms-86 mb-5' style={{ backgroundColor: "red" }}>Delete</Button></div>
           
          </div>
        </TabItem>

        <TabItem title="Purchase History" icon={HiAdjustments}>
         <div className='bg-gray-300 flex ps-5 pt-5 pb-5'>
            <div className='w-1/2 p-3'>
            <h1 className='text-xl'>Long walk to freedom</h1>
            <p>mm</p>
            <p className='text-blue-800'>$200</p>
            <p className=' text-justify'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Tenetur, rerum possimus error ullam beatae aperiam repudiandae quod? Est nisi blanditiis recusandae maiores exercitationem facilis quasi! Veritatis impedit quidem iste consectetur?
            repudiandae nesciunt minima reprehenderit, minus sapiente hic quae ipsa blanditiis.
           </p>
            <img  src="https://cdn-icons-png.flaticon.com/128/6188/6188726.png" width='80px' height='50px' alt="" />
            </div>
            <div className='w-1/2'>
            <img className='ms-25 mt-15' src="https://cdn.pixabay.com/photo/2016/08/11/19/34/barack-1586628_1280.jpg" width="300px" height="200px" alt="" />
         </div>
           
          </div>
        </TabItem>
      </Tabs>
    </div>
  </div>
</div>
     



     
 
    
      <BookStoreFooter />
    </div>
  )
}

export default Profile
