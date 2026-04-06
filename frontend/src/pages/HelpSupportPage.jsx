import React, { useState } from 'react';
import { useToast } from '../context/ToastContext';
import '../styles/HelpSupportPage.css';

function HelpSupportPage() {
  const { showToast } = useToast();
  const [activeTab, setActiveTab] = useState('faq');
  const [searchQuery, setSearchQuery] = useState('');
  const [openFAQ, setOpenFAQ] = useState(null);
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    type: 'support'
  });

  const faqs = [
    {
      id: 1,
      category: 'Getting Started',
      question: 'How does sentiment analysis work?',
      answer: 'Our AI-powered sentiment analysis uses advanced NLP models to analyze news articles and determine the emotional tone (positive, negative, or neutral). The system processes text through multiple layers including tokenization, contextual understanding, and emotion detection to provide accurate sentiment scores.'
    },
    {
      id: 2,
      category: 'Getting Started',
      question: 'How do I upload news articles?',
      answer: 'Navigate to the Upload page, click on "Choose File" or drag & drop your news article. Supported formats include TXT, PDF, DOC, and DOCX. You can also paste text directly into the text area. Click "Analyze" to start the sentiment analysis process.'
    },
    {
      id: 3,
      category: 'Features',
      question: 'What languages are supported?',
      answer: 'We currently support English and Hindi with 95%+ accuracy. Our multilingual NLP engine is continuously expanding to include more Indian and international languages.'
    },
    {
      id: 4,
      category: 'Features',
      question: 'Can I export my analytics reports?',
      answer: 'Yes! You can export reports in multiple formats including PDF, Excel, CSV, and JSON. Go to Analytics page, select your data, and click the Export button. You can customize the export format and date range.'
    },
    {
      id: 5,
      category: 'Accuracy',
      question: 'How accurate is the sentiment analysis?',
      answer: 'Our AI models achieve 95%+ accuracy on standard benchmarks. Accuracy may vary based on text quality, language complexity, and context. We continuously train our models on new data to improve performance.'
    },
    {
      id: 6,
      category: 'Accuracy',
      question: 'How can I improve analysis results?',
      answer: 'Ensure your text is clean and properly formatted. Remove excessive formatting, special characters, and irrelevant content. Longer, well-structured articles generally produce more accurate results. You can also provide context tags to help the AI understand domain-specific language.'
    },
    {
      id: 7,
      category: 'Account',
      question: 'How do I change my password?',
      answer: 'Go to Profile → Settings → Security. Click "Change Password", enter your current password and new password. Make sure your new password is at least 8 characters with a mix of letters, numbers, and symbols.'
    },
    {
      id: 8,
      category: 'Account',
      question: 'Can I share my analytics with my team?',
      answer: 'Yes! Click the Share button on any report or analysis. You can generate a shareable link, export data, or invite team members via email. Premium users get advanced collaboration features.'
    },
    {
      id: 9,
      category: 'Billing',
      question: 'What are the pricing plans?',
      answer: 'We offer Free, Pro, and Enterprise plans. Free plan includes 50 analyses/month. Pro plan offers unlimited analyses, advanced features, and priority support. Enterprise plan includes custom solutions and dedicated support.'
    },
    {
      id: 10,
      category: 'Technical',
      question: 'Is there an API available?',
      answer: 'Yes! We provide a RESTful API for developers. Access API documentation from the Help section. API includes endpoints for text analysis, batch processing, and real-time sentiment detection. Rate limits apply based on your plan.'
    }
  ];

  const tutorials = [
    {
      id: 1,
      title: 'Getting Started with NewsSense AI',
      duration: '5:30',
      thumbnail: '🎬',
      description: 'Learn the basics of using our sentiment analysis platform',
      views: '2.5K'
    },
    {
      id: 2,
      title: 'Advanced Analytics Dashboard',
      duration: '8:45',
      thumbnail: '📊',
      description: 'Explore powerful analytics and visualization tools',
      views: '1.8K'
    },
    {
      id: 3,
      title: 'Bulk Upload & Batch Processing',
      duration: '6:20',
      thumbnail: '📤',
      description: 'Process multiple articles efficiently',
      views: '1.2K'
    },
    {
      id: 4,
      title: 'Custom Reports & Export',
      duration: '7:15',
      thumbnail: '📋',
      description: 'Create and share professional reports',
      views: '950'
    }
  ];

  const shortcuts = [
    { keys: 'Ctrl + K', action: 'Open Search' },
    { keys: 'Ctrl + U', action: 'Upload News' },
    { keys: 'Ctrl + A', action: 'View Analytics' },
    { keys: 'Ctrl + N', action: 'New Analysis' },
    { keys: 'Ctrl + S', action: 'Save Report' },
    { keys: 'Ctrl + E', action: 'Export Data' },
    { keys: 'Esc', action: 'Close Modal' },
    { keys: 'Ctrl + H', action: 'Go Home' }
  ];

  const docs = [
    {
      category: 'User Guide',
      icon: '📖',
      color: '#667eea',
      items: [
        'Quick Start Guide',
        'Dashboard Overview',
        'Upload & Analysis',
        'Understanding Results',
        'Report Generation'
      ]
    },
    {
      category: 'API Documentation',
      icon: '🔌',
      color: '#43e97b',
      items: [
        'Authentication',
        'Text Analysis API',
        'Batch Processing',
        'Webhooks',
        'Rate Limits'
      ]
    },
    {
      category: 'Features',
      icon: '⚡',
      color: '#fa709a',
      items: [
        'Sentiment Detection',
        'Entity Recognition',
        'Topic Modeling',
        'Trend Analysis',
        'Custom Models'
      ]
    },
    {
      category: 'Best Practices',
      icon: '💡',
      color: '#feca57',
      items: [
        'Data Preparation',
        'Accuracy Tips',
        'Performance Optimization',
        'Security Guidelines',
        'Compliance'
      ]
    }
  ];

  const toggleFAQ = (id) => {
    setOpenFAQ(openFAQ === id ? null : id);
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (!contactForm.name || !contactForm.email || !contactForm.message) {
      showToast('❌ Please fill all required fields', 'error');
      return;
    }
    
    // Simulate form submission
    showToast('✅ Message sent successfully! We\'ll get back to you soon.', 'success');
    setContactForm({
      name: '',
      email: '',
      subject: '',
      message: '',
      type: 'support'
    });
  };

  const filteredFAQs = searchQuery 
    ? faqs.filter(faq => 
        faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
        faq.answer.toLowerCase().includes(searchQuery.toLowerCase()) ||
        faq.category.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : faqs;

  return (
    <div className="help-support-page">
      {/* Hero Section */}
      <div className="help-hero">
        <div className="help-hero-content">
          <h1>💬 Help & Support Center</h1>
          <p>Find answers, learn new features, and get support</p>
          
          <div className="help-search-bar">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Search for help articles, FAQs, tutorials..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="quick-links">
            <button onClick={() => setActiveTab('faq')}>
              <span>❓</span> FAQs
            </button>
            <button onClick={() => setActiveTab('docs')}>
              <span>📚</span> Documentation
            </button>
            <button onClick={() => setActiveTab('contact')}>
              <span>💬</span> Contact Us
            </button>
            <button onClick={() => setActiveTab('api')}>
              <span>🔌</span> API Docs
            </button>
          </div>
        </div>
      </div>

      <div className="help-container">
        {/* Navigation Tabs */}
        <div className="help-tabs">
          <button 
            className={`help-tab ${activeTab === 'faq' ? 'active' : ''}`}
            onClick={() => setActiveTab('faq')}
          >
            <span>❓</span> FAQs
          </button>
          <button 
            className={`help-tab ${activeTab === 'tutorials' ? 'active' : ''}`}
            onClick={() => setActiveTab('tutorials')}
          >
            <span>🎬</span> Tutorials
          </button>
          <button 
            className={`help-tab ${activeTab === 'docs' ? 'active' : ''}`}
            onClick={() => setActiveTab('docs')}
          >
            <span>📚</span> Documentation
          </button>
          <button 
            className={`help-tab ${activeTab === 'shortcuts' ? 'active' : ''}`}
            onClick={() => setActiveTab('shortcuts')}
          >
            <span>⌨️</span> Shortcuts
          </button>
          <button 
            className={`help-tab ${activeTab === 'contact' ? 'active' : ''}`}
            onClick={() => setActiveTab('contact')}
          >
            <span>💬</span> Contact
          </button>
          <button 
            className={`help-tab ${activeTab === 'api' ? 'active' : ''}`}
            onClick={() => setActiveTab('api')}
          >
            <span>🔌</span> API
          </button>
        </div>

        {/* Tab Content */}
        <div className="help-content">
          {/* FAQ Tab */}
          {activeTab === 'faq' && (
            <div className="faq-section">
              <h2>Frequently Asked Questions</h2>
              <p className="section-subtitle">Find quick answers to common questions</p>

              {filteredFAQs.length === 0 ? (
                <div className="no-results">
                  <span>🔍</span>
                  <p>No results found for "{searchQuery}"</p>
                </div>
              ) : (
                <div className="faq-list">
                  {filteredFAQs.map(faq => (
                    <div key={faq.id} className={`faq-item ${openFAQ === faq.id ? 'open' : ''}`}>
                      <div className="faq-header" onClick={() => toggleFAQ(faq.id)}>
                        <div className="faq-title">
                          <span className="faq-category">{faq.category}</span>
                          <h3>{faq.question}</h3>
                        </div>
                        <span className="faq-toggle">{openFAQ === faq.id ? '−' : '+'}</span>
                      </div>
                      {openFAQ === faq.id && (
                        <div className="faq-answer">
                          <p>{faq.answer}</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Tutorials Tab */}
          {activeTab === 'tutorials' && (
            <div className="tutorials-section">
              <h2>Video Tutorials</h2>
              <p className="section-subtitle">Learn by watching step-by-step guides</p>

              <div className="tutorials-grid">
                {tutorials.map(tutorial => (
                  <div key={tutorial.id} className="tutorial-card">
                    <div className="tutorial-thumbnail">
                      <span className="thumbnail-icon">{tutorial.thumbnail}</span>
                      <div className="play-overlay">
                        <span className="play-btn">▶️</span>
                      </div>
                      <span className="duration-badge">{tutorial.duration}</span>
                    </div>
                    <div className="tutorial-info">
                      <h3>{tutorial.title}</h3>
                      <p>{tutorial.description}</p>
                      <div className="tutorial-meta">
                        <span>👁️ {tutorial.views} views</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="youtube-cta">
                <h3>📺 Want More Tutorials?</h3>
                <p>Subscribe to our YouTube channel for weekly updates</p>
                <button className="cta-btn">
                  <span>🔔</span> Subscribe Now
                </button>
              </div>
            </div>
          )}

          {/* Documentation Tab */}
          {activeTab === 'docs' && (
            <div className="docs-section">
              <h2>Documentation</h2>
              <p className="section-subtitle">Comprehensive guides and references</p>

              <div className="docs-grid">
                {docs.map((doc, idx) => (
                  <div key={idx} className="doc-category" style={{ borderColor: doc.color }}>
                    <div className="doc-header" style={{ background: `${doc.color}15` }}>
                      <span className="doc-icon" style={{ color: doc.color }}>{doc.icon}</span>
                      <h3>{doc.category}</h3>
                    </div>
                    <ul className="doc-links">
                      {doc.items.map((item, i) => (
                        <li key={i}>
                          <a href="#" onClick={(e) => { e.preventDefault(); showToast('📄 Opening documentation...', 'info'); }}>
                            <span>📄</span> {item}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="docs-banner">
                <div className="banner-content">
                  <h3>🚀 Developer Resources</h3>
                  <p>Access code examples, SDKs, and integration guides</p>
                  <button className="banner-btn">Browse Resources</button>
                </div>
              </div>
            </div>
          )}

          {/* Keyboard Shortcuts Tab */}
          {activeTab === 'shortcuts' && (
            <div className="shortcuts-section">
              <h2>Keyboard Shortcuts</h2>
              <p className="section-subtitle">Work faster with these handy shortcuts</p>

              <div className="shortcuts-grid">
                {shortcuts.map((shortcut, idx) => (
                  <div key={idx} className="shortcut-item">
                    <kbd className="shortcut-keys">{shortcut.keys}</kbd>
                    <span className="shortcut-action">{shortcut.action}</span>
                  </div>
                ))}
              </div>

              <div className="shortcut-tip">
                <span className="tip-icon">💡</span>
                <div>
                  <strong>Pro Tip:</strong>
                  <p>Press <kbd>?</kbd> anywhere in the app to see available shortcuts</p>
                </div>
              </div>
            </div>
          )}

          {/* Contact Tab */}
          {activeTab === 'contact' && (
            <div className="contact-section">
              <div className="contact-grid">
                <div className="contact-form-wrapper">
                  <h2>Get in Touch</h2>
                  <p>We're here to help! Send us a message</p>

                  <form onSubmit={handleContactSubmit} className="contact-form">
                    <div className="form-row">
                      <div className="form-field">
                        <label>Name *</label>
                        <input
                          type="text"
                          value={contactForm.name}
                          onChange={(e) => setContactForm({...contactForm, name: e.target.value})}
                          placeholder="Your name"
                          required
                        />
                      </div>
                      <div className="form-field">
                        <label>Email *</label>
                        <input
                          type="email"
                          value={contactForm.email}
                          onChange={(e) => setContactForm({...contactForm, email: e.target.value})}
                          placeholder="your@email.com"
                          required
                        />
                      </div>
                    </div>

                    <div className="form-field">
                      <label>Type</label>
                      <select
                        value={contactForm.type}
                        onChange={(e) => setContactForm({...contactForm, type: e.target.value})}
                      >
                        <option value="support">Support Request</option>
                        <option value="bug">Bug Report</option>
                        <option value="feature">Feature Request</option>
                        <option value="feedback">General Feedback</option>
                      </select>
                    </div>

                    <div className="form-field">
                      <label>Subject</label>
                      <input
                        type="text"
                        value={contactForm.subject}
                        onChange={(e) => setContactForm({...contactForm, subject: e.target.value})}
                        placeholder="Brief subject line"
                      />
                    </div>

                    <div className="form-field">
                      <label>Message *</label>
                      <textarea
                        rows={6}
                        value={contactForm.message}
                        onChange={(e) => setContactForm({...contactForm, message: e.target.value})}
                        placeholder="Describe your issue or question in detail..."
                        required
                      />
                    </div>

                    <button type="submit" className="submit-btn">
                      <span>📧</span> Send Message
                    </button>
                  </form>
                </div>

                <div className="contact-info">
                  <div className="info-card">
                    <span className="info-icon">📧</span>
                    <h3>Email Support</h3>
                    <p>support@newssense.ai</p>
                    <span className="response-time">Response within 24 hours</span>
                  </div>

                  <div className="info-card">
                    <span className="info-icon">💬</span>
                    <h3>Live Chat</h3>
                    <p>Available Mon-Fri</p>
                    <span className="response-time">9 AM - 6 PM IST</span>
                    <button className="chat-btn">Start Chat</button>
                  </div>

                  <div className="info-card">
                    <span className="info-icon">🌐</span>
                    <h3>Community Forum</h3>
                    <p>Join discussions</p>
                    <span className="response-time">5,000+ members</span>
                    <button className="forum-btn">Visit Forum</button>
                  </div>

                  <div className="info-card">
                    <span className="info-icon">📞</span>
                    <h3>Phone Support</h3>
                    <p>+91 98765 43210</p>
                    <span className="response-time">Premium members only</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* API Documentation Tab */}
          {activeTab === 'api' && (
            <div className="api-section">
              <h2>API Documentation</h2>
              <p className="section-subtitle">Integrate NewsSense AI into your applications</p>

              <div className="api-intro">
                <div className="api-badge">
                  <span>🔌</span>
                  <strong>REST API v2.0</strong>
                </div>
                <p>Access powerful sentiment analysis through our RESTful API</p>
              </div>

              <div className="api-endpoints">
                <div className="endpoint-card">
                  <div className="endpoint-header">
                    <span className="method-badge post">POST</span>
                    <code>/api/analyze</code>
                  </div>
                  <p>Analyze sentiment of a single text</p>
                  <button className="endpoint-btn">View Details</button>
                </div>

                <div className="endpoint-card">
                  <div className="endpoint-header">
                    <span className="method-badge post">POST</span>
                    <code>/api/batch</code>
                  </div>
                  <p>Process multiple texts in batch</p>
                  <button className="endpoint-btn">View Details</button>
                </div>

                <div className="endpoint-card">
                  <div className="endpoint-header">
                    <span className="method-badge get">GET</span>
                    <code>/api/results/:id</code>
                  </div>
                  <p>Retrieve analysis results by ID</p>
                  <button className="endpoint-btn">View Details</button>
                </div>

                <div className="endpoint-card">
                  <div className="endpoint-header">
                    <span className="method-badge get">GET</span>
                    <code>/api/history</code>
                  </div>
                  <p>Get analysis history</p>
                  <button className="endpoint-btn">View Details</button>
                </div>
              </div>

              <div className="api-code-example">
                <h3>Quick Start Example</h3>
                <div className="code-block">
                  <pre>{`// Initialize API client
const NewsSenseAPI = require('newssense-sdk');
const client = new NewsSenseAPI('YOUR_API_KEY');

// Analyze sentiment
const result = await client.analyze({
  text: "Breaking news: Stock market hits all-time high!",
  language: "en"
});

console.log(result.sentiment); // "positive"
console.log(result.score);     // 0.92`}</pre>
                </div>
                <button className="copy-btn">📋 Copy Code</button>
              </div>

              <div className="api-features">
                <h3>API Features</h3>
                <div className="features-grid">
                  <div className="feature-item">
                    <span>⚡</span>
                    <strong>Fast Response</strong>
                    <p>&lt; 500ms average</p>
                  </div>
                  <div className="feature-item">
                    <span>🔒</span>
                    <strong>Secure</strong>
                    <p>OAuth 2.0 & API Keys</p>
                  </div>
                  <div className="feature-item">
                    <span>📊</span>
                    <strong>High Accuracy</strong>
                    <p>95%+ precision</p>
                  </div>
                  <div className="feature-item">
                    <span>🌐</span>
                    <strong>Multi-language</strong>
                    <p>10+ languages</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default HelpSupportPage;
