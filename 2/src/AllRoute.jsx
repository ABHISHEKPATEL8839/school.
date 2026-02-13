import React from 'react'
import Header from './components/header'
import Footer from './components/footer'
import Home from './pages/home'
import Login from './pages/login'
import Help from './pages/Help' 
import About from './pages/About'
import Contact from './pages/contact'
import { Route, Routes } from 'react-router-dom'
import Protected from './pages/user/Protected'
import Logout from './pages/Logout'

const AllRoute = () => {
  return (
    <>
    
    
    
   
<Header/>

   
  

   <Routes>
    <Route element={<Logout/>} path='/logout'/>

    <Route element={<Login/>} path='/'/>

<Route path='/home' element={<Home/>}/>
<Route path='/about' element={<About/>}/>
<Route path='/help' element={<Help/>}/>

<Route path='/contact' element={<Contact/>}/>




   </Routes>
   <Footer/>

    </>
  )
}

export default AllRoute