import React, { useState } from 'react';
import Navbar from '../components/Navbar.jsx';
import { Link } from 'react-router-dom';
import './Register.css'; // Reutilizamos el estilo del registro para coherencia

const Login = () => {
  const [credentials, setCredentials] = useState({ email: '', password: '' });

  const handleChange = (e) => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Intentando iniciar sesión con:", credentials);
  };

  return (
    <div className="register-container">
      <Navbar />
      <div className="register-card">
        <h2>Bienvenido a ROMA</h2>
        <p>Ingresa tus credenciales para reservar</p>
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>Email</label>
            <input name="email" type="email" onChange={handleChange} required />
          </div>
          <div className="input-group">
            <label>Contraseña</label>
            <input name="password" type="password" onChange={handleChange} required />
          </div>
          <button type="submit" className="btn-submit">Entrar</button>
        </form>
        <p style={{marginTop: '20px', fontSize: '0.8rem'}}>
          ¿No tienes cuenta? <Link to="/register" style={{color: '#d4af37'}}>Regístrate aquí</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;