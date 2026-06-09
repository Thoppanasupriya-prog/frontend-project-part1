import React from 'react'
import { Link } from 'react-router-dom'
import "../styles/navbar.css"
import logo from "../assets/logo.png"
const Navbar = () => {
  return (
    <nav>
        <div className="nav-logo">
        <img src={logo} alt="logo" />
        </div>
        <div className="nav-list">
          <Link to="/">Home</Link>
          <Link to="/beauty">Beauty</Link>
          <Link to="/genz">Genz</Link>
          <Link to="/kids">Kids</Link>
          <Link to="/mens">Mens</Link>
          <Link to="/women">Women</Link>
        </div>
        <div className="nav-search"></div>
        <div className="nav-btn">
          <Link to="/Log"><button>Login</button></Link>
          <Link to="/Reg"><button>Register</button></Link>
          <Link to="/Cart"><button>Cart</button></Link>
        </div>
    </nav>
  )
}

export default Navbar

   