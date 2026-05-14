import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../styles/Auth.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      // Connect to local backend
      const res = await axios.post('https://pint-dex-back.vercel.app/api/auth/login', { email, password });
      login(res.data.token, res.data.user);
      navigate('/');
    } catch (err) {
      alert(err.response?.data?.message || 'Error al iniciar sesión');
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-logo">
        <img src="/assets/logos/Logo_Main_PintDex.svg" alt="PintDex" />
      </div>
      <form onSubmit={handleLogin} className="auth-form">
        <input 
          type="email" 
          className="input-field" 
          placeholder="Email" 
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required 
        />
        <input 
          type="password" 
          className="input-field" 
          placeholder="Contraseña" 
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required 
        />
        <button type="submit" className="btn-primary">Iniciar Sesión</button>
      </form>
      <div className="auth-switch">
        <span>¿No tienes cuenta? <span onClick={() => navigate('/register')} className="accent-text">Regístrate</span></span>
      </div>
    </div>
  );
};

export default Login;
