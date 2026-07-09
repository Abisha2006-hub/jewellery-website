import products from "../data/products";
import ProductCard from "../components/ProductCard";
import ring from "../assets/images/ring.jpg";
import necklace from "../assets/images/necklace.jpg";
import earring from "../assets/images/earring.jpg";
import bracelet from "../assets/images/bracelet.jpg";
import React from "react";
import { Link } from "react-router-dom";
import featuredProducts from "../data/featuredProducts";
import "./../styles/Home.css";
import WhatsAppButton from "../components/WhatsAppButton";
function Home() {
  return (
    <div className="home">

      {/* Hero Section */}
      <section className="hero">

        <div className="hero-content">

          <h3>Luxury Jewellery Collection</h3>

          <h1>
            Shine With <span>Elegance</span>
          </h1>

          <p>
            Discover timeless jewellery crafted with passion,
            elegance, and unmatched quality.
          </p>

          <button>Shop Now</button>

        </div>

      </section>
      {/* Featured Categories */}

<section className="categories">

  <h2>Featured Categories</h2>

  <div className="category-container">

    <Link to="/rings" className="category-link">

<div className="category-card">

<img src={"https://images.meesho.com/images/products/609406855/fmt1o_512.webp?width=512"} alt="Ring"/>

<h3>Rings</h3>

</div>

</Link>

    <Link to="/necklaces" className="category-link">

<div className="category-card">

<img src={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZ5PN-plYSI3dG_HMwufczQt3OAKSk5FRB8lfrmeic15rr0CuuJ1eFDx9J&s=10"} alt="necklace"/>

<h3>Necklaces</h3>

</div>

</Link>

   < Link to="/bracelets" className="category-link">

<div className="category-card">

<img src={"https://www.voylla.com/cdn/shop/products/JIBOM20088_CS_888772ce-5816-4a7b-bb86-3e26dd5a1069.jpg?v=1701624701"} alt="Bracelet"/>

<h3>Bracelets</h3>

</div>

</Link>

   < Link to="/earrings" className="category-link">

<div className="category-card">

<img src={"https://images-static.nykaa.com/media/catalog/product/1/7/175c335zaver00000383.jpg?tr=w-500"} alt="Earring"/>

<h3>Earrings</h3>

</div>

</Link>

  </div>


      


  <section className="featured-products">

  <h2>Featured Products</h2>

  <div className="product-grid">

    {featuredProducts.map((product) => (

      <div className="product-card" key={product.id}>

        <img
          src={product.image}
          alt={product.name}
        />

        <h3>{product.name}</h3>

        <p>{product.category}</p>

        <p>⭐ {product.rating}</p>

        <h2>₹ {product.price}</h2>

        <button>Add to Cart</button>

      </div>

    ))}

  </div>

</section>

</section>

      {/* Best Sellers */}

      <section className="products">

        <h1>Best Selling Jewellery</h1>
        <section className="featured-products">

    <div className="featured-left">

        <h1>Best Selling Jewellery</h1>

        <p className="subtitle">
            Discover timeless elegance crafted with perfection.
        </p>

        <div className="offer-box">

            <h2>Exclusive Collection</h2>

            <h2>20% OFF</h2>

            <p>
                
            On Bridal Jewellery Collections
            </p>

            <button>Shop Collection</button>

        </div>

        <div className="features">

            <div className="feature">
                💎 Certified Jewellery
            </div>

            <div className="feature">
                🚚 Free Shipping
            </div>

            <div className="feature">
                🔒 Secure Payment
            </div>

            <div className="feature">
                ↩ Easy Returns
            </div>

        </div>

    </div>

    <div className="product-grid">

        {/* Product Cards */}

    </div>

</section>

        <div className="product-container">

          <div className="product-card">
            <img
              src="https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=400"
              alt="Ring"
            />
            <h3>Diamond Ring</h3>
            <p>₹45,000</p>
          </div>

          <div className="product-card">
            <img
              src="https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=400"
              alt="Necklace"
            />
            <h3>Gold Necklace</h3>
            <p>₹80,000</p>
          </div>

          <div className="product-card">
            <img
              src="https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=400"
              alt="Earrings"
            />
            <h3>Elegant Earrings</h3>
            <p>₹20,000</p>
          </div>

          <div className="product-card">
            <img
              src="https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400"
              alt="Bracelet"
            />
            <h3>Gold Bracelet</h3>
            <p>₹35,000</p>
          </div>

        </div>

      </section>

      {/* Why Choose Us */}

      <section className="why">

        <h2>Why Choose Us?</h2>

        <div className="why-container">

          <div className="why-card">
            ✔ Hallmarked Jewellery
          </div>

          <div className="why-card">
            ✔ Premium Quality
          </div>

          <div className="why-card">
            ✔ Secure Payment
          </div>

          <div className="why-card">
            ✔ Free Shipping
          </div>

        </div>

      </section>

      {/* CTA */}

      <section className="cta">

        <h2>Ready to Shine?</h2>

        <p>
          Shop your dream jewellery today.
        </p>

        <button>Explore Collection</button>

      </section>
      <WhatsAppButton />
    </div>
  );
}

export default Home;