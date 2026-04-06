import React from 'react';
import { Outlet } from 'react-router-dom';
import ModernNavbar from './ModernNavbar';
import '../styles/Layout.css';

function Layout() {
  return (
    <div className="app-layout">
      <ModernNavbar />
      
      <main className="main-content">
        <Outlet />
      </main>
      
      {/* Optional: Add footer if needed */}
      {/* <footer className="app-footer">
        <p>© 2026 NewsSense AI. All rights reserved.</p>
      </footer> */}
    </div>
  );
}

export default Layout;