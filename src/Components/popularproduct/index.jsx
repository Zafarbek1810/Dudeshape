import React from 'react'
import './style.css'
import { Link } from 'react-router-dom'

const PopularProduct = () => {
    return (
        <div className='popularproduct container'>
            <div className="top">
                <div className="left">
                    <h2>Our Popular Products</h2>
                    <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                        <br />Lorem Ipsum has been the industry's standard dummy</p>
                </div>
                <div className="right">
                    <Link to='/'>Discover Our Products →</Link>
                </div>
            </div>
            <div className="bottom">
                <div className="item">
                    <img src="./images/product1.png" alt="" />
                    <div className="info">
                        <h3>Cosmetic Products</h3>
                        <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                            Lorem <br /> Ipsum has been the industry's standard dummy</p>
                        <div className="links">
                            <div className="chap">
                                <Link to='/'>Buy Now</Link>
                                <Link to='/'>Add To Card</Link>
                            </div>
                            <h4 className='price'>$120</h4>
                        </div>
                    </div>
                </div>
                <div className="item">
                    <img src="./images/product2.png" alt="" />
                    <div className="info">
                        <h3>Cosmetic Products</h3>
                        <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                            Lorem <br /> Ipsum has been the industry's standard dummy</p>
                        <div className="links">
                            <div className="chap">
                                <Link to='/'>Buy Now</Link>
                                <Link to='/'>Add To Card</Link>
                            </div>
                            <h4 className='price'>$120</h4>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default PopularProduct