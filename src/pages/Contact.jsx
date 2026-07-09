import React from "react";
import "../styles/Contact.css";

function Contact() {
  return (
    <div className="contact-page">

      <div className="contact-banner">
        <h1>Contact Us</h1>
        <p>We'd Love to Hear From You</p>
      </div>

      <div className="contact-container">

        <div className="contact-info">

          <h2>Our Store</h2>

          <p>📍 123 Luxury Street, Coimbatore, Tamil Nadu</p>

          <p>📞 +91 9876543210</p>

          <p>✉️ luxuryjewellery@gmail.com</p>

          <p>🕒 Mon - Sat : 10:00 AM - 8:00 PM</p>

        </div>

        <div className="contact-form">

          <h2>Send a Message</h2>

          <form>

            <input
              type="text"
              placeholder="Your Name"
            />

            <input
              type="email"
              placeholder="Your Email"
            />

            <input
              type="text"
              placeholder="Subject"
            />

            <textarea
              rows="6"
              placeholder="Your Message"
            ></textarea>

            <button type="submit">
              Send Message
            </button>

          </form>

        </div>

      </div>

    </div>
  );
}

export default Contact;