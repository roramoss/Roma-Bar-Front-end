import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>ROMA BAR</h3>
          <p>La mejor experiencia nocturna con los mejores cócteles de la ciudad.</p>
        </div>

        <div className="footer-section">
          <h4>UBICACIÓN Y HORARIOS</h4>
          <p>📍 Calle Ficticia 123, Tucumán</p>
          <p>Jueves a Domingos - 19:00 a 03:00</p>
        </div>

        <div className="footer-section">
          <h4>SÍGUENOS</h4>
          <div className="social-links">
            <a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer">Facebook</a>
            <a href="https://wa.me/tunúmero" target="_blank" rel="noreferrer">WhatsApp</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2026 ROMA Bar - Todos los derechos reservados.</p>
      </div>
    </footer>
  );
};

export default Footer;