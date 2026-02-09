
import React from 'react';
import { Link } from 'react-router-dom'; // Asegúrate de tener esta importación
import logo from '../assets/1.png'; // Verifica que la ruta de tu logo sea correcta
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="logo">
        {/* Envolvemos la imagen con un Link hacia la raíz "/" */}
        <Link to="/">
          <img src={logo} alt="Roma Bar Logo" className="logo-img" />
        </Link>
      </div>

      <div className="nav-buttons">
        <Link to="/login" className="btn-secondary" style={{ textDecoration: 'none' }}>
          Iniciar Sesión
        </Link>
        <Link to="/register" className="btn-primary" style={{ textDecoration: 'none' }}>
          Registrarse
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;