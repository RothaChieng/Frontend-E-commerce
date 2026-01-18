import React, { useState } from "react";
import { Outlet, Link } from "react-router-dom";
import "../styles/App.css";
import Footer from "../components/Footer";
import MobileMenu from "../components/MobileMenu";

function RootLayout() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div>
      <div className="free-shipping">
        🚚 Free shipping on orders over <span>50$</span> 🌟
      </div>
      <div className="header">
        <div className='logo'>
          <div className="menu" onClick={() => setMenuOpen(true)}>
            <i className="fa-solid fa-bars"></i>
          </div>
          <div>
            <p>KH</p>
          </div>
        </div>
        <div className="nav-bar">
          <nav>
            <Link to="/" className="a">Home</Link> |
            <Link to="/product" className="a">Product</Link> |
            <Link to="/contact" className="a">Contact</Link> |
            <Link to="/about" className="a">About</Link>
          </nav>

        </div>
        <div className="icon">
          <i className="fa-regular fa-heart"></i>
          <i className="fa-regular fa-user"></i>
          <i className="fa-solid fa-basket-shopping"></i>
        </div>

      </div>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
      <Outlet />
      <Footer />
    </div>
  );
}

export default RootLayout;
