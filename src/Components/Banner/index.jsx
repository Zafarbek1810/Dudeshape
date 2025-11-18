import React from 'react'
import './style.css'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation, Autoplay } from 'swiper/modules';
import { Link } from 'react-router-dom';

const Banner = () => {
  return (
    <Swiper navigation={true}
      autoplay={{
        delay: 2500,
        disableOnInteraction: false,
      }}
      modules={[Navigation, Autoplay]} loop={true} className="mySwiper">
      <SwiperSlide>
        <div className="banner">
          <div className="wrap">
            <div className="left">
              <h1>Get Your Best Cosmetic Products Here</h1>
              <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy</p>
              <form action="">
                <input type="text" placeholder='Search...' />
                <div className="icon">
                  <img src="./images/Search.svg" alt="" />
                </div>
              </form>
              <Link to='/'>Shop Now</Link>
            </div>
            <div className="right">
              <img src="./images/banner.png" alt="" />
            </div>
          </div>
        </div>
      </SwiperSlide>
      <SwiperSlide>
        <div className="banner">
          <div className="wrap">
            <div className="left">
              <h1>Get Your Best Cosmetic Products Here</h1>
              <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy</p>
              <form action="">
                <input type="text" placeholder='Search...' />
                <div className="icon">
                  <img src="./images/Search.svg" alt="" />
                </div>
              </form>
              <Link to='/'>Shop Now</Link>
            </div>
            <div className="right">
              <img src="./images/banner.png" alt="" />
            </div>
          </div>
        </div>
      </SwiperSlide>
      <SwiperSlide>
        <div className="banner">
          <div className="wrap">
            <div className="left">
              <h1>Get Your Best Cosmetic Products Here</h1>
              <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy</p>
              <form action="">
                <input type="text" placeholder='Search...' />
                <div className="icon">
                  <img src="./images/Search.svg" alt="" />
                </div>
              </form>
              <Link to='/'>Shop Now</Link>
            </div>
            <div className="right">
              <img src="./images/banner.png" alt="" />
            </div>
          </div>
        </div>
      </SwiperSlide>

    </Swiper>
  )
}

export default Banner