import React from "react";
import "../styles/About.css";

function About() {
  return (
    <div className="about-page">

      <div className="about-banner">
        <h1>About Our Jewellery Store</h1>
        <p>Crafting Timeless Elegance Since 2005</p>
      </div>

      <div className="about-container">

        <div className="about-content">

          <h2>Who We Are</h2>

          <p>
            Welcome to <strong>Luxury Jewellery Store</strong>, where elegance
            meets craftsmanship. We offer premium collections of rings,
            necklaces, earrings, bracelets, and bridal jewellery designed with
            perfection.
          </p>

          <p>
            Every piece is carefully crafted using high-quality gold, silver,
            diamonds, and gemstones to make your special moments unforgettable.
          </p>

        </div>

        <div className="mission">

          <h2>Our Mission</h2>

          <p>
            Our mission is to provide beautiful, authentic, and affordable
            jewellery while delivering an exceptional shopping experience.
          </p>

        </div>

        <div className="why-us">

          <h2>Why Choose Us?</h2>

          <div className="features">

            <div className="feature-card">
              <h3>💎 Certified Jewellery</h3>
              <p>Hallmarked and quality certified products.</p>
            </div>

            <div className="feature-card">
              <h3>🚚 Free Delivery</h3>
              <p>Safe and secure shipping across India.</p>
            </div>

            <div className="feature-card">
              <h3>🔒 Secure Payments</h3>
              <p>100% safe online payment methods.</p>
            </div>

            <div className="feature-card">
              <h3>⭐ Premium Quality</h3>
              <p>Luxury jewellery with elegant craftsmanship.</p>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default About;