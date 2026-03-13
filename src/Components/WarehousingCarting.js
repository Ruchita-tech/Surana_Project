import React from 'react';
import '../Style/BusinessCommon.css'; // Updated to common CSS file

import warehousing from '../assets/Image/warehousing.jpg';
import realEstate from '../assets/Image/realEstate.webp';
import importExport from '../assets/Image/importExport.jpg';
import { Link } from 'react-router-dom';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const warehousingGallery = [warehousing, realEstate, importExport];

const WarehousingCarting = () => {
  return (
    <>
      
      <div className="business-container">
        <div className="breadcrumb">
          <Link to="/" className="breadcrumb-link">Home</Link>&nbsp;&gt;&nbsp;
          <Link to="/our-businesses" className="breadcrumb-link">Our Businesses</Link>&nbsp;&gt;&nbsp;
          <span className="breadcrumb-current">Warehousing &amp; Carting Facilities</span>
        </div>
        

        <div className="business-content">
          <div className="text-section">
            <h1>Warehousing & Carting Facilities</h1>
            <h2>
              Streamlined Storage and Carting Solutions for Efficient Agricultural Supply Chains
            </h2>

            <p>
              Our warehousing and carting services are designed to optimize the post-harvest and
              distribution process for a wide range of agricultural commodities. With a focus on
              quality, safety, and speed, we ensure secure storage and timely movement of goods to
              various market destinations.
            </p>

            <h3>Reliable Storage & Handling</h3>
            <ul className="services">
              <li>
                <strong>1. Modern Warehousing:</strong> Equipped with climate controls, pest management,
                and digital inventory systems to safeguard grain quality.
              </li>
              <li>
                <strong>2. Carting Facilities:</strong> Efficient loading/unloading infrastructure with
                seamless coordination for timely dispatches.
              </li>
              <li>
                <strong>3. Strategic Locations:</strong> Warehouses located near ports, railheads, and
                major markets for cost-effective logistics.
              </li>
              <li>
                <strong>4. Bulk & Packaged Goods:</strong> Support for both bulk storage and packaged
                inventory, including palletized and bagged commodities.
              </li>
              <li>
                <strong>5. Real-Time Monitoring:</strong> Use of IoT and tracking tools for end-to-end
                visibility in storage and transport.
              </li>
            </ul>

            <p>
              Our integrated warehousing and carting services support clients in achieving operational
              efficiency and maintaining product integrity throughout the supply chain.
            </p>

            <div className="quote">
              “By integrating storage and movement, we ensure that your agricultural produce reaches the
              market in optimal condition — on time, every time.”
            </div>
          </div>

          <div className="image-section">
            <img src={warehousing} alt="Warehousing and carting grains" />
          </div>
        </div>

        {/* Swiper Gallery Section */}
        <section className="carousel-section bg-blue-100 py-10 px-4 md:px-20">
          <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-8 text-center">
            Warehousing & Carting Gallery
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
            aria-label="Warehousing and Carting Image Gallery"
          >
            {warehousingGallery.map((img, index) => (
              <SwiperSlide key={index}>
                <div className="image-card bg-white border border-blue-300 rounded-lg shadow-md overflow-hidden">
                  <img
                    loading="lazy"
                    src={img}
                    alt={`Warehousing facility ${index + 1}`}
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

export default WarehousingCarting;
