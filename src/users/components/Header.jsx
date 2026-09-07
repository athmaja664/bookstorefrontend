import React, { useState,useEffect } from 'react'
import {
  Avatar,
  Button,
  Dropdown,
  DropdownDivider,
  DropdownHeader,
  DropdownItem,
  Navbar,
  NavbarBrand,
  NavbarCollapse,
  NavbarLink,
  NavbarToggle,
} from "flowbite-react";
import { FaFacebook, FaUser } from "react-icons/fa";
import { FaInstagramSquare } from "react-icons/fa";
import { IoLogoWhatsapp } from "react-icons/io";
import { Link } from 'react-router-dom';


function Header() {
  //2 to hold the user details
const [userData,setUserData]=useState({})
  // //1 get user details

  // let userDetails=JSON.parse(sessionStorage.getItem('userDetails'))
  // console.log(userDetails);
  console.log(userData);
  
  
  useEffect(()=>{
    setUserData(JSON.parse(sessionStorage.getItem("userDetails")));

  },[])
  return (
    <div>
 <Navbar fluid rounded style={{ backgroundColor: "#eee5c9ff" }}>


      <NavbarBrand >
        <img src="https://cdn-icons-png.flaticon.com/128/3145/3145765.png" className="mr-3 h-6 sm:h-9 " alt=" Logo" />
        <span className="self-center  whitespace-nowrap text-xl font-semibold dark:text-black">BOOK STORE</span>
      </NavbarBrand>
      <div>
        
      </div>
      <div className="flex md:order-2 ">
        <div className='mt-3 me-3 flex justify-content'>
          <FaFacebook />   
          <FaInstagramSquare className='ms-3'/>
          <IoLogoWhatsapp className='ms-3'/>
        </div>
        {
          userData?
        
        <Dropdown  style={{ backgroundColor: "#eee5c9ff" }}
          arrowIcon={false}
          inline
          label={
            <Avatar alt="User settings" img="https://cdn-icons-png.flaticon.com/128/1144/1144760.png" rounded />
          }
        >
          <DropdownHeader >
            <span className="block text-sm"> {userData.username}</span>
            <span className="block truncate text-sm font-medium"> {userData.email}</span>
          </DropdownHeader>
          <DropdownItem>Dashboard</DropdownItem>
          <DropdownItem>Settings</DropdownItem>
          <DropdownItem>Earnings</DropdownItem>
          <DropdownDivider />
          <DropdownItem>Sign out</DropdownItem>

        </Dropdown>:

 <Link to="/login">
              <Button className="flex items-center space-x-2 bg-white hover:bg-gray-50 border border-gray-300 focus:ring-gray-200">
                <FaUser className="text-gray-700" size={16} />
                <span className="text-gray-700">Login</span>
              </Button>
            </Link>

        }
        <NavbarToggle />
      </div>
     
      
      <div>
      <NavbarCollapse>
        <NavbarLink className='dark:text-black' href="/" active>
          Home
        </NavbarLink>
        <NavbarLink  className='dark:text-black'  href="allBooks">
        Books  </NavbarLink>
        {/* <NavbarLink  className='dark:text-black'  href="careers">Careers</NavbarLink> */}
        <NavbarLink  className='dark:text-black'  href="contact">Contact</NavbarLink>
      </NavbarCollapse>
      </div>
    </Navbar>
     </div>
  )
}

export default Header
