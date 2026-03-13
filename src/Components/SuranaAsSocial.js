import React from "react";
import { Link } from "react-router-dom";
import { socialWorks } from "./socialWorkData";
import "../Style/SuranaAsSocial.css"; // Make sure this matches your folder structure

const SuranaAsSocial = () => {
  return (
    <div className="social-work-container">
      <h1 className="social-work-title">Surana Group – Social Work</h1>
      
      <div className="social-grid">
        {socialWorks.map((item) => (
          <div key={item.id} className="social-card">
            <img src={item.image} alt={item.title} className="social-img" />
            
            <div className="social-card-body">
              <h3 className="social-caption">{item.title}</h3>
              <Link to={`/social/${item.slug}`} className="social-link">
                View Details →
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SuranaAsSocial;
