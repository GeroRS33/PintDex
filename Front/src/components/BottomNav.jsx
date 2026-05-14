import React, { useContext } from 'react';
import { NavLink } from 'react-router-dom';
import { Map, Trophy, Bookmark, User, Briefcase } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';
import '../styles/BottomNav.css';

const BottomNav = () => {
  const { user } = useContext(AuthContext);
  const isOwner = user?.role === 'owner';

  return (
    <nav className="bottom-nav">
      <NavLink to="/" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
        <Map size={24} />
        <span>Mapa</span>
      </NavLink>
      <NavLink to="/ranking" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
        <Trophy size={24} />
        <span>Ranking</span>
      </NavLink>
      
      {isOwner ? (
        <NavLink to="/my-business" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <div className="nav-icon-custom business"></div>
          <span>Mi negocio</span>
        </NavLink>
      ) : (
        <>
          <NavLink to="/favorites" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            <Bookmark size={24} />
            <span>Guardados</span>
          </NavLink>
          <NavLink to="/profile" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            <User size={24} />
            <span>Perfil</span>
          </NavLink>
        </>
      )}
    </nav>
  );
};

export default BottomNav;
