import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home.jsx';       // Quitamos el ../src/
import Register from './pages/Register.jsx'; // Quitamos el ../src/
import Login from './pages/Login.jsx';       // Quitamos el ../src/
import Dashboard from './pages/Dashboard.jsx';


function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/register" element={<Register />} /> {/* Recomendado: minúsculas en path */}
      <Route path="/login" element={<Login/>} />
      <Route path="/dashboard" element={<Dashboard />} />
    </Routes>
  );
}

export default App;