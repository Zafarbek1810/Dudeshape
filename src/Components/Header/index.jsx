import React from 'react'
import './style.css'
import { Link } from 'react-router-dom'
const Header = () => {
  return (
    <div className='header'>
      <div className="wrap container">
        <h3>Dudeshape</h3>
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/">Products</Link></li>
          <li><Link to="/">About Us</Link></li>
          <li><Link to="/">Contact Us</Link></li>
        </ul>
        <div className="right">
          <Link to={'/'}>
            <img src="./images/Profile.svg" alt="" />
          </Link>
          <Link to={'/'}>
            <img src="./images/Buy.svg" alt="" />
          </Link>
          <Link to={'/'}>
            <img src="./images/Frame.svg" alt="" />
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Header