import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import AIChatbot from '../components/AIChatbot';

function HomePage() {
  const navigate = useNavigate();
  const { theme } = useTheme();

  return (
    <div style={{ 
      width: '100%', 
      background: theme === 'dark' ? '#1a1a2e' : '#f5f7fa',
      minHeight: '100vh',
      margin: 0,
      padding:  0,
      overflowX: 'hidden',
      transition: 'background 0.3s ease'
    }}>
      {/* Hero Section */}
      <section style={{
        padding: '100px 40px 80px',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Decorative circles */}
        <div style={{
          position: 'absolute',
          top: '-100px',
          right: '-100px',
          width: '400px',
          height: '400px',
          background: 'rgba(255, 255, 255, 0.1)',
          borderRadius: '50%',
          filter: 'blur(60px)'
        }}></div>
        <div style={{
          position: 'absolute',
          bottom: '-150px',
          left: '-150px',
          width: '500px',
          height: '500px',
          background: 'rgba(255, 255, 255, 0.1)',
          borderRadius: '50%',
          filter: 'blur(80px)'
        }}></div>

        <div style={{ position: 'relative', zIndex:  1 }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '12px 24px',
            background: 'rgba(255, 255, 255, 0.2)',
            borderRadius: '50px',
            fontSize: '0.95rem',
            fontWeight: 600,
            marginBottom: '30px',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255, 255, 255, 0.3)'
          }}>
            <span style={{ fontSize: '1.3rem' }}>✨</span>
            <span>Powered by Advanced AI</span>
          </div>

          <h1 style={{
			fontSize:  '4.5rem',
            fontWeight:  900,
            margin: '0 0 30px 0',
            lineHeight: 1.1,
            textShadow: '0 4px 20px rgba(0, 0, 0, 0.2)'
          }}>
            AI-Powered<br />
            News Sentiment<br />
            Analysis
          </h1>

          <p style={{
            fontSize: '1.4rem',
            maxWidth: '750px',
            margin: '0 auto 50px',
            lineHeight: 1.8,
            opacity: 0.95,
            fontWeight: 400
          }}>
            Analyze news sentiment in real-time with advanced machine learning.  
            Support for Hindi, English, and multiple languages with 95%+ accuracy.
          </p>

          <div style={{ 
            display: 'flex', 
            gap: '20px', 
            justifyContent: 'center', 
            flexWrap: 'wrap',
            marginBottom: '50px'
          }}>
            <button
              style={{
                padding: '18px 36px',
                fontSize: '1.15rem',
                fontWeight: 700,
                border: 'none',
                borderRadius: '15px',
                cursor: 'pointer',
                background: 'white',
                color: '#667eea',
                boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-3px)';
                e.target.style.boxShadow = '0 15px 40px rgba(0, 0, 0, 0.25)';
              }}
              onMouseLeave={(e) => {
                e.target.style. transform = 'translateY(0)';
                e.target. style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.2)';
              }}
              onClick={() => navigate('/analytics')}
            >
              <span style={{ fontSize: '1.3rem' }}>📊</span>
              View Analytics
            </button>

            <button
              style={{
                padding: '18px 36px',
                fontSize: '1.15rem',
                fontWeight: 700,
                border:  '2px solid white',
                borderRadius: '15px',
                cursor: 'pointer',
                background: 'rgba(255, 255, 255, 0.15)',
                color: 'white',
                backdropFilter: 'blur(10px)',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.target. style.background = 'rgba(255, 255, 255, 0.25)';
                e.target. style.transform = 'translateY(-3px)';
              }}
              onMouseLeave={(e) => {
                e.target.style. background = 'rgba(255, 255, 255, 0.15)';
                e. target.style.transform = 'translateY(0)';
              }}
              onClick={() => navigate('/upload')}
            >
              <span style={{ fontSize: '1.3rem' }}>📤</span>
              Analyze News
            </button>
          </div>

          {/* Quick Features */}
          <div style={{
            display: 'flex',
            gap: '40px',
            justifyContent: 'center',
            flexWrap: 'wrap'
          }}>
            {[
              { icon: '⚡', text: 'Instant Results' },
              { icon: '🌍', text: '5+ Languages' },
              { icon: '🎯', text: '95% Accuracy' }
            ].map((item, idx) => (
              <div key={idx} style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '12px', 
                fontWeight: 600,
                fontSize: '1.05rem',
                padding: '10px 20px',
                background: 'rgba(255, 255, 255, 0.1)',
                borderRadius: '50px',
                backdropFilter: 'blur(10px)'
              }}>
                <span style={{ fontSize: '1.6rem' }}>{item.icon}</span>
                <span>{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section style={{ 
        padding: '80px 40px', 
        background: theme === 'dark' ? '#16213e' : 'white',
        boxShadow: '0 -4px 20px rgba(0, 0, 0, 0.05)',
        transition: 'background 0.3s ease'
      }}>
        <div style={{
          maxWidth: '1300px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '35px'
        }}>
          {[
            { icon: '📰', value: '10K+', label: 'News Analyzed', color: '#667eea' },
            { icon: '🎯', value: '95%', label: 'Accuracy', color:  '#43e97b' },
            { icon: '🌐', value: '5+', label: 'Languages', color: '#f093fb' },
            { icon: '👥', value: '1000+', label: 'Active Users', color: '#feca57' }
          ].map((stat, index) => (
            <div key={index} style={{
              textAlign: 'center',
              padding: '45px 30px',
              background: theme === 'dark' 
                ? `linear-gradient(135deg, ${stat.color}25 0%, ${stat.color}10 100%)`
                : `linear-gradient(135deg, ${stat.color}15 0%, ${stat.color}05 100%)`,
              borderRadius: '25px',
              transition: 'all 0.3s ease',
              border: `2px solid ${stat.color}30`,
              cursor: 'pointer'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-8px)';
              e.currentTarget.style.boxShadow = `0 15px 40px ${stat.color}30`;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style. transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}
            >
              <div style={{ fontSize: '3.5rem', marginBottom: '20px' }}>{stat.icon}</div>
              <h2 style={{ 
                fontSize: '3.5rem', 
                fontWeight:  900, 
                color: stat.color, 
                margin: '0 0 12px 0',
                textShadow: `0 2px 10px ${stat.color}40`
              }}>
                {stat.value}
              </h2>
              <p style={{ 
                fontSize: '1.2rem', 
                color: theme === 'dark' ? '#b0b0b0' : '#666',
                fontWeight: 600, 
                margin: 0,
                transition: 'color 0.3s ease'
              }}>
                {stat. label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section style={{ 
        padding: '100px 40px', 
        background: theme === 'dark' 
          ? 'linear-gradient(180deg, #1a1a2e 0%, #16213e 100%)'
          : 'linear-gradient(180deg, #f5f7fa 0%, #e8ecf3 100%)',
        transition: 'background 0.3s ease'
      }}>
        <div style={{ textAlign: 'center', marginBottom: '70px' }}>
          <h2 style={{ 
            fontSize: '3.5rem', 
            fontWeight: 900, 
            color: theme === 'dark' ? '#fff' : '#333',
            margin: '0 0 20px 0',
            background: 'linear-gradient(135deg, #667eea, #764ba2)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            transition: 'color 0.3s ease'
          }}>
            Powerful Features
          </h2>
          <p style={{ 
            fontSize: '1.3rem', 
            color: theme === 'dark' ? '#b0b0b0' : '#666',
            margin: 0, 
            maxWidth: '600px', 
            marginLeft: 'auto', 
            marginRight: 'auto',
            transition: 'color 0.3s ease'
          }}>
            Everything you need to analyze news sentiment effectively
          </p>
        </div>

        <div style={{
          maxWidth: '1300px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '35px'
        }}>
          {[
            { icon: '🤖', title: 'AI-Powered Analysis', desc: 'Advanced ML algorithms analyze sentiment patterns', color: '#667eea' },
            { icon: '🌍', title: 'Multi-Language Support', desc: 'Hindi, English & 3 more Indian languages', color: '#f093fb' },
            { icon: '🧠', title: 'Smart Insights', desc: 'Key highlights, topics, and sentiment drivers', color: '#7c3aed' },
            { icon:  '⚡', title: 'Real-Time Processing', desc: 'Instant sentiment analysis results', color: '#43e97b' },
            { icon: '🔒', title: 'Secure & Private', desc: 'End-to-end encrypted data protection', color: '#fa709a' },
            { icon: '📱', title: 'Fully Responsive', desc: 'Works on desktop, tablet, and mobile', color: '#feca57' }
          ]. map((feature, index) => (
            <div key={index} style={{
              background: theme === 'dark' ?  '#0f3460' : 'white',
              padding: '45px',
              borderRadius: '25px',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              boxShadow: theme === 'dark' 
                ? '0 8px 25px rgba(0, 0, 0, 0.3)'
                : '0 8px 25px rgba(0, 0, 0, 0.08)',
              border: theme === 'dark' ?  '1px solid rgba(255, 255, 255, 0.1)' : '1px solid rgba(0, 0, 0, 0.05)'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style. transform = 'translateY(-10px)';
              e.currentTarget.style.boxShadow = `0 20px 50px ${feature.color}30`;
            }}
            onMouseLeave={(e) => {
              e.currentTarget. style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = theme === 'dark' 
                ? '0 8px 25px rgba(0, 0, 0, 0.3)'
                : '0 8px 25px rgba(0, 0, 0, 0.08)';
            }}
            >
              <div style={{
                width: '90px',
                height: '90px',
                borderRadius: '50%',
                background: `linear-gradient(135deg, ${feature.color}, ${feature.color}cc)`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
				fontSize: '2.8rem',
                marginBottom: '28px',
                boxShadow: `0 8px 25px ${feature.color}40`
              }}>
                {feature.icon}
              </div>
              <h3 style={{ 
                fontSize: '1.6rem', 
                color: theme === 'dark' ?  '#fff' : '#333',
                margin: '0 0 15px 0', 
                fontWeight: 700,
                transition: 'color 0.3s ease'
              }}>
                {feature.title}
              </h3>
              <p style={{ 
                color: theme === 'dark' ?  '#b0b0b0' : '#666',
                lineHeight: 1.8, 
                margin: 0, 
                fontSize: '1.05rem',
                transition: 'color 0.3s ease'
              }}>
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section style={{
        padding: '120px 40px',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        textAlign: 'center',
        color: 'white',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Decorative elements */}
        <div style={{
          position: 'absolute',
          top: '-50px',
          left: '10%',
          width: '300px',
          height: '300px',
          background: 'rgba(255, 255, 255, 0.1)',
          borderRadius: '50%',
          filter: 'blur(60px)'
        }}></div>
        <div style={{
          position:  'absolute',
          bottom:  '-50px',
          right:  '10%',
          width:  '350px',
          height:  '350px',
          background:  'rgba(255, 255, 255, 0.1)',
          borderRadius: '50%',
          filter: 'blur(70px)'
        }}></div>

        <div style={{ position: 'relative', zIndex: 1 }}>
          <h2 style={{ 
            fontSize: '3.5rem', 
            fontWeight: 900, 
            margin: '0 0 25px 0',
            textShadow: '0 4px 20px rgba(0, 0, 0, 0.2)'
          }}>
            Ready to Analyze News?
          </h2>
          <p style={{ 
            fontSize: '1.4rem', 
            margin: '0 0 50px 0', 
            opacity: 0.95,
            maxWidth: '700px',
            marginLeft: 'auto',
            marginRight: 'auto'
          }}>
            Start analyzing news sentiment with AI-powered tools and get instant insights
          </p>
          <button
            style={{
              padding: '22px 55px',
              fontSize: '1.35rem',
              fontWeight: 700,
              border: 'none',
              borderRadius: '15px',
              cursor: 'pointer',
              background: 'white',
              color: '#667eea',
              boxShadow: '0 10px 30px rgba(0, 0, 0, 0.25)',
              display: 'inline-flex',
              alignItems:  'center',
              gap:  '12px',
              transition:  'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = 'translateY(-5px) scale(1.05)';
              e.target.style.boxShadow = '0 15px 40px rgba(0, 0, 0, 0.3)';
            }}
            onMouseLeave={(e) => {
              e.target. style.transform = 'translateY(0) scale(1)';
              e.target.style. boxShadow = '0 10px 30px rgba(0, 0, 0, 0.25)';
            }}
            onClick={() => navigate('/upload')}
          >
            <span style={{ fontSize: '1.5rem' }}>🚀</span>
            Get Started Now
          </button>
        </div>
      </section>

      {/* AI Chatbot */}
      <AIChatbot />
    </div>
  );
}

export default HomePage;