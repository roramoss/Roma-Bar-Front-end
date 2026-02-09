import React from 'react';
import Navbar from '../components/navbar.jsx';
import './Dashboard.css';


// Esta será la página donde el usuario podrá ver sus reservas y el Admin podrá ver todas. */}


const Dashboard = () => {
  return (
    <div className="dashboard-container">
      <Navbar />
      <div className="dashboard-content">
        <h1>Mi Panel de Reservas</h1>
        <div className="admin-badge">Modo: Cliente</div> {/* Esto cambiará dinámicamente luego */}
        
        <section className="reservation-list">
          <div className="res-card">
            <p><strong>Fecha:</strong> 15/02/2026</p>
            <p><strong>Hora:</strong> 22:30</p>
            <p><strong>Mesa:</strong> VIP 1</p>
            <button className="btn-cancel">Cancelar</button>
          </div>
          {/* Aquí mapearemos las reservas reales de MongoDB después */}
        </section>

        <button className="btn-new-res">Nueva Reserva +</button>
      </div>
    </div>
  );
};

export default Dashboard;