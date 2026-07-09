import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import products from "../data/products";
import "../styles/Products.css";

function Products() {
  const location = useLocation();

  // Get search query from URL
  const query = new URLSearchParams(location.search);
  const search = query.get("search") || "";

  // Cart State
  const [cart, setCart] = useState([]);

  // Filter Products
  const filteredProducts = products.filter((product) => {
    if (search === "") return true;

    return (
      product.name.toLowerCase().includes(search.toLowerCase()) ||
      product.category.toLowerCase().includes(search.toLowerCase())
    );
  });

  // Add to Cart
  const addToCart = (product) => {
    setCart((prevCart) => [...prevCart, product]);

    alert(`${product.name} added to cart!`);
  };

  // WhatsApp Order
  const orderOnWhatsApp = (product) => {
    const phoneNumber = "919876543210"; // Replace with your WhatsApp number

    const message = `Hello 👋

I would like to order the following jewellery.

💎 Product: ${product.name}
📂 Category: ${product.category}
💰 Price: ₹${product.price}

Please share more details.

Thank you.`;

    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
      message
    )}`;

    window.open(url, "_blank");
  };

  return (
    <div className="products-page">

      <h1>Our Jewellery Collection</h1>

      {search !== "" && (
        <p className="search-result">
          Search Results for <b>"{search}"</b>
        </p>
      )}

      <div className="cart-info">
        <h3>🛒 Cart Items : {cart.length}</h3>
      </div>

      <div className="products-grid">

        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <div className="product-card" key={product.id}>

              <img
                src={product.image}
                alt={product.name}
              />

              <h3>{product.name}</h3>

              <p>{product.category}</p>

              <h2>₹ {product.price}</h2>

              <div className="button-group">

                <button
                  className="cart-btn"
                  onClick={() => addToCart(product)}
                >
                  🛒 Add to Cart
                </button>

                <button
                  className="whatsapp-btn"
                  onClick={() => orderOnWhatsApp(product)}
                >
                  📱 Order on WhatsApp
                </button>

              </div>

            </div>
          ))
        ) : (
          <div className="no-products">
            <h2>No Products Found</h2>
            <p>Try searching for Rings, Necklaces, Earrings or Bracelets.</p>
          </div>
        )}

      </div>

    </div>
  );
}

export default Products;