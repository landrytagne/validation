import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { FaHeart, FaShoppingCart, FaRegHeart, FaSearch } from "react-icons/fa";
import { images } from "../../Autres/data";
import "./Navbar.css";

export default function Navbar() {
  const [liked, setLiked] = useState(false);
  const [cartItems, setCartItems] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");

  const navItems = [
    { name: "Home", path: "/" },
    { name: "Shop", path: "/shop" },
    { name: "Categories", path: "/categories" },
    { name: "QuickFind", path: "/QuickFinder" },
    { name: "Pages", path: "/pages" },
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    // Implémentez la logique de recherche ici
    console.log("Recherche:", searchQuery);
  };

  const toggleLike = () => {
    setLiked(!liked);
  };

  const addToCart = () => {
    setCartItems(cartItems + 1);
  };

  return (
    <nav className="navbar">
      <div className="nav-logo">
        <Link to="/">
          <img src={images.image1} alt="Site Logo" />
        </Link>
      </div>

      <div className="nav-links">
        {navItems.map((item, index) => (
          <NavLink
            key={index}
            to={item.path}
            className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
          >
            {item.name}
          </NavLink>
        ))}
      </div>

      <div className="nav-actions">
        <form className="search-form" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Rechercher..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button type="submit" className="search-button">
            <FaSearch />
          </button>
        </form>

        <button className="like-button" onClick={toggleLike}>
          {liked ? <FaHeart color="#c74a55" /> : <FaRegHeart />}
        </button>

        <div className="cart-container" onClick={addToCart}>
          <FaShoppingCart size={24} />
          {cartItems > 0 && <span className="cart-badge">{cartItems}</span>}
        </div>
      </div>
    </nav>
  );
}
