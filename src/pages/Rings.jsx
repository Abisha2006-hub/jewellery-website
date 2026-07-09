import React, { useState } from "react";
import "../styles/Rings.css";

function Rings() {

  const rings = [
    {
      id: 1,
      name: "Diamond Ring",
      price: 45000,
      material: "Gold",
      image:
        "https://cdn.orra.co.in/media/catalog/product/cache/10238651d5f95594b9023f998383bb67/e/r/erg26k54_2_tbruvc5lylrqqokd.jpg",
    },
    {
      id: 2,
      name: "Silver Couple Ring",
      price: 18000,
      material: "Silver",
      image:
        "https://jewllerydesign.com/cdn/shop/products/Originalsilvercouplering.jpg?v=1665667536",
    },
    {
      id: 3,
      name: "Antique Ring",
      price: 52000,
      material: "Antique",
      image:
        "https://i.pinimg.com/474x/e4/df/9e/e4df9e922b65e54ba90db907f8156a60.jpg",
    },
    {
      id: 4,
      name: "Gold Wedding Ring",
      price: 68000,
      material: "Gold",
      image:
        "https://i.etsystatic.com/25935622/r/il/dc2370/5292628544/il_fullxfull.5292628544_h0yf.jpg",
    },
  ];

  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart([...cart, product]);
    alert(`${product.name} added to cart`);
  };

  
  const orderOnWhatsApp = (product) => {

    const phoneNumber = "8300144602"; 

    const message = `Hello!

I would like to order this jewellery.

💎 Product: ${product.name}

💰 Price: ₹${product.price}

🪙 Material: ${product.material}

Please provide more details. Thank you!`;

    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank");
  };

  return (
    <div className="rings-page">

      <div className="banner">
        <h1>Rings Collection</h1>
        <p>Explore our premium collection of beautiful rings.</p>
      </div>

      <div className="products">

        {rings.map((ring) => (
          <div className="product-card" key={ring.id}>

            <img src={ring.image} alt={ring.name} />

            <h3>{ring.name}</h3>

            <p className="material">{ring.material}</p>

            <h2>₹ {ring.price}</h2>

            <button
              className="cart-btn"
              onClick={() => addToCart(ring)}
            >
              Add to Cart
            </button>

            <button
              className="whatsapp-btn"
              onClick={() => orderOnWhatsApp(ring)}
            >
              📱 Order on WhatsApp
            </button>

          </div>
        ))}

      </div>

      <div className="cart-info">
        <h3>🛒 Cart Items: {cart.length}</h3>
      </div>

    </div>
  );
}

export default Rings;