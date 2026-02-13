
import React, { useEffect, useState } from 'react'
import {useFormik} from 'formik'
import {Navigate, useNavigate} from 'react-router-dom'
import * as YUP from 'yup';
import axios from 'axios'
// import API_URL from '../../config/API_URL'


const Login = () => {
  let LoginSchema = YUP.object({
      username : YUP.string().required("Insert Your Username"),
      password : YUP.string().required("Insert Your Password"),
  })
 
 














    let token = localStorage.getItem("sseccanimda");
    if(token){
        return <Navigate to="/home" replace/>
    }


    let navigate = useNavigate();
    useEffect(()=>{
        if(localStorage.getItem("sseccanimda")){
            navigate("/dashboard");
        }
    },[])



    let [errMsg, setErrMsg] = useState("");
    let LoginFrm = useFormik({
        initialValues : {
            username : "",
            password : ""
        },
        validationSchema : LoginSchema,
        onSubmit : (formData)=>{
            // console.log(formData)
            axios
            .post(`http://localhost:3000/api/v1/adminauth`, formData)
            .then(response=>{
                console.log(response.data)
                if(response.data.success==true){
                    // adminaccess
                    localStorage.setItem("sseccanimda", response.data.token);
                    localStorage.setItem("admin_name", response.data.name);
                    localStorage.setItem("admin_type", response.data.admintype);
                    navigate("/home");

                }else{
                    setErrMsg("This Username and Password Incorrect !");
                }
            })
        }
    })


  return (
    <>
  




    <section class="section coming-soon" data-section="section3">
    <div class="container">
      <form onSubmit={LoginFrm.handleSubmit}>
      <div class="row">
       
        <div class="col-md-7 offset-2">
          <div class="right-content">
            <div class="top-content">
              <h6 style={{fontSize:"20px"}}>LOGIN</h6>
            </div>
           
              <div class="row">
                <div class="col-md-12">
                  <fieldset>
                    <input name='username' onChange={LoginFrm.handleChange} type='text' className={'form-control ' + (LoginFrm.errors.username && LoginFrm.touched.username ? 'is-invalid' : '') } placeholder='Username' />
                  </fieldset>
                </div>
               
                <div class="col-md-12">
                  <fieldset>
                   <input name='password' onChange={LoginFrm.handleChange} type='password' className={'form-control ' + (LoginFrm.errors.password && LoginFrm.touched.password ? 'is-invalid' : '') } placeholder='Password' />
                  </fieldset>
                </div>
                <div class="col-md-12">
                  <p className='text-danger text-center'>{errMsg}</p>
                  <fieldset>
                    <button type="submit" id="form-submit" class="button">LOGIN</button>
                  </fieldset>

                </div>
              </div>
        
          </div>
        </div>
      </div>
      </form>
    </div>
  </section>
    
    </>
  )
}

export default Login