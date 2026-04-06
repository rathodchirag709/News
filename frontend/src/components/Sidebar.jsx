import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/Sidebar.css';

function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();

  const menuItems = [
    { path: '/home', icon: '🏠', label:  'Home' },
    { path: '/dashboard', icon: '📊', label: 'Dashboard' },
    { path: '/analytics', icon: '📈', label: 'Analytics' },
    { path: '/upload', icon: '📤', label: 'Upload News' },
    { path: '/profile', icon: '👤', label: 'Profile' },
    { path: '/settings', icon:  '⚙️', label:  'Settings' },
  ];

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <div className="logo">
          <span className="logo-icon">🗞️</span>
          <h2>NewsSense AI</h2>
        </div>
      </div>

      <div className="sidebar-user">
        <div className="user-avatar">
          {user?.name?.charAt(0).toUpperCase() || user?.email?.charAt(0).toUpperCase()}
        </div>
        <div className="user-info">
          <h4>{user?.name || user?.email}</h4>
          <p>{user?.email}</p>
        </div>
      </div>

      <nav className="sidebar-nav">
        {menuItems. map((item) => (
          <button
            key={item.path}
            className={`nav-item ${isActive(item. path) ? 'active' : ''}`}
            onClick={() => navigate(item.path)}
          >
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-label">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        <button className="logout-btn" onClick={handleLogout}>
          <span className="nav-icon">🚪</span>
          <span className="nav-label">Logout</span>
        </button>
      </div>
    </div>
  );
}

export default Sidebar;