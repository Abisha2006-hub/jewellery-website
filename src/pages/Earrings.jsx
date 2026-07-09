import React, { useState } from "react";
import "../styles/Earrings.css";

function Earrings() {

  const earrings = [
    {
      id: 1,
      name: "Diamond Earrings",
      price: 45000,
      material: "Gold",
      image:
        "https://cdn.orra.co.in/media/catalog/product/cache/10238651d5f95594b9023f998383bb67/e/e/eer26i69_2_jr1fduhctobdbxds.jpg",
    },
    {
      id: 2,
      name: "Silver Stud Earrings",
      price: 18000,
      material: "Silver",
      image:
        "https://www.voylla.com/cdn/shop/products/DCJAI71652_CS_682c0bb3-c928-4501-a05e-76fd1ebd1f61.jpg?v=1682765291",
    },
    {
      id: 3,
      name: "Antique Earrings",
      price: 52000,
      material: "Antique",
      image:
        "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=500",
    },
    {
      id: 4,
      name: "Pearl Earrings",
      price: 29000,
      material: "Gold",
      image:
        "https://www.tanishq.co.in/on/demandware.static/-/Library-Sites-TanishqSharedLibrary/default/dw8e61dbf6/images/blog-images/Drop-Earrings-With-Pearls.jpg",
    },
    {
      id: 5,
      name: "Designer Silver Earrings",
      price: 26000,
      material: "Silver",
      image:
        "https://silvermerc.com/cdn/shop/products/GME3201.jpg?v=1671793670",
    },
  ];

  const [search, setSearch] = useState("");
  const [selectedMaterial, setSelectedMaterial] = useState("All");
  const [cart, setCart] = useState([]);

  const filteredProducts = earrings.filter((item) => {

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

I would like to order this jewellery item.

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

    <div className="earrings-page">

      <div className="banner">

        <h1>Earrings Collection</h1>

        <p>Discover elegant earrings for every occasion.</p>

      </div>

      <div className="collection-container">

        <aside className="filter">

          <h2>Filters</h2>

          <input
            type="text"
            placeholder="Search Earrings..."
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

        <h3>🛒 Cart Items : {cart.length}</h3>

      </div>

    </div>

  );
}

export default Earrings;