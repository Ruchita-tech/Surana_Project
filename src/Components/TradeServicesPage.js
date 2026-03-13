import React from 'react';
import '../Style/BusinessCommon.css';
import Foodgrains from '../assets/Image/Foodgrains.jpg';
import { Link } from 'react-router-dom';

import warehousing from '../assets/Image/warehousing.jpg';
import realEstate from '../assets/Image/realEstate.webp';
import importExport from '../assets/Image/importExport.jpg';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const galleryImages = [warehousing, realEstate, importExport];

const TradeFoodGrains = () => {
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
            <h1>Trade & Services – Food Grains (Bhusawal)</h1>
            <h2 className="highlight">
              Empowering Agriculture Through Reliable, Efficient, and Sustainable Grain Trade Solutions
            </h2>

            <hr className="divider" />

            <p>
              Nestled in the agriculturally rich heart of Bhusawal, we proudly stand as a leading force in food grain trade and services, committed to serving the nation's agri-supply chain with integrity and excellence.
            </p>

            <p>
              With decades of local insight and national reach, we facilitate the procurement and distribution of high-quality grains — including <strong>wheat, rice, maize, barley,</strong> and <strong>pulses</strong> — to meet the growing needs of food, feed, and industrial sectors.
            </p>

            <h3 className="highlight">🌾 Why Bhusawal?</h3>
            <p>
              Bhusawal’s strategic location, robust railway connectivity, and close proximity to fertile farmland make it a natural hub for grain trade. Leveraging this advantage, we’ve built an efficient, transparent, and responsive supply system that benefits farmers, distributors, and end consumers alike.
            </p>

            <h3 className="highlight">🔄 End-to-End Grain Trade Services</h3>
            <p>Our grain trading operations are backed by a full suite of professional services that ensure quality, compliance, and timely delivery at every stage of the supply chain:</p>

            <ul className="services">
              <li><strong>Procurement & Sourcing:</strong> We work directly with farmers, mandis, and trusted producers to ensure fair pricing and consistent supply with full traceability.</li>
              <li><strong>Quality Inspection & Testing:</strong> Every grain batch is subjected to rigorous quality checks through certified labs to meet domestic and international food safety standards.</li>
              <li><strong>Custom Packaging:</strong> Whether for wholesale, retail, or export, we provide tailored packaging solutions — including bulk bags and private labeling options.</li>
              <li><strong>Logistics & Distribution:</strong> With advanced warehousing in Bhusawal and a streamlined logistics network, we ensure smooth movement of goods locally and globally.</li>
              <li><strong>Export Documentation & Compliance:</strong> Our export team handles every regulatory and customs requirement, so you can trade across borders with confidence.</li>
            </ul>

            <h3 className="highlight">🤝 A Legacy of Trust, Built on Grain by Grain</h3>
            <p>
              Our journey in Bhusawal isn't just about commerce — it’s about nurturing community partnerships, ensuring food security, and sustaining the ecosystem that supports Indian agriculture.
            </p>

            <p className="quote">
              “At Surana Trade, we don’t just trade grains — we connect harvests to homes, and farmers to futures.”
            </p>
          </div>

          <div className="image-section">
            <img src={Foodgrains} alt="Assorted food grains on display" />
          </div>
        </div>

        {/* Swiper Gallery */}
        <section className="carousel-section bg-blue-100 py-10 px-4 md:px-20">
          <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-8 text-center">
            📸 Food Grains Trade Gallery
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
            aria-label="Food Grains Trade Image Gallery"
          >
            {galleryImages.map((img, index) => (
              <SwiperSlide key={index}>
                <div className="image-card bg-white border border-blue-300 rounded-lg shadow-md overflow-hidden">
                  <img
                    loading="lazy"
                    src={img}
                    alt={`Grain trade facility ${index + 1}`}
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

export default TradeFoodGrains;
