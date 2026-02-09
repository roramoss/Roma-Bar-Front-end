import React, { useState } from 'react'; // Importamos useState
import Navbar from '../components/Navbar.jsx';
import './Register.css';

const Register = () => {
  // 1. Creamos el estado para los datos del formulario
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    password: '',
    role: 'user' // Por defecto es usuario, luego crearemos el admin
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Enviando a MongoDB (Próximamente):", formData);
    // Aquí es donde haremos el fetch a tu API de Node.js/Express
  };

  return (
    <div className="register-container">
      <Navbar />
      <div className="register-card">
        <h2>Únete a ROMA Bar</h2>
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>Nombre Completo</label>
            <input 
              name="nombre" 
              type="text" 
              onChange={handleChange} 
              required 
            />
          </div>
          <div className="input-group">
            <label>Email</label>
            <input 
              name="email" 
              type="email" 
              onChange={handleChange} 
              required 
            />
          </div>
          <div className="input-group">
            <label>Contraseña</label>
            <input 
              name="password" 
              type="password" 
              onChange={handleChange} 
              required 
            />
          </div>
          <button type="submit" className="btn-submit">Crear Cuenta</button>
        </form>
      </div>
    </div>
  );
};

export default Register;