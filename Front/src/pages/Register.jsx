import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../styles/Auth.css';

const Register = () => {
  const [role, setRole] = useState('client'); // 'client' or 'owner'
  const [name, setName] = useState('');
  const [lastName, setLastName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [cedula, setCedula] = useState('');
  
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const data = { 
        email, 
        password, 
        role,
        name: role === 'owner' ? name : undefined,
        lastName: role === 'owner' ? lastName : undefined,
        username: role === 'client' ? username : undefined,
        cedula: role === 'owner' ? cedula : undefined
      };
      
      const res = await axios.post('https://pint-dex-back.vercel.app/api/auth/register', data);
      login(res.data.token, res.data.user);
      
      if (role === 'owner') {
        navigate('/onboarding');
      } else {
        navigate('/');
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Error al registrarse');
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-logo">
        <img src="/assets/logos/Logo_Main_PintDex.svg" alt="PintDex" />
      </div>

      <div className="auth-tabs">
        <div 
          className={`tab ${role === 'client' ? 'active' : ''}`} 
          onClick={() => setRole('client')}
        >
          Usuario
        </div>
        <div 
          className={`tab ${role === 'owner' ? 'active' : ''}`} 
          onClick={() => setRole('owner')}
        >
          Dueño
        </div>
      </div>

      <form onSubmit={handleRegister} className="auth-form">
        <h2>Regístrate</h2>
        
        {role === 'client' ? (
          <>
            <input 
              type="text" 
              className="input-field" 
              placeholder="Username" 
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required 
            />
          </>
        ) : (
          <>
            <input 
              type="text" 
              className="input-field" 
              placeholder="Nombre" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              required 
            />
            <input 
              type="text" 
              className="input-field" 
              placeholder="Apellido" 
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              required 
            />
            <input 
              type="text" 
              className="input-field" 
              placeholder="Cédula" 
              value={cedula}
              onChange={(e) => setCedula(e.target.value)}
              required 
            />
          </>
        )}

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
        
        <button type="submit" className="btn-primary">Crear Cuenta</button>
      </form>

      <div className="auth-switch">
        <span>¿Ya tienes cuenta? <span onClick={() => navigate('/login')} className="accent-text">Inicia sesión</span></span>
      </div>
    </div>
  );
};

export default Register;
