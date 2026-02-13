import React from 'react'
import { NavLink } from 'react-router-dom'

const footer = () => {
  return (
      <footer>
    <div className="container">
      <div className="row">
        <div className="col-md-12">
          <p><i className="fa fa-copyright"></i> welcome to Grad School  
          
           | Design: <NavLink to="https://templatemo.com" rel="sponsored" target="_parent">TemplateMo</NavLink><br/>
           Distributed By: <NavLink to="https://themewagon.com" rel="sponsored" target="_blank">abhishek</NavLink>
          
          </p>
        </div>
      </div>
    </div>
  </footer>
  )
}

export default footer