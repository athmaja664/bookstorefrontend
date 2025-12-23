import React, { useContext } from 'react'
import Header from '../components/Header'
import { Button } from 'flowbite-react'
import BookStoreFooter from '../../components/BookStoreFooter'
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { AllBookAPI } from '../../services/allAPI.JS';
import { searchContext } from '../../ContextShareAPI/ContextShare'



function AllBooks() {
  //2 to hold the token form the local stoarge
  const [token, setToken] = useState('')
  const [allBooks, setAllBooks] = useState([])
  //to hold tempory bookdetaile(for filtering,seaching)
  const[tempData,setTempData]=useState([])
 //contextshare
  const{searchKey,setSearchKey}=useContext(searchContext)
  console.log(searchKey);
  
  const getAllBooks = async (searchKey,token) => {
    const updatedToken = token.replace(/"/g, "")

    const reqHeader = {
      Authorization: `Bearer ${updatedToken}`
    }
    console.log(reqHeader);
    try {
      const response = await AllBookAPI(searchKey,reqHeader)
      console.log(response);
      setAllBooks(response.data)
      setTempData(response.data)

    }
    catch (err) {
      console.log("error" + err);
    }
  }

  const handleFilter=(category)=>{
    if(category=='All'){
      setAllBooks(tempData)//im tempdata all details sre stored in
    }else{
 console.log(category);
    //tempData.category==category
    setAllBooks(tempData.filter(item=>(item.category).toLowerCase().trim()==category.toLowerCase().trim()))
    }
   
  }


  useEffect(() => {
    setToken(sessionStorage.getItem('token'))
    if (token) {
      getAllBooks(searchKey,token)
    }
  }, [searchKey,token])

  return (
    <>
      <Header />
      {token ? (
        <>
          <div className='flex flex-col items-center'>
            <h1 className='font-semibold text-center pt-5 text-3xl'>
              Collections
            </h1>

            <div className='flex'>
              <input
                type="search"  value={searchKey} onChange={(e)=>setSearchKey(e.target.value)}
                placeholder="Search By Title"
                className='border-1 rounded-lg mt-5 w-[50vh]'
              />
              <Button className='mt-4 ms-1 w-[10vh]'>
                search
              </Button>
            </div>
          </div>

          <div className='flex mt-20'>
                 
          <div className="p-6">
            <h2 className="text-xl font-semibold mb-4">Filters</h2>
            <ul className="space-y-3 text-gray-800">
              <li className="flex items-center"><input type="radio" name="category" onClick={()=>handleFilter("All")} className="mr-2 accent-black" />All</li>
              <li className="flex items-center"><input type="radio" name="category" onClick={()=>handleFilter("Literary Fiction")} className="mr-2 accent-black" />Literary Fiction</li>
              <li className="flex items-center"><input type="radio" name="category" onClick={()=>handleFilter("Philosophy")} className="mr-2 accent-black" />Philosophy</li>
              <li className="flex items-center"><input type="radio" name="category" onClick={()=>handleFilter("Thriller")} className="mr-2 accent-black" />Thriller</li>
              <li className="flex items-center"><input type="radio" name="category" onClick={()=>handleFilter("Romance")} className="mr-2 accent-black" />Romance</li>
              <li className="flex items-center"><input type="radio" name="category" onClick={()=>handleFilter("HoR")} className="mr-2 accent-black" />HoR</li>
              <li className="flex items-center"><input type="radio" name="category" onClick={()=>handleFilter("Auto/Biography")} className="mr-2 accent-black" />Auto/Biography</li>
              <li className="flex items-center"><input type="radio" name="category" onClick={()=>handleFilter("Self-Help")} className="mr-2 accent-black" />Self-Help</li>
              <li className="flex items-center"><input type="radio" name="category" onClick={()=>handleFilter("Politics")} className="mr-2 accent-black" />Politics</li>
              <li className="flex items-center"><input type="radio" name="category" onClick={()=>handleFilter("No-filter")} className="mr-2 accent-black" />No-filter</li>
            </ul>
          </div>
          <div className="flex-1 px-10 mb-10">
  <div className="flex flex-wrap justify-evenly items-center gap-8">
    {allBooks.length > 0 ? (
      allBooks.map((item) => (
        <Link to={`/viewBooks/${item._id}`} key={item._id}>
          <div
            className="max-w-sm p-5 shadow-xl border rounded-xl bg-white hover:shadow-2xl transition"
            style={{
              height: "450px",
              width: "300px",
              backgroundColor: "wheat",
            }}
          >
            <img
              src={item.imageUrl}
              alt={item.title}
              style={{ height: "300px", width: "100%", objectFit: "cover" }}
            />

            <h5 className="text-2xl font-bold mt-3">{item.title}</h5>

            <p className="font-normal text-gray-700">
              <span>
                Price :
                <strike className="text-red-600 ml-2 mr-1">{item.price}</strike>
              </span>
              <span className="font-semibold text-green-800">
                {item.discountPrice}
              </span>
            </p>
          </div>
        </Link>
      ))
    ) : (
      <h1 className="text-center text-xl font-semibold">No books Found...</h1>
    )}
  </div>
</div>
</div>

        </>
      ) : (
        // IF NOT LOGGED in-show this
        <div className="text-center mt-10 text-2xl font-semibold text-red-600">
          Please<Link to="/login" className="font-bold text-blue-600">
            login
          </Link>
          to explore more
          <div >
            <img className="mx-auto mb-20" src="https://miro.medium.com/v2/resize:fit:1358/1*Q9rG-O16IswIzCtCVYX4nA.gif"></img>


          </div>
        </div>

      )}
      <BookStoreFooter />

    </>
  );
}

export default AllBooks;


//   const[books,SetBooks]=useState("")
//   const[token,SetToken]=useState("")
//   const getAdminBooks=async(token)=>{
//     const updatedToken=token.replace(/"/g,"")
//      console.log(updatedToken)
//      try{
// const response=
//      }
//      catch(err){
//       console.log('message:ERROR',err);
//      }
//   }




//   useEffect(()=>{
//     const storedToken = sessionStorage.getItem("token")
//     if(storedToken){
//       SetToken(storedToken)
//     }
//   },[])