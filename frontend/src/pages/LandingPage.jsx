import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/LandingPage.css';

function LandingPage() {
  const navigate = useNavigate();
  const { user } = useAuth();

  // If user is logged in, redirect to home
  React.useEffect(() => {
    if (user) {
      navigate('/home');
    }
  }, [user, navigate]);

  const handleTryDemo = () => {
    navigate('/demo');
  };

  return (
    <div className="landing-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-badge">
            <span className="badge-icon">🤖</span>
            <span>AI-Powered Sentiment Analysis</span>
          </div>
          <h1 className="hero-title">
            Understand News Sentiment with
            <span className="gradient-text"> Dual AI Analysis</span>
          </h1>
          <p className="hero-subtitle">
            Analyze news articles instantly with our advanced TextBlob + VADER sentiment engine. 
            Get confidence scores, detailed insights, and beautiful visualizations.
          </p>
          <div className="hero-cta">
            <Link to="/register" className="cta-button primary">
              Get Started Free
              <span className="arrow">→</span>
            </Link>
            <button onClick={handleTryDemo} className="cta-button secondary">
              Try Demo
              <span className="demo-icon">⚡</span>
            </button>
          </div>
          <p className="hero-note">
            ✨ No credit card required • 🚀 Start analyzing in 30 seconds
          </p>
        </div>
        <div className="hero-visual">
          <div className="floating-card card-1">
            <div className="sentiment-badge positive">😊 Positive</div>
            <div className="score">Score: 0.87</div>
            <div className="confidence">Confidence: 92%</div>
          </div>
          <div className="floating-card card-2">
            <div className="sentiment-badge negative">😟 Negative</div>
            <div className="score">Score: -0.65</div>
            <div className="confidence">Confidence: 88%</div>
          </div>
          <div className="floating-card card-3">
            <div className="sentiment-badge neutral">😐 Neutral</div>
            <div className="score">Score: 0.12</div>
            <div className="confidence">Confidence: 75%</div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <h2 className="section-title">Why Choose NewsPepar?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">🎯</div>
            <h3>Dual AI Analysis</h3>
            <p>Combines TextBlob and VADER for unmatched accuracy in news sentiment detection</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📊</div>
            <h3>Confidence Scores</h3>
            <p>Know how reliable each analysis is with detailed confidence percentages</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">⚡</div>
            <h3>Lightning Fast</h3>
            <p>Get instant results with smart caching and optimized processing</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📈</div>
            <h3>Beautiful Analytics</h3>
            <p>Track trends with interactive charts and comprehensive dashboards</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📥</div>
            <h3>Export Reports</h3>
            <p>Download professional PDF, Excel, or CSV reports with one click</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🔒</div>
            <h3>Secure & Private</h3>
            <p>JWT authentication and encrypted data keep your analyses safe</p>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="how-it-works">
        <h2 className="section-title">How It Works</h2>
        <div className="steps-container">
          <div className="step">
            <div className="step-number">1</div>
            <h3>Input News Text</h3>
            <p>Paste any news article or enter text you want to analyze</p>
          </div>
          <div className="step-arrow">→</div>
          <div className="step">
            <div className="step-number">2</div>
            <h3>AI Processing</h3>
            <p>Our dual AI engine analyzes sentiment with TextBlob + VADER</p>
          </div>
          <div className="step-arrow">→</div>
          <div className="step">
            <div className="step-number">3</div>
            <h3>Get Insights</h3>
            <p>View sentiment, scores, confidence, and detailed breakdown</p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="stat-item">
          <div className="stat-number">95%</div>
          <div className="stat-label">Accuracy Rate</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">&lt;200ms</div>
          <div className="stat-label">Analysis Time</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">Dual AI</div>
          <div className="stat-label">Analysis Engine</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">Free</div>
          <div className="stat-label">To Get Started</div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <h2>Ready to Analyze News Sentiment?</h2>
        <p>Join thousands analyzing news with AI-powered precision</p>
        <div className="cta-buttons">
          <Link to="/register" className="cta-button primary large">
            Create Free Account
          </Link>
          <Link to="/login" className="cta-button secondary large">
            Sign In
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="landing-footer">
        <div className="footer-content">
          <div className="footer-brand">
            <h3>🗞️ NewsPepar</h3>
            <p>AI-Powered News Sentiment Analysis</p>
          </div>
          <div className="footer-links">
            <Link to="/help">Help & Support</Link>
            <a href="#features">Features</a>
            <a href="#how-it-works">How It Works</a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2026 NewsPepar. Made with ❤️ using React & Flask</p>
        </div>
      </footer>
    </div>
  );
}

export default LandingPage;
