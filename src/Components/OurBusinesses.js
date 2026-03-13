import React, { useEffect, useRef } from "react";

import "../Style/OurBusinesses.css";
import agroFarming from "../assets/Image/agroFarming.webp";
import importExport from "../assets/Image/importExport.jpg";
import InfraImage from "../assets/Image/InfraImage.webp";
import realEstate from "../assets/Image/realEstate.webp";
import Foodgrains from "../assets/Image/Foodgrains.jpg";
import warehousing from "../assets/Image/warehousing.jpg";


// Define URLs for each item
const products = [
  { src: realEstate, label: "Trade & Service", link: "/trade-services" },
  { src: importExport, label: "Warehousing Solutions", link: "/warehousing" },
  { src: InfraImage, label: "Carting Services", link: "/carting" },
  { src: agroFarming, label: "Infrastructure", link: "/infrastructure" },
  { src: Foodgrains, label: "Construction", link: "/construction" },
  { src: warehousing, label: "Real-estate Development", link: "/realestatedevelopment" },
  { src: Foodgrains, label: "Export-Import", link: "/export-import" },
  { src: importExport, label: "Agro-Farming", link: "/agro-farming" },
  
];

const BusinessProducts = () => {
  const cardRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          } else {
            entry.target.classList.remove("visible");
          }
        });
      },
      { threshold: 0.2 }
    );

    cardRefs.current.forEach((card) => {
      if (card) observer.observe(card);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="business-section">
   
      <h2 className="business-title">Our Businesses</h2>
      <p className="business-subtitle">Empowering Growth Across Diverse Sectors</p>

      <div className="business-grid">
        {products.map((item, index) => (
          <a
            key={index}
            href={item.link}
            ref={(el) => (cardRefs.current[index] = el)}
            className="business-card"
          >
            <img src={item.src} alt={item.label} />
            <div className="business-label">{item.label}</div>
          </a>
        ))}
      </div>
  
    </div>
  );
};

export default BusinessProducts;
