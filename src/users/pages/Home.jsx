import React, { useContext, useEffect } from 'react'
import Header from '../components/Header'
import { Button, Card } from "flowbite-react";
import AOS from 'aos';
import 'aos/dist/aos.css';
import BookStoreFooter from '../../components/BookStoreFooter';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { HomeBookAPI } from '../../services/allAPI.JS';
import { useState } from 'react';
import { searchContext } from '../../ContextShareAPI/ContextShare';


function Home() {
   useEffect(() => {
    AOS.init({ duration: 1000 }); 
  }, []);
    const navigate=useNavigate()
  const [homeBook, setHomeBook] = useState([])
  const {searchKey,setSearchKey}=useContext(searchContext)
  console.log(searchKey);
  //to hold token from the localstorage
  const[token,setToken]=useState('')
  

  //get home book(api call)
  const getHomeBooks=async()=>{
    try{
      const response = await HomeBookAPI()
      console.log(response.data); 
      setHomeBook(response.data)  
    }
    catch(err){ 
         console.log("err",err);
        }
  }

  const handleSearch=async()=>{
    if(searchKey==''){
      alert("Please fill the form")
    }
    else if(!token){
      alert("PLease Login")
      navigate('/login')
    }
    else if(token && searchKey){
     navigate("/allbooks")
    }
    else{
      alert('Invalid')
    }
  }
 useEffect(()=>{
      setToken(sessionStorage.getItem('token'))
    //handleSearch(searchKey)
  },[])
 

  

  return (
   
    <div>
      <Header />
      <div className='relative'>
        <img 
          src="https://cdn.pixabay.com/photo/2021/08/21/23/14/book-shop-6563786_1280.jpg" 
          alt="Book Shop" 
          className='w-full h-[80vh] object-cover' 
        />
        
        <div className="absolute top-60 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center space-y-4 z-10">
          <h1 className="text-4xl font-bold text-white">Discover Your Next Favorite Book</h1>
          <p className="text-lg text-white">Explore thousands of books and authors around the world.</p>

          <div className="bg-gray-300 rounded-full py-2 px-6 w-96 hover:shadow-lg transition-shadow duration-300 mx-auto">
         <div className="flex items-center w-full">
  <input
    type="text" value={searchKey} onChange={(e)=>setSearchKey(e.target.value)}
    placeholder="Search"
    className="flex-1 bg-transparent outline-none  px-3 py-2"
  />

  <Button onClick={handleSearch} className="ms-2 px-6">
    Search
  </Button>
</div>


          </div>
        </div>
      </div>

      <div>
        <p className='font-semibold text-center pt-7'>NEW ARRIVALS</p>
        <h1 className='font-bold text-xl text-center pt-3'>Explore Our Latest Collection</h1>
       
        <div className='flex justify-evenly gap-5 m-2 mt-10'>{
          homeBook.length>0?
            homeBook.map(item=>(
          <Card
            style={{ backgroundColor: "#eee5c9ff" }}
            className="max-w-sm "
            imgAlt="Book Image"
           imgSrc={item.imageUrl}
              ///ClassName="w-48 h-40 object-cover mx-auto mt-4 rounded"
              ClassName='w-48 h-40 object-cover mx-auto mt-4 rounded'
          >
            <h5 className="text-2xl font-bold tracking-tight text-black dark:text-black text-center">
             {item.title}
            </h5>
            <p className="font-normal text-black dark:text-black text-center">
              {item.abstract}
            </p>
          </Card>
            )):"NO BOOK FOUND"}
         

          

         
        </div>

        <div className="flex justify-center mt-6">
         <Link to={'/allBooks'}>
          <Button  style={{ backgroundColor: "#1f2438ff"  }} className="rounded-full px-6 py-2 bg-yellow-900 text-white hover:bg-yellow-800">
            Explore More
          </Button>
         </Link>
        </div>    
      </div>

     <p className='font-semibold text-center pt-7'>FEATURED AUTHORS</p>
<h1 className='font-bold text-xl text-center pt-3'>Captivates with every word</h1>

<div className="overflow-hidden mt-10 flex justify-center gap-10">
  <div data-aos="fade-right" className="flex-1 flex flex-col justify-center">
    <p className="mx-auto max-w-xl text-justify">
      Lorem ipsum dolor sit amet consectetur, adipisicing elit. Modi debitis suscipit quisquam sunt laboriosam dolorum magni aliquid totam dolore consequuntur quasi ratione, quis adipisci rerum! Molestias ratione ut deleniti libero!
      Possimus repellendus quaerat non, neque dicta cupiditate corrupti, consequuntur blanditiis expedita eaque! <br /> <br />
       Lorem ipsum dolor sit amet consectetur, adipisicing elit. 
      Possimus repellendus quaerat non, inventore neque expedita alias earum unde temporibus nam molestiae ut exercitationem veritatis animi! Sequi obcaecati maiores perspiciatis necessitatibus, neque dicta cupiditate corrupti, consequuntur blanditiis expedita eaque!
    </p>
  </div>
  <div data-aos="fade-left" className="flex-1 flex flex-col justify-center text-center">
    <img className='m-10 mt-10' src="https://cdn.pixabay.com/photo/2020/04/19/18/46/company-5064997_1280.jpg
" alt="" />
  </div>
</div>


 <p className='font-semibold text-center pt-7'>FEATURED AUTHORS</p>
<h1 className='font-bold text-xl text-center pt-3'>Captivates with every word</h1>
 <img className='mx-auto w-52 h-52 rounded-full object-cover mt-10' src="https://cdn.pixabay.com/photo/2016/11/29/09/38/adult-1868750_1280.jpg
" alt="" />
   <p className='font-semibold text-center pt-7'>Alen Joseph</p>
   <p className='p-10'>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Accusamus illum omnis quis! Enim quo tempore velit? Ipsum unde soluta dicta vitae nisi repudiandae illum nemo officiis voluptatum laborum. Laborum, ex.
   Nesciunt fuga quasi tenetur. Ipsum perspiciatis quis dolores. Accusamus vel sit, non, quisquam, provident odio eveniet tempora nulla quibusdam tenetur fugiat. Rerum possimus deleniti ab labore quis cumque iusto laudantium.</p>

   
  <BookStoreFooter/>
    </div>
  )
}

export default Home
