import React from "react";
import "../styles/Footer.scss";

const Footer = () => {
  return (
    <div className="footer">
      <p>&copy; {new Date().getFullYear()} My Portfolio | Build with Love by Sandeep 💖</p>
    </div>
  );
};

export default Footer;
