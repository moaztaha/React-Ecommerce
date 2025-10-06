// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";

import {Autoplay, Pagination } from "swiper/modules";
import { Link } from "react-router-dom";

function HeroSlider() {
  return (
    <>
      <div className="hero" style={{top:"100%"}}>
        <div className="container" >
          <Swiper 
            loop={true}
            autoplay={{
              delay: 2500,
              disableOnInteraction: false,
            }}
            pagination={true}
            modules={[Autoplay,Pagination]}
            className="mySwiper">
            <SwiperSlide>
              <div className="content">
                <h3> Introducing the new </h3>
                <h4>
                  Microsoft Xbox <br /> 360 Controller
                </h4>
                <p>Windows Xp/10/7/8 Ps3, Tv Box</p>
                <Link to="/"> Shop Now </Link>
              </div>
              <img src="/src/img/banner_Hero1.jpg" alt="" />
            </SwiperSlide>

            <SwiperSlide>
              <div className="content">
                <h3> Introducing the new </h3>
                <h4>
                  Microsoft Xbox <br /> 360 Controller
                </h4>
                <p>Windows Xp/10/7/8 Ps3, Tv Box</p>
                <Link to="/"> Shop Now </Link>
              </div>
              <img src="/src/img/banner_Hero2.jpg" alt="" />
            </SwiperSlide>

            <SwiperSlide>
              <div className="content">
                <h3> Introducing the new </h3>
                <h4>
                  Microsoft Xbox <br /> 360 Controller
                </h4>
                <p>Windows Xp/10/7/8 Ps3, Tv Box</p>
                <Link to="/"> Shop Now </Link>
              </div>
              <img src="/src/img/banner_Hero3.jpg" alt="" />
            </SwiperSlide>
          </Swiper>
        </div>
      </div>
    </>
  );
}

export default HeroSlider;
