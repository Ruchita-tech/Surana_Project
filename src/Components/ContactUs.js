import React, { useState } from 'react';
import '../Style/ContactUs.css';

const ContactUs = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const validate = () => {
    const newErrors = {};
    const namePattern = /^[A-Za-z\s]+$/;
    const phonePattern = /^[0-9]{10}$/;
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'First Name is required';
    } else if (!namePattern.test(formData.firstName)) {
      newErrors.fullName = 'Only letters are allowed';
    }


    if (!formData.phone.trim()) {
      newErrors.phone = 'Whatsapp number is required';
    } else if (!phonePattern.test(formData.phone)) {
      newErrors.phone = 'Enter a valid 10-digit Whatsapp number';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!emailPattern.test(formData.email)) {
      newErrors.email = 'Enter a valid email address';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setSuccess(true);
      setFormData({
        firstName: '',        
        phone: '',
        email: '',
        message: ''
      });
      setErrors({});
      setTimeout(() => setSuccess(false), 4000);
    }
  };

  return (
    <div className="contact-us-wrapper">
      <h1 className="contact-title">
        Contact<span>Us</span>
      </h1>
      <div className="contact-container">
        {/* Form Section */}
        <div className="form-section">
          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label htmlFor="fullName">
                <i className="fas fa-user"></i> Full Name<span>*</span>
              </label>
              <input
                type="text"
                id="fullName"
                name="fullName"
                value={formData.firstName}
                onChange={handleChange}
                placeholder="Enter your full name"
              />
              {errors.fullName && <span className="error">{errors.fullName}</span>}
            </div>

           

            <div className="form-group">
              <label htmlFor="phone">
                <i className="fas fa-phone"></i> Whatsapp No<span>*</span>
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                inputMode="numeric"
                pattern="[0-9]{10}"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Enter your 10-digit Whatsapp number"
              />
              {errors.phone && <span className="error">{errors.phone}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="email">
                <i className="fas fa-envelope"></i> Email<span>*</span>
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email address"
              />
              {errors.email && <span className="error">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="message">
                <i className="fas fa-comment-dots"></i> Message
              </label>
              <textarea
                id="message"
                name="message"
                rows="4"
                value={formData.message}
                onChange={handleChange}
                placeholder="Enter your message here"
              />
            </div>

            <button type="submit" className="submit-button">
              <i className="fas fa-paper-plane"></i> Submit
            </button>

            {success && <p className="success-message">Form submitted successfully!</p>}
          </form>
        </div>

        {/* Map Section */}
        <div className="map-section">
          <iframe
  title="Google Map - Bandhu Prem"
  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7447.500507698093!2d75.77206418369208!3d21.042676699999994!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bd9a63e69c52377%3A0x985475164e206362!2sIDBI%20Bank!5e0!3m2!1sen!2sin!4v1748090216496!5m2!1sen!2sin"
  width="100%"
  height="100%"
  style={{ border: 0, borderRadius: "12px" }}
  allowFullScreen=""
  loading="lazy"
  referrerPolicy="no-referrer-when-downgrade"
/>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
