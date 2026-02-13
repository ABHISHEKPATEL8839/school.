import React from 'react'
import { NavLink } from 'react-router-dom'
const Myorofile = () => {

    let [user, setUser] = useState({});
      useEffect(()=>{
      axios
      .get(`http://localhost:3000/api/v1/profile`,{headers : {Authorization : localStorage.getItem("sseccanimda")}})
      .then(response=>{
        console.log(response.data);
        setUser(response.data.result);
      })
    },[])
  return (
<>
<section class="section coming-soon" data-section="section3">
    <div class="container">
      <div class="row">
        <div class="col-md-8 offset-2">
          <div class="right-content">
            <div class="top-content">
            </div>
            <form id="contact" action="" method="get">
              <div class="row">
                <div class="col-md-8">
               
        <h4 className='text-light'>MY PROFILE</h4>
                  <fieldset>
                    <input name="name" type="text" class="form-control" id="name" placeholder=" Enter Your Name" required=""/>
                  </fieldset>
                </div>
                <div class="col-md-12">
                  <fieldset>
                    <input name="email" type="text" class="form-control" id="email" placeholder="Enter Your Email" required=""/>
                  </fieldset>
                </div>
                <div class="col-md-12">
                  <fieldset>
                    <input name="Roll_No" type="text" class="form-control" placeholder="Enter Roll No" required=""/>
                  </fieldset>
                </div>
                 <div class="col-md-12">
                  <fieldset>
                    <input name="address" type="text" class="form-control" placeholder="Enter address" required=""/>
                  </fieldset>
                </div>
                <div class="col-md-12">
                  <fieldset>
                    <input name="phone-number" type="text" class="form-control"  placeholder="Your Phone Number" required=""/>
                  </fieldset>
                </div>
               <div className="row">

                <div class></div>
               </div>
                <button type='submit' className='btn btn-info'>profile</button>

              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  </section>
  </>
  )
}

export default Myorofile