import React from 'react';
import '../Style/BusinessCommon.css'; 
import importExport from '../assets/Image/importExport.jpg';
import warehousing from '../assets/Image/warehousing.jpg';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import RealEstate from '../assets/Image/realEstate.webp';
import { Link } from 'react-router-dom';

const constructionGallery = [importExport, warehousing,RealEstate];

const Construction = () => {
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
          <h1>Construction</h1>
          <h2 className="highlight">Crafting Excellence, Building the Future</h2>

          <hr className="divider" />

          <p>
            Our Construction division specializes in delivering high-quality, scalable, and sustainable structures 
            for commercial, industrial, and residential sectors. With a focus on precision engineering and modern 
            design, we build facilities that withstand the test of time.
          </p>

          <h3 className="highlight">Core Construction Services</h3>
          
          <p>
              Complementing our trade operations, we provide comprehensive services including:
            </p>

          <ul className="services">
            <li><strong>1. Industrial Projects:</strong> Heavy-duty construction for manufacturing units and warehouses.</li>
            <li><strong>2. Commercial Spaces:</strong> Modern offices, retail centers, and mixed-use developments.</li>
            <li><strong>3. Residential Complexes:</strong> Sustainable housing solutions tailored to diverse needs.</li>
            <li><strong>4. Green Construction:</strong> Eco-friendly building techniques and materials.</li>
          </ul>

          <p>
            We integrate advanced construction practices and sustainable methods to create structures that are both 
            functional and environmentally responsible.
          </p>

          <p className="quote">
            “Building tomorrow’s infrastructure with today’s vision and technology.”
          </p>
        </div>

         <div className="image-section">
                    <img src={importExport} alt="Assorted food grains on display" />
                  </div>
                </div>

        {/* Gallery Section Construction Projects Gallery*/}
         <section className="carousel-section bg-blue-100 py-10 px-4 md:px-20">
          <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-8">Construction Projects Gallery</h2>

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
                      {constructionGallery.map((img, index) => (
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
   
  

    </>  );
};

export default Construction;
