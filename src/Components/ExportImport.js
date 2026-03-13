import React from 'react';
import '../Style/BusinessCommon.css'; // Updated to common CSS file
import importExportMain from '../assets/Image/importExport.jpg';
import warehousing from '../assets/Image/warehousing.jpg';
import realEstate from '../assets/Image/realEstate.webp';
import agroFarming from '../assets/Image/agroFarming.webp';
import { Link } from 'react-router-dom';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const importExportGallery = [warehousing, realEstate, agroFarming];

const ImportExport = () => {
  return (
    <>

      <div className="business-container">
        {/* Breadcrumb */}
        <div className="breadcrumb">
          <Link to="/" className="breadcrumb-link">Home</Link>&nbsp;&gt;&nbsp;
          <Link to="/our-businesses" className="breadcrumb-link">Our Businesses</Link>&nbsp;&gt;&nbsp;
          <span className="breadcrumb-current">Import & Export</span>
        </div>

        {/* Main Content Section */}
        <div className="business-content">
          <div className="text-section">
            <h1>Import & Export</h1>
            <h2>
              Bridging Global Markets with Seamless Trade and Logistics Solutions
            </h2>

            <p>
              Our Import & Export division connects global markets through comprehensive trade solutions, ensuring quality and reliability in every transaction. 
              We manage the complete trade lifecycle from procurement to distribution with a focus on compliance, logistics, and timely delivery.
            </p>

            <h3>Our Expertise:</h3>
            <ul className="services">
              <li>
                <strong>1. Product Sourcing:</strong> Identifying reliable suppliers to meet global demand.
              </li>
              <li>
                <strong>2. Logistics Management:</strong> Efficient sea, air, and land transport services.
              </li>
              <li>
                <strong>3. Compliance & Documentation:</strong> Adhering to international trade regulations and documentation standards.
              </li>
              <li>
                <strong>4. Warehousing & Distribution:</strong> Strategically located facilities for secure storage and timely dispatch.
              </li>
              <li>
                <strong>5. Market Entry Strategies:</strong> Providing guidance to expand into new global markets.
              </li>
            </ul>

            <p>
              Our dedicated trade experts work closely with clients to streamline the import-export process, reducing costs and maximizing efficiency.
            </p>

            <div className="quote">
              “Empowering businesses to connect with global markets through reliable trade solutions.”
            </div>
          </div>

          {/* Image Section */}
          <div className="image-section">
            <img src={importExportMain} alt="Global Import and Export" />
          </div>
        </div>

        {/* Swiper Gallery Section */}
        <section className="carousel-section bg-blue-100 py-10 px-4 md:px-20">
          <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-8 text-center">
            Import & Export Gallery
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
            aria-label="Import & Export Image Gallery"
          >
            {importExportGallery.map((img, index) => (
              <SwiperSlide key={index}>
                <div className="image-card bg-white border border-blue-300 rounded-lg shadow-md overflow-hidden">
                  <img
                    loading="lazy"
                    src={img}
                    alt={`Import & Export facility ${index + 1}`}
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

export default ImportExport;
