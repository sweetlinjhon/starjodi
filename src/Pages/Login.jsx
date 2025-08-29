import React from 'react'
import './Login.css'

 
 const Login = () => {
   return (
     <>
   <div className='containar'> 
     <h2>Welcome Starjodi.com!Login Here </h2>
     <div className='text-box'>
    <h3>MobileNumber./Email ID</h3>
     <input type="text" />
     <h3>Password</h3>
     <input type="text" />
     </div>
     <div>
     <input type="checkbox" />Stay Logged in<span>Ferget Password</span></div>
     <div className="button">
  <button>Login</button>
     <span>or</span>
  <button>Login with OTP</button></div>
         <div className='signup'>
<h5>New Member? <span>Signup Free</span></h5>
</div>
</div>

     
     
     
     
     
     
     
     
     
     
     
     
     
     
     </>
   )
 }
 
 export default Login