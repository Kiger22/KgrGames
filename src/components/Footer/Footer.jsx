import React from "react";
import { Link } from "react-router-dom";
import "./Footer.scss";
import { socialLinks } from "../../data/footer.js";
import ThemeSwitch from "../ThemeSwitch/ThemeSwitch.jsx";

const Footer = () => {
  return (
    <footer className="footer">
      <Link className="footer__logo" to="/" >
        <img src="/assets/logo-nombre-claro.png" />
      </Link>
      <p className="footer__copyright">Creado por ©kiger22</p>
      {/* Enlaces sociales */}
      <nav className="social-links">
        {socialLinks.map(link => (
          <a
            key={link.name}
            href={link.href}
            target="_blank"
          >
            <img src={link.src} />
          </a>
        ))}
      </nav>
      <ThemeSwitch />
    </footer>
  );
};

export default Footer;
