import React from "react";
import "./App.css";
import { FaShoppingBag, FaUser, FaSearch, FaStar, FaTruck } from "react-icons/fa";

function App() {
  return (
    <div className="App">
      {/* Navbar */}
      <nav className="navbar">
        <h2 className="logo"><FaShoppingBag /> ShopEase</h2>
        <div className="nav-icons">
          <FaSearch className="icon" />
          <FaUser className="icon" />
          <FaShoppingBag className="icon" />
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Discover. Shop. Enjoy.</h1>
          <p>Trendy collections delivered at your doorstep. Every season, every style — ShopEase it!</p>
          <button className="cta-btn">🛒 Start Shopping</button>
        </div>
      </section>

      {/* Features */}
      <section className="features">
        <div className="feature-card">
          <FaTruck className="feature-icon" />
          <h3>Fast Delivery</h3>
          <p>Get your favorite items delivered quickly and safely.</p>
        </div>
        <div className="feature-card">
          <FaStar className="feature-icon" />
          <h3>Top Rated</h3>
          <p>Trusted by thousands of happy shoppers worldwide.</p>
        </div>
        <div className="feature-card">
          <FaShoppingBag className="feature-icon" />
          <h3>Latest Trends</h3>
          <p>Stay ahead with our ever-updated fashion lineup.</p>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <p>© 2025 ShopEase • Crafted with love by your team</p>
      </footer>
    </div>
  );
}

export default App;
