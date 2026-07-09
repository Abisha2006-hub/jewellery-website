import React, { useState } from "react";
import "../styles/Bracelets.css";

function Bracelets() {

  const bracelets = [
    {
      id: 1,
      name: "Gold Bracelet",
      price: 55000,
      material: "Gold",
      image: "https://img.tatacliq.com/images/i11/437Wx649H/MP000000018099817_437Wx649H_202306241237221.jpeg",
    },
    {
      id: 2,
      name: "Silver Bracelet",
      price: 22000,
      material: "Silver",
      image: "https://www.voylla.com/cdn/shop/products/JIBOM20102_CS.jpg?v=1702732944",
    },
    {
      id: 3,
      name: "Antique Bracelet",
      price: 47000,
      material: "Antique",
      image: "https://www.thesterlingshop.in/cdn/shop/files/Indulgence_Antique_Gold_Bracelet_for_Women_1.webp?v=1777920356",
    },
    {
      id: 4,
      name: "Diamond Bracelet",
      price: 78000,
      material: "Gold",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5MSSE_heIINFKf8mDXs27NFyWF0U8L6uqeCnZmgQu0-N0JJobkFiwKeg&s=10",
    },
    {
      id: 5,
      name: "Rose Gold Bracelet",
      price: 64000,
      material: "Gold",
      image: "https://img.tatacliq.com/images/i21//437Wx649H/MP000000024980255_437Wx649H_202501081624591.jpeg",
    },
    {
      id: 6,
      name: "Designer Silver Bracelet",
      price: 30000,
      material: "Silver",
      image: "https://bhavanijewellery.in/cdn/shop/files/Gemini_Generated_Image_bhx90zbhx90zbhx9.png?v=1766470675",
    },
  ];

  const [search, setSearch] = useState("");
  const [selectedMaterial, setSelectedMaterial] = useState("All");
  const [cart, setCart] = useState([]);

  const filteredBracelets = bracelets.filter((item) => {

    const materialMatch =
      selectedMaterial === "All" ||
      item.material === selectedMaterial;

    const searchMatch =
      item.name.toLowerCase().includes(search.toLowerCase());

    return materialMatch && searchMatch;
  });

  const addToCart = (product) => {

    setCart([...cart, product]);

    alert(product.name + " added to cart");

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

    <div className="bracelets-page">

      <div className="banner">

        <h1>Bracelet Collection</h1>

        <p>
          Discover elegant bracelets crafted with perfection.
        </p>

      </div>

      <div className="collection-container">

        <aside className="filter">

          <h2>Filters</h2>

          <input
            type="text"
            placeholder="Search Bracelet..."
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

          {filteredBracelets.map((item) => (

            <div className="product-card" key={item.id}>

              <img
                src={item.image}
                alt={item.name}
              />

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

        <h3>
          🛒 Cart Items : {cart.length}
        </h3>

      </div>

    </div>

  );
}

export default Bracelets;