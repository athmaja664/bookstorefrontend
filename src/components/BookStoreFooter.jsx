import React from 'react'
import { FaFacebook } from "react-icons/fa";
import { FaInstagramSquare } from "react-icons/fa";
import { IoLogoWhatsapp } from "react-icons/io";
function BookStoreFooter() {
  return (
    <div>
      <div className='flex' style={{ backgroundColor: "#eee5c9ff" }}>
        <div className='w-1/2'>
          <h1 className='font-semibold text-xl ps-10 pt-10'>ABOUT US</h1>
          <p className='ps-10 pt-5 text-justify'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Minima, quam. Eveniet minus perspiciatis, hic totam nihil non quisquam rem pariatur eius aperiam mollitia, voluptatibus voluptatum consequuntur praesentium asperiores necessitatibus dolorum.</p>
        </div>
        <div className='w-1/2'>
          {/* <h1 className='font-semibold text-xl text-center pt-10'>NEWSLETTER</h1>
          <p className='ps-35 pt-5 text-justify'>Stay updated with our latest trends</p> */}
          {/* <div className="bg-white rounded-full py-2 mt-5 m-10 px-10 w-60 hover:shadow-lg transition-shadow duration-300 mx-auto"> */}
            {/* <input
              type="email"
              placeholder="Email"
              className="w-full bg-transparent outline-none border-none px-2"
            /> */}
          {/* </div> */}

        </div>
        <div className='w-1/2'>
          <h1 className='font-semibold text-xl ps-10 pt-10'>FOLLOW US ON</h1>
          <p className='ps-10 pt-5 text-justify'>Let us be social</p>
          <div className='mt-3 ms-10 flex justify-content'>
            <FaFacebook />
            <FaInstagramSquare className='ms-3' />
            <IoLogoWhatsapp className='ms-3' />
          </div>
        </div>
      </div>
      <div style={{ backgroundColor: "#1f2438ff" }}>
        <p className="text-center text-white text-sm p-8">
          © 2025 BookStore. All Rights Reserved. Crafted with ❤ for book lovers.
        </p>
      </div>
    </div>
  )
}

export default BookStoreFooter
