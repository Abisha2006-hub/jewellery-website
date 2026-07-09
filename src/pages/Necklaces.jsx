import React, { useState } from "react";
import "../styles/Necklaces.css";

function Necklaces() {

  const necklaces = [
    {
      id: 1,
      name: "Gold Necklace",
      price: 85000,
      material: "Gold",
      image: "https://rankajewellers.in/cdn/shop/files/Necklace_and_sets_mobile.webp?v=1690614553",
    },
    {
      id: 2,
      name: "Silver Necklace",
      price: 28000,
      material: "Silver",
      image: "https://silverpalace.in/uploads/products/img-9325943826818a3f4816876.02805032.jpg",
    },
    {
      id: 3,
      name: "Antique Necklace",
      price: 95000,
      material: "Antique",
      image: "https://www.kushals.com/cdn/shop/files/antique-necklace-ruby-gold-antique-necklace-184568-1149772162.jpg?v=1742403790",
    },
    {
      id: 4,
      name: "Bridal Necklace",
      price: 120000,
      material: "Gold",
      image: "https://gehnashop.com/cdn/shop/files/WhatsAppImage2024-01-20at5.04.19PM_1.jpg?v=1762703864",
    },
  ];

  const [selectedMaterial, setSelectedMaterial] = useState("All");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState([]);

  const filteredProducts = necklaces.filter((item) => {

    const materialMatch =
      selectedMaterial === "All" ||
      item.material === selectedMaterial;

    const searchMatch =
      item.name.toLowerCase().includes(search.toLowerCase());

    return materialMatch && searchMatch;

  });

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

Please provide more details.

Thank you!`;

    const whatsappURL =
      `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank");

  };

  return (

    <div className="necklaces-page">

      <div className="banner">

        <h1>Necklace Collection</h1>

        <p>Discover elegant necklaces for every occasion.</p>

      </div>

      <div className="collection-container">

        <aside className="filter">

          <h2>Filters</h2>

          <input
            type="text"
            placeholder="Search Necklace..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <h3>Material</h3>

          <button onClick={() => setSelectedMaterial("All")}>
            All
          </button>

          <button onClick={() => setSelectedMaterial("Gold")}>
            Gold
          </button>

          <button onClick={() => setSelectedMaterial("Silver")}>
            Silver
          </button>

          <button onClick={() => setSelectedMaterial("Antique")}>
            Antique
          </button>

        </aside>

        <div className="products">

          {filteredProducts.map((item) => (

            <div className="product-card" key={item.id}>

              <img src={item.image} alt={item.name} />

              <h3>{item.name}</h3>

              <p>{item.material}</p>

              <h2>₹ {item.price}</h2>

              <button
                className="cart-btn"
                onClick={() => addToCart(item)}
              >
                Add to Cart
              </button>

              <button
                className="whatsapp-btn"
                onClick={() => orderOnWhatsApp(item)}
              >
                📱 Order on WhatsApp
              </button>

            </div>

          ))}

        </div>

      </div>

      <div className="cart-info">

        <h3>🛒 Cart Items: {cart.length}</h3>

      </div>

    </div>

  );

}

export default Necklaces;