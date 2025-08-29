import React from 'react'
import './Nav.css'
import Logo from '../../assets/images/logo.jpg'
import { Link } from 'react-router-dom'

const Nav = () => {
  return (
    <div className='navbar'>

   <div className="nav-logo">
  <img src={Logo} alt="" />
   </div>
  
<ul className="nav-menu">
    <li><Link to='/Login'>Login</Link></li>
    <li><Link to='/Help'>Help</Link></li>
    
</ul>

  



    </div>
  )
}

export default Nav