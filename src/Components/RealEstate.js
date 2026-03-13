import React from 'react';
import '../Style/BusinessCommon.css'; // Assuming this is the common CSS file
import realEstate from '../assets/Image/realEstate.webp';
import warehousing from '../assets/Image/warehousing.jpg';
import importExport from '../assets/Image/importExport.jpg';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Link } from 'react-router-dom';


const realestateGallary = [realEstate, warehousing, importExport];

const RealEstate = () => {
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
            <h1>Real Estate</h1>
            <h2 className="highlight">
              Transforming Spaces, Creating Communities
            </h2>

            <hr className="divider" />

            <p>
              Our Real Estate division focuses on creating sustainable and vibrant communities that foster growth and prosperity. We specialize in residential, commercial, and mixed-use developments, designed to meet the evolving needs of urban living. Through meticulous planning and innovative design, we build spaces that blend aesthetic appeal with functionality.
            </p>

            <h3 className="highlight">Key Areas of Expertise</h3>
             <p>
              Complementing our trade operations, we provide comprehensive services including:
            </p>

            <ul className="services">
              <li><strong>1. Strategic Land Acquisition:</strong> Identifying prime locations for high-growth developments.</li>
              <li><strong>2. Architectural Excellence:</strong> Collaborating with leading architects to deliver iconic designs.</li>
              <li><strong>3. Sustainable Construction:</strong> Using eco-friendly materials and methods for lasting, responsible impact.</li>
              <li><strong>4. Community-Focused Design:</strong> Ensuring developments foster connection, convenience, and well-being.</li>
            </ul>
        
            <p>
              At the heart of our real estate projects is the belief that the right space can transform lives. From urban spaces to suburban developments, we aim to create communities that are functional, sustainable, and aesthetically pleasing.
            </p>

            <p className="quote">
              “Our commitment to excellence in food grain trade allows us to support global food security with quality, consistency, and integrity.”
            </p>
          </div>
            <div className="image-section">
                      <img src={realEstate} alt="Assorted food grains on display" />
                    </div>
                  </div>

          {/* Carousel Gallery Our Real Estate Projects*/}
           <section className="carousel-section bg-blue-100 py-10 px-4 md:px-20">
          <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-8">Our Real Estate Projects</h2>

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
                        {realestateGallary.map((img, index) => (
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

export default RealEstate;
