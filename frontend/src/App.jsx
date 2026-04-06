import React, { useEffect, useState, lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import Layout from './components/Layout';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import HomePage from './pages/HomePage';
import LandingPage from './pages/LandingPage';
import DemoPage from './pages/DemoPage';
import './App.css';
import './styles/themes.css';

// Lazy load heavy components
const AllNewsPage = lazy(() => import('./pages/AllNewsPage'));
const NewsDetailPage = lazy(() => import('./pages/NewsDetailPage'));
const AnalyticsPage = lazy(() => import('./pages/AnalyticsPage'));
const UploadNewsPage = lazy(() => import('./pages/UploadNewsPage'));
const ProfilePage = lazy(() => import('./pages/ProfilePage'));
const EditProfilePage = lazy(() => import('./pages/EditProfilePage'));
const HistoryPage = lazy(() => import('./pages/HistoryPage'));
const ComparisonPage = lazy(() => import('./pages/ComparisonPage'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const SettingsPage = lazy(() => import('./pages/SettingsPage'));
const HelpSupportPage = lazy(() => import('./pages/HelpSupportPage'));

// Loading component
function PageLoader() {
  return (
    <div className="loading-screen" style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      height: '100vh',
      flexDirection: 'column',
      gap: '20px'
    }}>
      <div className="spinner" style={{
        border: '4px solid #f3f3f3',
        borderTop: '4px solid #667eea',
        borderRadius: '50%',
        width: '50px',
        height: '50px',
        animation: 'spin 1s linear infinite'
      }}></div>
      <p style={{fontSize: '1.1rem', color: '#667eea'}}>Loading...</p>
    </div>
  );
}

// Protected Route Component
function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="spinner"></div>
        <p>Loading...</p>
      </div>
    );
  }

  return user ? children :  <Navigate to="/login" />;
}

// Public Route Component
function PublicRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="spinner"></div>
        <p>Loading...</p>
      </div>
    );
  }

  return user ? <Navigate to="/home" /> : children;
}

function App() {
  const [showShortcuts, setShowShortcuts] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      // Ctrl+S: Save (prevent default)
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
        e.preventDefault();
        alert('सेव किया गया! (Demo)');
      }
      // Ctrl+Z: Undo
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
        e.preventDefault();
        alert('अनडू किया गया! (Demo)');
      }
      // Ctrl+Y: Redo
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'y') {
        e.preventDefault();
        alert('रीडू किया गया! (Demo)');
      }
      // Ctrl+P: Print
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'p') {
        e.preventDefault();
        window.print();
      }
      // F1 या ? : Show shortcuts help
      if (e.key === 'F1' || (e.shiftKey && e.key === '?')) {
        e.preventDefault();
        setShowShortcuts((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <>
      <Router>
        <ThemeProvider>
          <AuthProvider>
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<LandingPage />} />
              <Route path="/demo" element={<DemoPage />} />
              <Route 
                path="/login" 
                element={
                  <PublicRoute>
                    <LoginPage />
                  </PublicRoute>
                } 
              />
              <Route 
                path="/register" 
                element={
                  <PublicRoute>
                    <RegisterPage />
                  </PublicRoute>
                } 
              />
              {/* Protected Routes with Layout */}
              <Route
                element={
                  <ProtectedRoute>
                    <Layout />
                  </ProtectedRoute>
                }
              >
                <Route path="/home" element={<HomePage />} />
                <Route path="/dashboard" element={<Suspense fallback={<PageLoader />}><Dashboard /></Suspense>} />
                <Route path="/news" element={<Suspense fallback={<PageLoader />}><AllNewsPage /></Suspense>} />
                <Route path="/analytics" element={<Suspense fallback={<PageLoader />}><AnalyticsPage /></Suspense>} />
                <Route path="/upload" element={<Suspense fallback={<PageLoader />}><UploadNewsPage /></Suspense>} />
                <Route path="/profile" element={<Suspense fallback={<PageLoader />}><ProfilePage /></Suspense>} />
                <Route path="/profile/edit" element={<Suspense fallback={<PageLoader />}><EditProfilePage /></Suspense>} />
                <Route path="/history" element={<Suspense fallback={<PageLoader />}><HistoryPage /></Suspense>} />
                <Route path="/settings" element={<Suspense fallback={<PageLoader />}><SettingsPage /></Suspense>} />
                <Route path="/help" element={<Suspense fallback={<PageLoader />}><HelpSupportPage /></Suspense>} />
                <Route path="/compare" element={<Suspense fallback={<PageLoader />}><ComparisonPage /></Suspense>} />
                <Route path="/compare/:id1/:id2" element={<Suspense fallback={<PageLoader />}><ComparisonPage /></Suspense>} />
                <Route path="/news/:id" element={<Suspense fallback={<PageLoader />}><NewsDetailPage /></Suspense>} />
              </Route>
              {/* Catch all - redirect to login */}
              <Route path="*" element={<Navigate to="/login" />} />
            </Routes>
          </AuthProvider>
        </ThemeProvider>
      </Router>
      {/* Shortcuts Help Dialog */}
      {showShortcuts && (
        <div style={{
          position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh',
          background: 'rgba(0,0,0,0.4)', zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center'
        }} onClick={() => setShowShortcuts(false)}>
          <div style={{ background: 'white', color: '#222', borderRadius: 12, padding: 32, minWidth: 320, boxShadow: '0 8px 32px rgba(0,0,0,0.2)', position: 'relative' }} onClick={e => e.stopPropagation()}>
            <h2 style={{marginTop:0}}>⌨️ कीबोर्ड शॉर्टकट्स</h2>
            <ul style={{fontSize:'1.1rem',lineHeight:2}}>
              <li><b>Ctrl+S</b> — सेव</li>
              <li><b>Ctrl+Z</b> — अनडू</li>
              <li><b>Ctrl+Y</b> — रीडू</li>
              <li><b>Ctrl+P</b> — प्रिंट</li>
              <li><b>F1</b> या <b>Shift+?</b> — शॉर्टकट्स हेल्प</li>
            </ul>
            <button style={{position:'absolute',top:10,right:16,fontSize:'1.5rem',background:'none',border:'none',cursor:'pointer'}} onClick={()=>setShowShortcuts(false)}>✖</button>
          </div>
        </div>
      )}
    </>
  );
}

export default App;