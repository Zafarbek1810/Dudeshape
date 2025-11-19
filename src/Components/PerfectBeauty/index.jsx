import React from 'react'
import './style.css'
import { Link } from 'react-router-dom'

const PerfectBeauty = () => {
  return (
    <div className='PerfectBeauty container'>
        <div className="left">
            <h2>The Perfect Beauty Of You</h2>
            <p>Lorem Ipsum is simply dummy text of the printing and typesetting <br /> industry. Lorem Ipsum has been the industry's standard dummy text <br /> ever since the 1500s, when an unknown printer took a galley of type <br /> and scrambled it to make a type specimen book.</p>
            <p className='2'>It has survived not only five centuries, but also the leap into electronic <br /> typesetting, remaining essentially unchanged. Lorem Ipsum is simply <br /> dummy text of the printing and typesetting industry.</p>
            <Link to='/'>Shop Now</Link>
        </div>
        <div className="right">
            <img src="./images/product3.png" alt="" />
        </div>
    </div>
  )
}

export default PerfectBeauty