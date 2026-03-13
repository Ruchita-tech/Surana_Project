import React from 'react';
import '../Style/Footer.css';
import trades from '../assets/Image/trades.png';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-top">
        {/* Left Columns */}
        <div className="footer-columns">
          <div className="footer-column">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="/who-we-are">Who We Are</a></li>
              <li><a href="/what-we-do">Surana's as Social</a></li>
              <li><a href="/career">Career</a></li>
              <li><a href="/contact-us">Contact Us</a></li>
            </ul>
          </div>

          <div className="footer-column">
            <h4>Businesses</h4>
            <ul>
               <li><Link to="/trade-services">Trade & Services</Link></li>
              <li><Link to="/warehousing">Warehousing </Link>
              </li>
              <li><Link to="/carting">Carting Facilities</Link>
              </li>
              <li><Link to="/infrastructure">Infrastructure</Link></li>
              <li><Link to="/construction">Construction</Link></li>
              <li><Link to="/real-estate">Real Estate</Link></li>
              <li><Link to="/development">Development</Link></li>
              <li><Link to="/export-import">Export-Import</Link></li>
            </ul>
          </div>

          <div className="footer-column">
            <h4>Address</h4>
            <p>
              Surana’s Group<br />
              Bandhuprem-IDBI Building,<br />
              2nd Floor, New Area Ward<br />
              Bhusawal, Jalgaon,<br />
              Maharashtra<br />
              425201
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className="footer-divider2" />

        {/* Social + Branding */}
        <div className="footer-column social-column">
          <div className="footer-social-icons">
            <a href="https://www.facebook.com/share/16QbxgDZVi/" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-facebook-f" />
            </a>
           
            <a href="https://www.linkedin.com/in/trade-surana16?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-linkedin-in" />
            </a>
            <a href="https://www.instagram.com/trade_surana?igsh=MjdocmZ6cWg5ZnM3" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-instagram" />
            </a>
            <a href="http://www.youtube.com/@SuranaTrade" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-youtube" />
            </a>
          </div>

          <div className="footer-branding">
            <img src={trades} alt="TradeSurana Logo" className="footer-logo-img" />
            <div className="footer-divider" />
            <div className="footer-tagline">
              <span>Growing</span>
              <span className="footer-tafkine-span">with</span>
              <span>Fraternity</span>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2025 TradeSurana. All Rights Reserved</p>
      </div>
    </footer>
  );
};

export default Footer;
