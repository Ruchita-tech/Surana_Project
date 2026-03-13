import React from 'react';
import '../Style/BusinessCommon.css'; // Updated to common CSS file
import InfraImage from '../assets/Image/InfraImage.webp';
import { Link } from 'react-router-dom';

import warehousing from '../assets/Image/warehousing.jpg';
import realEstate from '../assets/Image/realEstate.webp';
import importExport from '../assets/Image/importExport.jpg';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const infraGallery = [warehousing, realEstate, importExport];

const InfrastructureConstruction = () => {
  return (
    <>
    
      <div className="business-container">
        <div className="breadcrumb">
         <Link to="/" className="breadcrumb-link">Home</Link>&nbsp;&gt;&nbsp;
         <Link to="/our-businesses" className="breadcrumb-link">Our Businesses</Link>&nbsp;&gt;&nbsp;
         <span className="breadcrumb-current">Infrastructure &amp; Construction</span>
        </div>

        <div className="business-content">
          <div className="text-section">
            <h1>Infrastructure & Construction</h1>
            <h2 className="highlight">
              Building Foundations for Sustainable Growth and Industrial Progress
            </h2>

            <hr className="divider" />

            <p>
              Our Infrastructure & Construction division plays a key role in supporting agriculture and logistics through 
              the development of modern facilities and transportation networks. We specialize in designing and constructing 
              robust, scalable infrastructure for rural and urban settings.
            </p>

            <h3 className="highlight">Our Core Capabilities</h3>
            <ul className="services">
              <li>
                <strong>1. Storage Infrastructure:</strong> Construction of grain silos, cold storages, and warehouses with integrated automation.
              </li>
              <li>
                <strong>2. Transport Infrastructure:</strong> Development of internal roads, loading docks, and rail siding connections.
              </li>
              <li>
                <strong>3. Civil & Industrial Construction:</strong> Execution of durable and weather-resistant industrial facilities.
              </li>
              <li>
                <strong>4. Turnkey Projects:</strong> From design to execution — we deliver end-to-end infrastructure development solutions.
              </li>
              <li>
                <strong>5. Sustainable Practices:</strong> Use of eco-friendly materials, rainwater harvesting, and green building norms.
              </li>
            </ul>

            <p>
              Our mission is to create reliable and future-ready infrastructure that boosts productivity and ensures long-term resilience.
            </p>

            <p className="quote">
              “Through smart engineering and sustainable construction, we lay the groundwork for efficient agri-logistics and rural empowerment.”
            </p>
          </div>

          <div className="image-section">
            <img src={InfraImage} alt="Infrastructure and Construction" />
          </div>
        </div>

        {/* Gallery Carousel Section */}
        <section className="carousel-section bg-blue-100 py-10 px-4 md:px-20">
          <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-8 text-center">
            Infrastructure Gallery
          </h2>

          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={20}
            slidesPerView={1}
            loop={true}
            grabCursor={true}
            navigation
            pagination={{ clickable: true }}
            autoplay={{
              delay: 2500,
              disableOnInteraction: false,
            }}
            breakpoints={{
              640: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            aria-label="Infrastructure Image Gallery"
          >
            {infraGallery.map((img, index) => (
              <SwiperSlide key={index}>
                <div className="image-card bg-white border border-blue-300 rounded-lg shadow-md overflow-hidden">
                  <img
                    loading="lazy"
                    src={img}
                    alt={`Infrastructure project ${index + 1}`}
                    className="w-full h-60 object-cover"
                  />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </section>
      </div>
    </>
  );
};

export default InfrastructureConstruction;
