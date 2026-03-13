import React from 'react';
import '../Style/BusinessCommon.css'; // Updated to common CSS file
import agroFarming from '../assets/Image/agroFarming.webp';

import warehousing from '../assets/Image/warehousing.jpg';
import realEstate from '../assets/Image/realEstate.webp';
import importExport from '../assets/Image/importExport.jpg';

import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';


// Array of different agro farming images
const agroImages = [warehousing, realEstate, importExport];

const AgroFarming = () => {
  return (
    <>
    

      <main className="business-container">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="breadcrumb">
         <Link to="/" className="breadcrumb-link">Home</Link>&nbsp;&gt;&nbsp;
                   <Link to="/our-businesses" className="breadcrumb-link">Our Businesses</Link>&nbsp;&gt;&nbsp;
          <span className="breadcrumb-current">Agro Farming</span>
        </nav>

        {/* Main Content Section */}
        <section className="business-content">
          <div className="text-section">
            <h1>Agro Farming</h1>
            <h2 className="highlight">
              Cultivating the Future of Agriculture Through Innovation, Sustainability, and Growth
            </h2>

            <hr className="divider" />

            <p>
              Our Agro Farming initiatives aim to redefine modern agriculture with sustainable practices and advanced
              technologies. We focus on increasing crop yields, preserving soil health, and empowering rural economies
              through organized, large-scale farming.
            </p>

            <h3 className="highlight">Integrated Agricultural Development</h3>

            <p>
              Our approach combines traditional wisdom with modern science to create a productive and eco-friendly
              farming ecosystem:
            </p>

            <ul className="services">
              <li><strong>Land Development & Cultivation:</strong> Preparing and managing agricultural lands for high-value and staple crops.</li>
              <li><strong>Crop Management & R&D:</strong> Scientific crop planning, rotation strategies, and agri-research-backed seed selection.</li>
              <li><strong>Precision Farming:</strong> Use of GPS, sensors, and data analytics for monitoring soil, irrigation, and crop health.</li>
              <li><strong>Irrigation & Water Management:</strong> Sustainable water usage with drip irrigation and rainwater harvesting systems.</li>
              <li><strong>Community Engagement:</strong> Supporting local farmers through training, partnerships, and employment.</li>
            </ul>

            <p>
              Our agro farming projects contribute to food security, employment generation, and climate resilience — making agriculture smarter and more inclusive.
            </p>

            <blockquote className="quote" aria-label="Agro Farming Quote">
              “Agro Farming is not just about growing crops — it's about growing communities, preserving nature, and securing tomorrow’s harvest.”
            </blockquote>
          </div>

          <div className="image-section">
            <img loading="lazy" src={agroFarming} alt="Modern Agro Farming" />
          </div>
        </section>

        {/* Gallery Carousel */}
        <section className="carousel-section bg-blue-100 py-10 px-4 md:px-20">
          <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-8">Agro Farming Gallery</h2>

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
          aria-label="Agro Farming Image Gallery"
        >
          {agroImages.map((img, index) => (
            <SwiperSlide key={index}>
              <div className="image-card bg-white border border-blue-300 rounded-lg shadow-md overflow-hidden">
                <img
                  loading="lazy"
                  src={img}
                  alt={`Agro farming activity ${index + 1}`}
                  className="w-full h-60 object-cover"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
        </section>
      </main>


    </>
  );
};

export default AgroFarming;
 