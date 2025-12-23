import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import BookStoreFooter from "../../components/BookStoreFooter";
import { FaEye } from "react-icons/fa";
import { Button, Modal, ModalHeader, ModalBody } from "flowbite-react";
import { FaCameraRetro } from "react-icons/fa";
import { useParams } from "react-router-dom";
import { getBookAPI } from "../../services/allAPI.JS";
import {loadStripe} from '@stripe/stripe-js';
import { makePaymentAPI } from "../../services/allAPI.JS";

function Viewbook() {
 
  // const params=useParams()
  // console.log(useParams);
//to hold token from localstorage
  const[token,setToken]=useState('')
  const[bookData,setBookData]=useState({})
  const{id}=useParams()
  console.log(id);

const getABook=async(id)=>{
  const updatedToken = token.replace(/"/g, "")
  
      const reqHeader = {
        Authorization: `Bearer ${updatedToken}`
      }
      console.log(reqHeader);
      try {
        const response = await getBookAPI(id,reqHeader)
        console.log(response);
        setBookData(response.data)
  
  
      }
      catch (err) {
        console.log("error" + err);
  
      }
}
// const makepayment=async()=>{
//   console.log(bookData);
//   const stripe = await loadStripe('pk_test_51Scpn1FRXDG9FU1xBtZ81e24Ac8Pvx0Rsn4M7HXD8JCIF1XFck7b8QypyeCX6TwWv8B9qh9VzoufUrw4ccyplF4300wgaEcl20');
//   console.log(stripe);
//   //1 to get token
//     const updatedToken=token.replace(/"/g,"")//remove  " "
//     const reqHeader={
//       Authorization : `Bearer ${updatedToken}`
//     }
//     //define reqbody from data
//     const reqBody={
//      bookDetails: bookData,      // full book object
//   email: user.email  
//     }
//     const response=await makePaymentAPI(reqBody,reqHeader)
//     console.log(response);

//     const sessionID = response.data.sessionID//sessionID from bookcontroller
//     const res = stripe.redirectToCheckout({sessionID})
//     console.log(res);
    
//     if(res.error){
//       console.log("error in payment");
      
//     }
    
// }

//function for  make payment
  
const makepayment=async()=>{
      console.log(bookData);
      const stripe = await loadStripe('pk_test_51Scpn1FRXDG9FU1xBtZ81e24Ac8Pvx0Rsn4M7HXD8JCIF1XFck7b8QypyeCX6TwWv8B9qh9VzoufUrw4ccyplF4300wgaEcl20');
      console.log(stripe);

       const updatedToken = token.replace(/"/g,"")

        const reqHeader = {
          Authorization : `Bearer ${updatedToken}`
        }
        //define reqBody - Form Data
        const reqBody = {
         bookDetails:bookData
        }

        const response = await makePaymentAPI(reqBody,reqHeader)
        console.log(response);
const checkoutUrl = response.data.url;
window.location.href = checkoutUrl;   // redirect directly

        const sessionId = response.data.sessionID;  // make sure backend returns session.id
          stripe.initCheckout({
      sessionId: sessionId
    });


        // const sessionID = response.data.sessionID
        // const res = stripe.redirectToCheckout({
        //   sessionID
        // })
        // console.log(res);
        
        // if(res.error){
        //   console.log("Error in payment"); 
        // }
  }

useEffect(() => {
    setToken(sessionStorage.getItem('token'))
    if (token) {
      getABook(id)
    }
  }, [token])
   const [openModal, setOpenModal] = useState(false);
  return (
    <div>
      <Header />
      <div className="flex bg-gray-100 rounded shadow">
        <div className="w-1/2">
          <img
            src={bookData.imageUrl}
            className="m-10"
            width="500px"
            height="500px"
            alt=""
          />
        </div>

        <div className="w-1/2">
          <div className="flex items-center justify-between px-10 pt-20">
            <h1 className="text-xl font-bold ms-73">{bookData.title}</h1>
            <button
              className="p-2 bg-blue-100 hover:bg-blue-200 rounded-full"
              onClick={() => setOpenModal(true)}
            >
              <FaEye className="text-blue-600 text-xl" />
            </button>
          </div>

          <p className="text-center text-xl text-blue-600">{bookData.author}</p>
          <br />

          <div className="justify-between items-center gap-10 px-8">
            <p>
             <div>
                  <span className="text-gray-600 font-medium block mb-0.5">Publisher:</span>
                  <span className="text-gray-900 font-semibold">{bookData.publisher}</span>
                </div>

            </p>
            <p>
             <div>
                  <span className="text-gray-600 font-medium block mb-0.5">Language:</span>
                  <span className="text-gray-900 font-semibold">{bookData.language}</span>
                </div>

            </p>
            <p>
              <div>
                  <span className="text-gray-600 font-medium block mb-0.5">No. of Pages:</span>
                  <span className="text-gray-900 font-semibold">{bookData.noOfPages}</span>
                </div>

            </p>
            <p>
             <div>
                  <span className="text-gray-600 font-medium block mb-0.5">Seller Email:</span>
                  <span className="text-gray-900 font-semibold">{bookData.userMail}</span>
                </div>

            </p>
            <p>
              <div>
                 <span className="text-gray-600 font-medium block mb-0.5">Real Price:</span>

               <span className="text-gray-900 font-bold text-xl">{bookData.price}</span>
              </div>
               

            </p>
            <p>
             <span className="text-gray-600 font-medium block mb-0.5">ISBN:</span>
                  <span className="text-gray-900 font-semibold">{bookData.isbn}</span>
            </p>
          </div>

          <p className="mt-3 text-justify px-8">
          <span className="text-gray-600 font-medium block mb-0.5">Abstract:</span>
                  <span className="text-gray-900 font-semibold">{bookData.abstract}</span>
          </p>

          <div className="flex">
            <Button
              style={{ backgroundColor: "#3e486dff" }}
              className="w-1/4 mt-3 m-5 ms-20 text-white rounded-r"
            >
              Back
            </Button>
            <Button onClick={makepayment}
              style={{ backgroundColor: "#1f5a31ff" }}
              className="w-1/4 mt-3 m-5 ms-20 text-white rounded-r"
            >
              Buy Now
            </Button>
          </div>
        </div>
      </div>

      <Modal
      show={openModal}

        onClose={() => setOpenModal(false)}
        size="4xl"
        popup
        className="rounded-2xl shadow"
      >
        <ModalHeader className="bg-[#1f2438ff] text-white text-lg font-semibold">
          Book Photos
        </ModalHeader>
        <ModalBody className="bg-white text-center">
  <div className="flex items-center justify-center gap-2 text-blue-500 mb-4">
    <FaCameraRetro className="text-xl mt-5" />
    <span className="mt-5">Camera click of the book in the hand of seller</span>
  </div>
  <div className="flex justify-center gap-5">
    <img
      src="https://cdn.pixabay.com/photo/2017/03/14/12/48/young-girl-2143037_1280.jpg"
      alt="book1"
      className="w-64 h-64 rounded-lg object-cover shadow"
    />
    <img
      src="https://cdn.pixabay.com/photo/2017/03/14/12/48/young-girl-2143037_1280.jpg"
      alt="book2"
      className="w-64 h-64 rounded-lg object-cover shadow"
    />
  </div>
</ModalBody>
      </Modal>

      <BookStoreFooter />
    </div>
  );
}

export default Viewbook;
