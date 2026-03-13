import React from 'react';
import { useParams } from 'react-router-dom';
import { socialWorks } from './socialWorkData';
import '../Style/SocialWorkDetails.css';

const SocialWorkDetail = () => {
  const { slug } = useParams();
  const work = socialWorks.find(item => item.slug === slug);

  if (!work) {
    return <div className="not-found">Social Work Not Found</div>;
  }

  return (
    <div className="social-detail-container">
      <h1 className="social-title">{work.title}</h1>
      <p className="social-description">{work.description}</p>

      <div className="social-image">
        <img src={work.image} alt={work.title} />
      </div>

      <div className="social-details">
        <p>{work.details}</p>
      </div>

      {work.gallery && work.gallery.length > 0 && (
        <>
          <h2 className="social-title">Image Gallery</h2>
          <div className="gallery">
            {work.gallery.map((img, idx) => (
              <img
                key={idx}
                src={img}
                alt={`${work.title} Gallery ${idx + 1}`}
                className="gallery-img"
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default SocialWorkDetail;
