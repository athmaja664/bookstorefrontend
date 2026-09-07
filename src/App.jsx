import './App.css'
import { Route, Router, Routes } from 'react-router-dom'
import AllBooks from "./users/pages/AllBooks";

import Home from './users/pages/Home';
import Auth from './pages/Auth';
import Careers from './users/pages/Careers';
import Contact from './users/pages/Contact';
import Profile from './users/pages/Profile';
import Viewbook from './users/pages/Viewbook';
import { useEffect, useState } from 'react';
import Preloader from './components/Preloader';
import Paymentsuccess from './users/pages/Paymentsuccess'
import Paymenterror from './users/pages/Paymenterror'
import AdminCareers from './admin/pages/AdminCareers'
import AdminSettings from './admin/pages/AdminSettings'
import AdminBooks from './admin/pages/AdminBooks'
import AdminHome from './admin/pages/AdminHome';
import PagenotFound from './pages/PagenotFound';


function App() {
  const [isLoading,setIsLoading]=useState(false)

  useEffect(()=>{
 setTimeout(()=>{
      setIsLoading(true)
 },3000)
  },[])
  
  return (
    <>
      <Routes>
        <Route path='/' element={isLoading?<Home/>:<Preloader/>}/>
        <Route path='login' element={<Auth/>}/>
        <Route path='register' element={<Auth register/>}/>
         <Route path='allBooks' element={<AllBooks/>}/>
        <Route path='viewBooks/:id' element={<Viewbook/>}/>
        <Route path='careers' element={<Careers/>}/>
        <Route path='contact' element={<Contact/>}/>
        <Route path='profile' element={<Profile/>}/>
        <Route path='*' element={<PagenotFound/>}/>
        <Route path='/admin-books' element={<AdminBooks />} />
        <Route path='/admin-career' element={<AdminCareers />} />
        <Route path='/admin-settings' element={<AdminSettings />} />
         <Route path='/admin-home' element={<AdminHome />} />
        <Route path='/payment-success' element={<Paymentsuccess />} />
        <Route path='/payment-error' element={<Paymenterror/>}/>
      </Routes>
    </>
  )
}

export default App



























