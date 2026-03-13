import React from 'react';
import '../Style/BusinessCommon.css';

import warehousing from '../assets/Image/warehousing.jpg';
import realEstate from '../assets/Image/realEstate.webp';
import importExport from '../assets/Image/importExport.jpg';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Link } from 'react-router-dom';

const warehousingGallery = [warehousing, realEstate, importExport];

const Warehousing = () => {
  return (
    <>
      <div className="business-container">
        <div className="breadcrumb">
          <Link to="/" className="breadcrumb-link">Home</Link>&nbsp;&gt;&nbsp;
          <Link to="/our-businesses" className="breadcrumb-link">Our Businesses</Link>&nbsp;&gt;&nbsp;
          <span className="breadcrumb-current">Warehousing Solutions</span>
        </div>

        <div className="business-content">
          <div className="text-section">
            <h1>🌾 Warehousing Solutions – Safe Hands for Your Harvest</h1>
            <h2 className="highlight">Your Harvest, Our Responsibility</h2>
            <hr className="divider" />

            <p>
              In the heart of Bhusawal’s agricultural belt, where the soil feeds millions, we’ve built more than just warehouses — we've built trust. 
              For farmers, traders, and agri-businesses who need more than just space, we offer a promise:
            </p>

            <p className="quote">
              “Your grains are not just commodities to us. They’re months of your hard work, and we treat them that way.”
            </p>

            <p>
              At Surana Trade, our warehousing services are designed to protect your produce, preserve its quality, and ensure it reaches markets 
              in the best possible condition — whether that's in India or across the globe.
            </p>

            <h3 className="highlight">🛠 What Makes Our Warehousing Special?</h3>
            <p>We’re not just storing — we’re safeguarding futures. Here's how we do it better:</p>

            <ul className="services">
              <li><strong>🧊 1. Climate-Controlled Storage:</strong> From scorching Bhusawal summers to unexpected humidity — our warehouses maintain the perfect environment for your grains, pulses, or packaged food items.</li>
              <li><strong>📦 2. Bulk or Bagged? We Handle Both:</strong> Have 100 tonnes of wheat? Or neatly bagged dal meant for export? We’re equipped for all scales and types of agricultural goods.</li>
              <li><strong>📊 3. Real-Time Inventory, Real Peace of Mind:</strong> Track your stock from anywhere. With our digital inventory management system, you'll always know how much, where, and when.</li>
              <li><strong>🐜 4. Pest-Free Promise:</strong> Regular inspection, preventive fumigation, and scientific hygiene practices ensure your goods stay clean and safe.</li>
              <li><strong>📍 5. Near the Markets, Closer to Railways:</strong> Our location near Bhusawal’s key transport links makes it faster and cheaper for you to move your goods — locally or globally.</li>
            </ul>

            <h3 className="highlight">🤝 Who Do We Serve?</h3>
            <ul className="services">
              <li>Local farmers who need a safe place post-harvest</li>
              <li>Traders looking for temporary storage between deals</li>
              <li>Exporters who require international-standard handling</li>
              <li>Food businesses needing year-round warehousing solutions</li>
            </ul>

            <p>We serve everyone — with the same respect, care, and accountability.</p>

            <h3 className="highlight">💬 A Word from Our Team</h3>
            <p className="quote">
              “Our warehouse isn’t just concrete and steel — it’s a second home for your produce. When you store with us, you’re putting your harvest in experienced, caring hands.”
            </p>
          </div>

          <div className="image-section">
            <img src={warehousing} alt="Warehousing facility" />
          </div>
        </div>

        {/* Swiper Gallery Section */}
        <section className="carousel-section bg-blue-100 py-10 px-4 md:px-20">
          <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-8 text-center">
            📸 Explore Our Warehousing in Action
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
            aria-label="Warehousing Image Gallery"
          >
            {warehousingGallery.map((img, index) => (
              <SwiperSlide key={index}>
                <div className="image-card bg-white border border-blue-300 rounded-lg shadow-md overflow-hidden">
                  <img
                    loading="lazy"
                    src={img}
                    alt={`Warehouse view ${index + 1}`}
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

export default Warehousing;
