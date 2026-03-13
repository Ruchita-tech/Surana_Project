import React from 'react';
import { Link } from 'react-router-dom';

import '../Style/Home.css';
import ScrollToTopButton from './ScrollToTopButton';
import SocialWorkSlider from './SocialWorkSlider';


const Home = () => {
  return (
    <div className="scroll-container">
    
      
      <section className="hero scroll-section">
        <div className="hero-content">
          <h1 className="hero-heading">
            <span className="heading-text">Trade Surana</span>
            <span className="vertical-line"></span>
            <div className="business-scroller">
              <div className="scroller-content">
                <div><Link to="/trade-services">Trade & Service</Link></div>
                <div><Link to="/warehousing">Warehousing </Link></div>
                <div><Link to="/carting"> Carting Facilities</Link></div>
                <div><Link to="/infrastructure">Infrastructure </Link></div>
                <div><Link to="/construction">Construction</Link></div>
                <div><Link to="/real-estate">Real Estate </Link></div>
                <div><Link to="/development">Development</Link></div>
                <div><Link to="/export-import">Export-Import</Link></div>
                <div><Link to="/agro-farming">Agro-farming</Link></div>
                <div><Link to="/trade-services">Trade & Service</Link></div>
                <div><Link to="/warehousing">Warehousing </Link></div>
                <div><Link to="/carting"> Carting Facilities</Link></div>
                <div><Link to="/infrastructure">Infrastructure </Link></div>
                <div><Link to="/construction">Construction</Link></div>
                <div><Link to="/real-estate">Real Estate </Link></div>
                <div><Link to="/development">Development</Link></div>
                <div><Link to="/export-import">Export-Import</Link></div>
                <div><Link to="/agro-farming">Agro-farming</Link></div>
              </div>
            </div>
          </h1>
          <p>We are committed to making a positive impact on society through our work and values.</p>
          <Link to="/our-businesses" className="cta-button">Learn More</Link>
        </div>
      </section>

      <section className="about-hero scroll-section">
        <div className="about-overlay"></div>
        <div className="about-content">
         <h4>Founder</h4>
<h1>Sankalp Yatri<br/>Babuji</h1>
<h2>Swargiya Shree Shantilalji Jawarilalji Surana</h2>
<p>22.02.1931 - 14.11.2016</p>

          <Link to="/babuji-tribute-page" className="read-note">Read Note</Link>
        </div>
      </section>
      <latestSocialWork />

    <SocialWorkSlider/>
     

      <ScrollToTopButton/>
    </div>
  );
};

export default Home;
