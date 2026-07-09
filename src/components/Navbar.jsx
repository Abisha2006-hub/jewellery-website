import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  FaShoppingCart,
  FaSearch,
  FaBars,
  FaTimes,
  FaGem,
} from "react-icons/fa";

import "../styles/Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState("");

  const navigate = useNavigate();

  const handleSearch = () => {
    if (search.trim() !== "") {
      navigate(`/products?search=${search}`);
      setSearch("");
      setMenuOpen(false);
    }
  };

  return (
    <nav className="navbar">

      {/* Logo */}

      <div className="logo">
        <FaGem className="logo-icon" />
        <span>Luxury Jewellery</span>
      </div>

      {/* Navigation */}

      <ul className={menuOpen ? "nav-links active" : "nav-links"}>

        <li>
          <Link to="/" onClick={() => setMenuOpen(false)}>
            Home
          </Link>
        </li>

        {/* Products Dropdown */}

        <li className="dropdown">

          <Link to="/products">
            Products
          </Link>

          <ul className="dropdown-menu">

            <li>
              <Link to="/rings">💍 Rings</Link>
            </li>

            <li>
              <Link to="/necklaces">📿 Necklaces</Link>
            </li>

            <li>
              <Link to="/earrings">✨ Earrings</Link>
            </li>

            <li>
              <Link to="/bracelets">💎 Bracelets</Link>
            </li>

          </ul>

        </li>

        <li>
          <Link to="/about" onClick={() => setMenuOpen(false)}>
            About
          </Link>
        </li>

        <li>
          <Link to="/contact" onClick={() => setMenuOpen(false)}>
            Contact
          </Link>
        </li>

      </ul>

      {/* Search + Icons */}

      <div className="nav-icons">

        <div className="search-box">

          <input
            type="text"
            placeholder="Search Jewellery..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleSearch();
              }
            }}
          />

          <FaSearch
            className="icon search-icon"
            onClick={handleSearch}
          />

        </div>

        <Link to="/cart" className="cart">

          <FaShoppingCart className="icon" />

          <span className="cart-count">
            0
          </span>

        </Link>

        <div
          className="menu-icon"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </div>

      </div>

    </nav>
  );
}

export default Navbar;