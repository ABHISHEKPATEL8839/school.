import React from 'react'
import { NavLink } from 'react-router-dom'

const header = () => {
  return (
      
  
  <header className="main-header clearfix" role="header">
    <div className="logo">
      <NavLink to="/Reg"><em>Grad</em> School</NavLink>
    </div>
    <NavLink to="#menu" className="menu-link "><i className="fa fa-bars"></i></NavLink>
    <nav id="menu" className="main-nav" role="navigation">
      <ul className="main-menu">
        <li><NavLink to="/home">Home</NavLink></li>
        <li className="has-submenu"><NavLink to="#section2">About Us</NavLink>
          <ul className="sub-menu">
            <li><NavLink to="#section2">Who we are?</NavLink></li>
            <li><NavLink to="#section3">What we do?</NavLink></li>
            <li><NavLink to="#section3">How it works?</NavLink></li>
            <li><NavLink to="https://templatemo.com/about" rel="sponsored" className="external">External URL</NavLink></li>
          </ul>
        </li>
        <li><NavLink to="/help">HELP</NavLink></li>
        {/* <!-- <li><NavLink to="#section5">Video</NavLink></li> --> */}
        <li><NavLink to="/contact">Contact</NavLink></li>
        {/* <li><NavLink to="/" >LOGIN</NavLink></li> */}
        {/* <li><NavLink to="/logout" >LOGOUT</NavLink></li> */}


        <li className="has-submenu mx-5"><NavLink to="#section2"><i class="fa fa-user" aria-hidden="true"></i></NavLink>
          <ul className="sub-menu">
            <li><NavLink to="myprofile">MY PROFILE</NavLink></li>
            <li><NavLink to="/logout">LOGOUT</NavLink></li>
             
          </ul>
        </li>
      </ul>
    </nav>
  </header>
  )
}

export default header