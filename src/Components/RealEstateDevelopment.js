import React from 'react';
import '../Style/BusinessCommon.css'; // Updated to common CSS file
import realEstate from '../assets/Image/realEstate.webp';
import warehousing from '../assets/Image/warehousing.jpg';
import importExport from '../assets/Image/importExport.jpg';
import { Link } from 'react-router-dom';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const galleryImages = [realEstate, warehousing, importExport];

const RealEstateDevelopment = () => {
  return (
    <>
    
      <div className="business-container">
        <div className="breadcrumb">
         <Link to="/" className="breadcrumb-link">Home</Link>&nbsp;&gt;&nbsp;
         <Link to="/our-businesses" className="breadcrumb-link">Our Businesses</Link>&nbsp;&gt;&nbsp;
          <span className="breadcrumb-current">Real Estate &amp; Development</span>
        </div>

        <div className="business-content">
          <div className="text-section">
            <h1>Real Estate & Development</h1>
            <h2 className="highlight">
              Building the Future with Innovation, Sustainability, and Smart Infrastructure
            </h2>

            <hr className="divider" />

            <p>
              Our Real Estate & Development division focuses on creating modern spaces that foster community, drive
              economic growth, and enhance urban living. We specialize in residential, commercial, and industrial
              developments that blend architectural excellence with functional design.
            </p>

            <h3 className="highlight">Comprehensive Capabilities Across Real Estate Lifecycle</h3>

            <p>
              We offer full-spectrum services tailored for both investors and occupants:
            </p>

            <ul className="services">
              <li>
                <strong>1. Land Acquisition & Planning:</strong> Strategic land sourcing with a focus on zoning, feasibility, and potential.
              </li>
              <li>
                <strong>2. Project Design & Development:</strong> Collaborations with top architects and engineers to craft innovative structures.
              </li>
              <li>
                <strong>3. Construction & Project Management:</strong> Timely delivery with cost-effective, sustainable methods and materials.
              </li>
              <li>
                <strong>4. Leasing & Sales:</strong> Marketing and transaction support for residential, retail, and commercial spaces.
              </li>
              <li>
                <strong>5. Facility & Property Management:</strong> Ongoing operational support for tenant satisfaction and asset value.
              </li>
            </ul>

            <p>
              Our developments reflect a commitment to quality, aesthetics, and functionality — enabling vibrant
              communities and high-return assets.
            </p>

            <p className="quote">
              “Every structure we create is a promise of excellence — from concept to completion and beyond.”
            </p>
          </div>

          <div className="image-section">
            <img src={realEstate} alt="Modern real estate development" />
          </div>
        </div>

        {/* Swiper Gallery */}
        <section className="carousel-section bg-gray-100 py-10 px-4 md:px-20">
          <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-8">Project Showcase</h2>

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
            aria-label="Real Estate Project Gallery"
          >
            {galleryImages.map((img, index) => (
              <SwiperSlide key={index}>
                <div className="image-card bg-white border border-gray-300 rounded-lg shadow-md overflow-hidden">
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

export default RealEstateDevelopment;
