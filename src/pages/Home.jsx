import React from 'react';
import Navbar from '../components/Navbar.jsx';
import './Home.css';
import Footer from '../components/Footer.jsx';

const Home = () => {
  return (
    <>
    
    
    
    
   
    <div className="home-container">
      <Navbar />
      
      {/* Sección 1: Bienvenida */}
      <header className="hero">
        <div className="hero-content">
          <h1>ROMA BAR</h1>
          <p className="subtitle">Donde la noche cobra vida</p>
          <button className="btn-cta">Ver Carta</button>
        </div>
      </header>

      {/* Sección 2: Información de Reservas (La que ya tenías, pero mejorada) */}
      <section className="reservation-info">
         
        <div className="info-box">
         <h2>RESERVA TU MESA</h2>
          <p>Para asegurar tu lugar en nuestra experiencia, es necesario estar registrado.</p>
          <div className="steps-grid">
            <div className="step"><span>1</span><p>Regístrate</p></div>
            <div className="step"><span>2</span><p>Elige horario</p></div>
            <div className="step"><span>3</span><p>Confirma</p></div>
          </div>
        </div>
      </section>

      {/* Sección 3: Características (Ambiente) */}
      <section className="features">
  <div className="card">
    <h3>Cocktails</h3>
    <p>Autoría propia con ingredientes premium.</p>
    <div className="card-image-container">
      <img src="src/assets/tragos.png" alt="Cocktails Roma" />
    </div>
  </div>

  <div className="card">
    <h3>Música</h3>
    <p>DJ sets en vivo todos los fines de semana.</p>
    <div className="card-image-container">
      <img src="src/assets/En vivo.png" alt="DJ Roma" />
    </div>
  </div>

  <div className="card">
    <h3>Eventos</h3>
    <p>Celebra tu cumpleaños con nosotros.</p>
    <div className="card-image-container">
      <img src="src/assets/roma Bar.png" alt="Eventos Roma" />
    </div>
  </div>
</section>
    </div>
    <div>
      <Footer/>
    </div>
    
 </>
   
  );

   
};

export default Home;