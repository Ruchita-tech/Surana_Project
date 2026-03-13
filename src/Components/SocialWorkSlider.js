import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import { Link } from 'react-router-dom';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import '../Style/SocialWorkSlider.css';



import work1 from '../assets/social/work1.jpg';
import work2 from '../assets/social/work2.jpg';
import work3 from '../assets/social/work3.jpg';


const sliderData = [
  { title: "Manuskichi Bhint", slug: "manuskichi-bhint", image: work3 },
  { title: "Cycle Distribution", slug: "cycle-distribution", image: work2 },
  { title: "Job Fair for Youth", slug: "rojgar-melava", image: work3 },
  { title: "Veer Savarkar Chowk", slug: "veer-savarkar-chowk", image: work1 },
  { title: "Agro Farming Development", slug: "agro-farming", image: work2 },
  { title: "Panpoi (Water Stand)", slug: "panpoi", image: work3 },
  { title: "Shivaji Memorial", slug: "shivaji-smarak", image: work2 },
  { title: "KVK Initiatives", slug: "kvk-social-work", image: work2 },
  { title: "Tarun Bharat Programs", slug: "tarun-bharat", image: work1 },
];

const SocialWorkSlider = () => {
  return (
    <div className="social-slider-container">
      <Swiper
        spaceBetween={30}
        centeredSlides={true}
        autoplay={{
          delay: 3500,
          disableOnInteraction: false,
        }}
        pagination={{ clickable: true }}
        navigation={true}
        modules={[Autoplay, Pagination, Navigation]}
        className="socialSwiper"
      >
        {sliderData.map((item, index) => (
          <SwiperSlide key={index}>
            <Link to={`/social/${item.slug}`} className="slide-link">
              <img src={item.image} alt={item.title} className="slider-img" />
              <div className="slide-caption">
                <h2>{item.title}</h2>
                <p>Explore this initiative →</p>
              </div>
            </Link>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default SocialWorkSlider;
