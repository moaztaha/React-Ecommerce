import Product from "./Product";
import "./slideProducts.css";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/navigation";

import { Autoplay, Navigation } from "swiper/modules";
import PageTransition from "../../components/PageTransition";

function SlideProducts({title,data}) {
    
  return (
    <PageTransition>
      <div className="slide-products slide">
        <div className="container">
          <div className="top-slide">
            <h3>{title}</h3>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestias,
              voluptates?
            </p>
          </div>

          <Swiper
            slidesPerView={5}
            loop={true}
            autoplay={{
              delay: 2500,
              disableOnInteraction: false,
            }}
            navigation={true}
            modules={[Autoplay, Navigation]}
            className="mySwiper">
              {data.map((item)=>{
                  return  <SwiperSlide> <Product item={item}  /></SwiperSlide>
              })}
          </Swiper>
        </div>
      </div>
    </PageTransition>
  );
}

export default SlideProducts;
