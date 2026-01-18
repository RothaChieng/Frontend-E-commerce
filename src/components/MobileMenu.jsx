import { Link, useLocation } from "react-router-dom";
import {
  AiOutlineHome,
  AiOutlineShopping,
  AiOutlinePhone,
  AiOutlineInfoCircle
} from "react-icons/ai";
import "../styles/MobileMenu.css";

function MobileMenu({ open, onClose }) {
  const location = useLocation();

  return (
    <>
      <div className={`mobile-menu ${open ? "open" : ""}`}>
        <button className="close-btn" onClick={onClose}>×</button>

        <nav className="mobile-nav">
          <Link
            to="/"
            className={location.pathname === "/" ? "active" : ""}
            onClick={onClose}
          >
            <AiOutlineHome /> Home
          </Link>

          <Link
            to="/product"
            className={location.pathname === "/product" ? "active" : ""}
            onClick={onClose}
          >
            <AiOutlineShopping /> Products
          </Link>

          <Link
            to="/contact"
            className={location.pathname === "/contact" ? "active" : ""}
            onClick={onClose}
          >
            <AiOutlinePhone /> Contact
          </Link>

          <Link
            to="/about"
            className={location.pathname === "/about" ? "active" : ""}
            onClick={onClose}
          >
            <AiOutlineInfoCircle /> About
          </Link>
        </nav>
      </div>

      {open && <div className="overlay" onClick={onClose}></div>}
    </>
  );
}

export default MobileMenu;
