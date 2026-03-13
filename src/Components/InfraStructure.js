import React from 'react';
import '../Style/BusinessCommon.css'; 
import InfraImage from '../assets/Image/InfraImage.webp'; 
import warehousing from '../assets/Image/warehousing.jpg';
import importExport from '../assets/Image/importExport.jpg';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import { Link } from 'react-router-dom';

const infraGallery = [InfraImage, warehousing, importExport];

const InfrastructurePage = () => {
  return (
    <>
      <div className="business-container">
        <div className="breadcrumb">
          <Link to="/" className="breadcrumb-link">Home</Link>&nbsp;&gt;&nbsp;
          <Link to="/our-businesses" className="breadcrumb-link">Our Businesses</Link>&nbsp;&gt;&nbsp;
          <span className="breadcrumb-current">Trade &amp; Services</span>
        </div>

        <div className="business-content">
          <div className="text-section">
            <h1>Infrastructure Development</h1>
            <h2 className="highlight">Foundations That Fuel Growth</h2>

            <hr className="divider" />

            <p>
              At Surana Group, our Infrastructure vertical focuses on building reliable, scalable, and sustainable 
              physical assets that serve the agriculture, logistics, and trade sectors in and around Bhusawal.
              With decades of business insight, we design and develop infrastructure that strengthens supply chains 
              and enhances operational excellence.
            </p>

            <h3 className="highlight">Core Infrastructure Initiatives</h3>
            <p>
              We take a holistic approach to infrastructure — combining construction with long-term planning, 
              smart technology, and community benefit.
            </p>

            <ul className="services">
              <li><strong>1. Agri-Warehousing Units:</strong> Modern warehouses and cold storage units for food grains, pulses, and perishable produce.</li>
              <li><strong>2. Logistics & Transport Yards:</strong> Multi-utility hubs to streamline loading, parking, and freight movement.</li>
              <li><strong>3. Industrial Land Development:</strong> Support for small-scale industries, custom-built sheds, and utility provisioning.</li>
              <li><strong>4. Water & Waste Infrastructure:</strong> Rainwater harvesting, drainage systems, and treatment facilities for sustainable site operations.</li>
              <li><strong>5. Smart Control Systems:</strong> Integration of IoT and remote monitoring for better facility management and energy use.</li>
            </ul>

            <p>
              Our projects are aligned with regional development goals, with a focus on quality construction, 
              timely execution, and environmental responsibility.
            </p>

            <p className="quote">
              “We don't just build structures — we build lasting value for communities, farmers, and future industries.”
            </p>
          </div>

          <div className="image-section">
            <img src={InfraImage} alt="Infrastructure development site" />
          </div>
        </div>

        {/* Swiper Gallery Section */}
        <section className="carousel-section bg-blue-100 py-10 px-4 md:px-20">
          <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-8 text-center">
            Infrastructure Projects Gallery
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
            aria-label="Infrastructure Project Image Gallery"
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

export default InfrastructurePage;
