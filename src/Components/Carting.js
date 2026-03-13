import React from 'react';
import '../Style/BusinessCommon.css';

import importExport from '../assets/Image/importExport.jpg';
import realEstate from '../assets/Image/realEstate.webp';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Link } from 'react-router-dom';

const cartingGallery = [importExport, realEstate, importExport];

const Carting = () => {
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
            <h1>Carting Services</h1>
            <h2 className="highlight">Fast, Safe & Reliable Movement of Agricultural Commodities</h2>

            <hr className="divider" />

            <p>
              At our Bhusawal hub, we specialize in carting solutions tailored to the agricultural sector,
              ensuring efficient movement of produce from farm gates to warehouses, mandis, rail yards,
              and export terminals. Located near the Bhusawal Junction and major highways, our carting
              operations are powered by an integrated logistics network.
            </p>

            <h3 className="highlight">Our Carting Capabilities</h3>

            <p>
              Whether it’s bulk food grains or packaged goods, we manage loading, transportation, and
              unloading with strict adherence to time, safety, and cost efficiency.
            </p>

            <ul className="services">
              <li><strong>1. On-Site Loading & Unloading:</strong> Skilled manpower and hydraulic lifters for efficient cargo handling.</li>
              <li><strong>2. Farm-to-Warehouse Carting:</strong> Direct pickup from farms across North Maharashtra, including Jalgaon, Bhusawal, and surrounding areas.</li>
              <li><strong>3. Railway Siding Transfers:</strong> Specialized support for timely loading/unloading at Bhusawal rail yards.</li>
              <li><strong>4. Consignment-Level Tracking:</strong> Real-time updates via mobile communication and logistics software.</li>
              <li><strong>5. Priority-Based Scheduling:</strong> Route and time optimization to reduce turnaround times and cost per trip.</li>
            </ul>

            <h3 className="highlight">Why Our Clients Trust Us</h3>

            <ul className="services">
              <li>Dedicated fleet of trucks and tractors with trained drivers</li>
              <li>Safety-focused operations with proper weight/load balancing</li>
              <li>Flexible short-term and seasonal contracts available</li>
              <li>Documentation support for intra-state and inter-state movement</li>
            </ul>

            <p>
              With over a decade of experience and a strong reputation in Bhusawal’s agri-logistics ecosystem,
              we ensure smooth, end-to-end coordination between sourcing, storage, and transportation.
            </p>

            <p className="quote">
              “Carting is not just transport — it's the backbone of timely trade. We move your produce with care, speed, and trust.”
            </p>
          </div>

          <div className="image-section">
            <img src={importExport} alt="Carting facility in Bhusawal" />
          </div>
        </div>

        {/* Swiper Gallery Section */}
        <section className="carousel-section bg-blue-100 py-10 px-4 md:px-20">
          <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-8 text-center">
            Carting Facilities Gallery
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
            aria-label="Carting Facility Image Gallery"
          >
            {cartingGallery.map((img, index) => (
              <SwiperSlide key={index}>
                <div className="image-card bg-white border border-blue-300 rounded-lg shadow-md overflow-hidden">
                  <img
                    loading="lazy"
                    src={img}
                    alt={`Carting facility ${index + 1}`}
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

export default Carting;
