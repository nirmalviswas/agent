import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="nav-header">
      <div className="container nav-content">
        <NavLink to="/" className="brand-text" style={{ color: 'inherit', textDecoration: 'none' }}>
          RBI FRBM State Debt Analytics
        </NavLink>
        
        <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
          <NavLink to="/" className={({ isActive }) => isActive ? "text-accent" : ""} style={{ color: 'inherit', textDecoration: 'none', fontWeight: 500 }}>Home</NavLink>
          <NavLink to="/chat" className={({ isActive }) => isActive ? "text-accent" : ""} style={{ color: 'inherit', textDecoration: 'none', fontWeight: 500 }}>Ask the Bot</NavLink>
          <NavLink to="/explore" className={({ isActive }) => isActive ? "text-accent" : ""} style={{ color: 'inherit', textDecoration: 'none', fontWeight: 500 }}>Explore Data</NavLink>
          <NavLink to="/about" className={({ isActive }) => isActive ? "text-accent" : ""} style={{ color: 'inherit', textDecoration: 'none', fontWeight: 500 }}>About</NavLink>
          
          {isAuthenticated ? (
            <div style={{ display: 'flex', gap: '15px', alignItems: 'center', marginLeft: '10px' }}>
              <span style={{ fontSize: '0.85rem', opacity: 0.8 }}>Hi, {user.username}</span>
              <button onClick={handleLogout} className="btn btn-outline" style={{ padding: '6px 12px', fontSize: '0.8rem', color: 'white', borderColor: 'rgba(255,255,255,0.3)' }}>Logout</button>
            </div>
          ) : (
            <NavLink to="/login" className="btn btn-accent" style={{ padding: '6px 16px', textDecoration: 'none' }}>Login</NavLink>
          )}
        </div>
      </div>
    </nav>
  );
};
