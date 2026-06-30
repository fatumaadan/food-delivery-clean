import React from 'react'
import './Navbar.css'
import {assets} from "../../assets/assets"

const Navbar = () => {

  const logout = () => {
  localStorage.removeItem("adminToken");
  window.location.reload();
}
  return (
    <div className='navbar'>
        <img  className='logo'   src={assets.logo} alt="" />


     <div className="navbar-right">
        <img className='profile'  src={assets.profile_image} alt="" />
      
        <button  className='logout-btn' onClick={logout}>LogOut</button>
        </div>
    </div>
  )
}

export default Navbar
