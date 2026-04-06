import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import AdvancedSearch from './AdvancedSearch';
import '../styles/ModernNavbar.css';

function ModernNavbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showSearch, setShowSearch] = useState(false);

  const navItems = [
    { path: '/home', icon:  '🏠', label: 'Home' },
    { path: '/news', icon: '📰', label: 'All News' },
    { path: '/analytics', icon: '📈', label: 'Analytics' },
    { path: '/upload', icon:  '📤', label: 'Upload' },
  ];

  const notifications = [
    { id: 1, type: 'success', message: 'News analyzed successfully!', time: '2m ago' },
    { id:  2, type: 'info', message: 'New sentiment trend detected', time: '15m ago' },
    { id: 3, type: 'warning', message: '5 pending analyses', time: '1h ago' },
  ];

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleNavigate = (path) => {
    navigate(path);
    setShowUserMenu(false);
    setShowNotifications(false);
  };

  const closeDropdowns = () => {
    setShowUserMenu(false);
    setShowNotifications(false);
  };

  // Keyboard shortcut for search (Ctrl/Cmd + K)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e. metaKey) && e.key === 'k') {
        e.preventDefault();
        setShowSearch(true);
      }
      if (e.key === 'Escape') {
        setShowSearch(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <>
      <nav className="modern-navbar">
        <div className="navbar-container">
          {/* Logo */}
          <div className="navbar-logo" onClick={() => navigate('/home')}>
            <span className="logo-icon">🤖</span>
            <span className="logo-text">NewsSense AI</span>
          </div>

          {/* Navigation Items */}
          <div className="navbar-items">
            {navItems. map((item) => (
              <button
                key={item. path}
                className={`nav-item ${location.pathname === item.path ? 'active' :  ''}`}
                onClick={() => navigate(item.path)}
              >
                <span className="nav-icon">{item.icon}</span>
                <span className="nav-label">{item.label}</span>
              </button>
            ))}
          </div>

          {/* Right Side Actions */}
          <div className="navbar-actions">
            {/* Search Bar - Click to open Advanced Search */}
            <div className="search-box" onClick={() => setShowSearch(true)}>
              <span className="search-icon">🔍</span>
              <input
                type="text"
                placeholder="Search news..."
                readOnly
                style={{ cursor: 'pointer', background: 'transparent', border: 'none', outline: 'none', color: 'inherit', width: '100px' }}
              />
            </div>
            {/* Notification Bell */}
            <div className="notification-bell">
              <button className="notification-btn" onClick={() => { setShowNotifications(!showNotifications); setShowUserMenu(false); }}>
                <span className="bell-icon">🔔</span>
                {notifications.length > 0 && (
                  <span className="notification-badge">
                    {notifications.length}
                  </span>
                )}
              </button>

              {showNotifications && (
                <div className="notification-dropdown">
                  <div className="dropdown-header">
                    <h4>Notifications</h4>
                    <button className="mark-read-btn">Mark all as read</button>
                  </div>
                  <div className="notification-list">
                    {notifications.map((notif) => (
                      <div key={notif.id} className={`notification-item ${notif.type}`}>
                        <div className="notif-icon">
                          {notif.type === 'success' && '✅'}
                          {notif.type === 'info' && 'ℹ️'}
                          {notif.type === 'warning' && '⚠️'}
                        </div>
                        <div className="notif-content">
                          <p>{notif.message}</p>
                          <span className="notif-time">{notif.time}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="dropdown-footer">
                    <button>View All Notifications</button>
                  </div>
                </div>
              )}
            </div>

            {/* Theme Toggle Button */}
            <button className="icon-btn" onClick={toggleTheme} title="Toggle Theme">
              {theme === 'light' ? '🌙' : '☀️'}
            </button>

            {/* User Menu */}
            <div className="user-menu-container">
              <button
                className="user-avatar"
                onClick={() => {
                  setShowUserMenu(!showUserMenu);
                  setShowNotifications(false);
                }}
              >
                <img
                  src={`https://ui-avatars.com/api/?name=${user?.email || 'User'}&background=667eea&color=fff`}
                  alt="User"
                />
              </button>

              {showUserMenu && (
                <div className="user-dropdown">
                  <div className="user-info">
                    <img
                      src={`https://ui-avatars.com/api/?name=${user?.email || 'User'}&background=667eea&color=fff`}
                      alt="User"
                    />
                    <div>
                      <h4>{user?. email || 'User'}</h4>
                      <p>Premium Member</p>
                    </div>
                  </div>
                  <div className="dropdown-divider"></div>
                  
                  <button 
                    className="dropdown-item" 
                    onClick={() => handleNavigate('/profile')}
                  >
                    <span>👤</span> Profile
                  </button>
                  
                  <button 
                    className="dropdown-item"
                    onClick={() => handleNavigate('/dashboard')}
                  >
                    <span>📊</span> Dashboard
                  </button>
                  
                  <button 
                    className="dropdown-item"
                    onClick={() => handleNavigate('/analytics')}
                  >
                    <span>📈</span> Analytics
                  </button>

                  <button 
                    className="dropdown-item"
                    onClick={() => handleNavigate('/history')}
                  >
                    <span>📜</span> History
                  </button>
                  
                  <button 
                    className="dropdown-item"
                    onClick={toggleTheme}
                  >
                    <span>🎨</span> Theme:  {theme === 'light' ?  'Light' : 'Dark'}
                  </button>
                  
                  <button className="dropdown-item" onClick={() => handleNavigate('/help')}>
                    <span>❓</span> Help & Support
                  </button>
                  
                  <div className="dropdown-divider"></div>
                  
                  <button className="dropdown-item logout" onClick={handleLogout}>
                    <span>🚪</span> Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Backdrop to close dropdowns */}
      {(showUserMenu || showNotifications) && (
        <div className="navbar-backdrop" onClick={closeDropdowns}></div>
      )}

      {/* Advanced Search Modal */}
      <AdvancedSearch isOpen={showSearch} onClose={() => setShowSearch(false)} />
    </>
  );
}

export default ModernNavbar;