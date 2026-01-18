import { Link } from "react-router-dom";
import "../styles/Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">

        <div className="footer-left">
          Copyright © 2023 - MasterIT Store
        </div>

        <div className="footer-right">
          <Link to="/">Home</Link>
          <Link to="/contact">Contact us</Link>
          <Link to="/about">About us</Link>
          <Link to="/product">Products</Link>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
