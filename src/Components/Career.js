import React, { useState, useEffect } from 'react';
import '../Style/Career.css';

const Career = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const filledFields = Object.values(formData).filter(Boolean).length;
    setProgress((filledFields / 3) * 100); // Fixed total fields to 3
  }, [formData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const validateForm = () => {
    const newErrors = {};
    const nameRegex = /^[A-Za-z\s]+$/; // ✅ Only letters and spaces
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^\d{10}$/;

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    } else if (!nameRegex.test(formData.fullName)) {
      newErrors.fullName = 'Full name must contain only letters';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Enter a valid email';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'WhatsApp No is required';
    } else if (!phoneRegex.test(formData.phone)) {
      newErrors.phone = 'Enter a valid 10-digit WhatsApp number';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNextClick = (e) => {
    if (!validateForm()) {
      e.preventDefault();
    } else {
      setIsSubmitted(true);
      setTimeout(() => {
        window.open("https://forms.gle/YOUR-GOOGLE-FORM-LINK", "_blank");
      }, 1500);
    }
  };

  return (
    <>
      <div className="career-container">
        <div className="career-box">
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${progress}%` }} />
          </div>

          <h1 className="career-title">Join Our Team</h1>
          <p className="career-subtitle">Start your journey with us</p>

          {isSubmitted ? (
            <div className="success-message">🎉 Thank you! Redirecting you to the next step...</div>
          ) : (
            <form className="career-form" noValidate>
              {['fullName', 'email', 'phone'].map((field, idx) => (
                <div className="form-group" key={idx}>
                  <label>
                    {field === 'phone'
                      ? 'WhatsApp No'
                      : field.replace(/^\w/, l => l.toUpperCase()).replace('Name', ' Name')}
                  </label>
                  <input
                    type={field === 'email' ? 'email' : field === 'phone' ? 'tel' : 'text'}
                    name={field}
                    placeholder={
                      field === 'phone'
                        ? 'Enter your WhatsApp No'
                        : `Enter your ${field.replace(/([A-Z])/g, ' $1').toLowerCase()}`
                    }
                    value={formData[field]}
                    onChange={handleChange}
                  />
                  {errors[field] && <span className="error">{errors[field]}</span>}
                </div>
              ))}

              <div className="form-next">
                <a
                  href="https://forms.gle/YOUR_REAL_GOOGLE_FORM_LINK"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleNextClick}
                >
                  Next →
                </a>
              </div>
            </form>
          )}
        </div>
      </div>
    </>
  );
};

export default Career;
