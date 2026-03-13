import React, { useState, useEffect } from 'react';
import { Link, useLocation, matchPath } from 'react-router-dom';
import TS4 from '../assets/Image/TS4.png';
import '../Style/Header.css';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const location = useLocation();

  // Static and dynamic header paths
  const lightHeaderPaths = [
    '/our-businesses',
    '/trade-services',
    '/warehousing',
    '/carting',
    '/infrastructure',
    '/construction',
    '/realestatedevelopment',
    '/export-import',
    '/agro-farming',
    '/what-we-do',
    '/career',
    '/contact-us',
    '/who-we-are',
    '/babuji-tribute-page',
  ];

  const dynamicHeaderPaths = [
    '/social/:slug',
  ];

  const isLightHeader = (
    lightHeaderPaths.includes(location.pathname) ||
    dynamicHeaderPaths.some(pattern => matchPath({ path: pattern, end: false }, location.pathname))
  );

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
    setIsDropdownOpen(false);
  }, [location]);

  const handleDropdownClick = (e) => {
    if (window.innerWidth <= 1024) {
      e.preventDefault();
      setIsDropdownOpen(prev => !prev);
    }
  };

  return (
    <header className={`${isScrolled ? 'scrolled' : ''} ${isLightHeader ? 'light-header' : ''}`}>
      <nav className="navbar">
        <div className="logo">
          <Link to="/">
            <img src={TS4} alt="Organization Logo" />
          </Link>
        </div>

        <div
          className={`menu-toggle ${isMenuOpen ? 'active' : ''}`}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <div className="bar"></div>
          <div className="bar"></div>
          <div className="bar"></div>
        </div>

        <ul className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
          <li className={`dropdown ${isDropdownOpen ? 'active' : ''}`}>
            <a href="/our-businesses" onClick={handleDropdownClick}>Our Businesses</a>
            <ul className={`sub-menu ${isDropdownOpen ? 'active' : ''}`}>
              <li><Link to="/trade-services">Trade & Services</Link></li>
              <li><Link to="/warehousing">Warehousing Solutions</Link></li>
              <li><Link to="/carting">Carting Services</Link></li>
              <li><Link to="/infrastructure">Infrastructure</Link></li>
              <li><Link to="/construction">Construction</Link></li>
              <li><Link to="/realestatedevelopment">Real-Estate & Development</Link></li>
              <li><Link to="/export-import">Export-Import</Link></li>
              <li><Link to="/agro-farming">Agro-Farming</Link></li>
            </ul>
          </li>
          <li><Link to="/who-we-are">Who We Are</Link></li>
          <li><Link to="/what-we-do">Surana's as Social</Link></li>
          <li><Link to="/career">Career</Link></li>
          <li><Link to="/contact-us">Contact Us</Link></li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
