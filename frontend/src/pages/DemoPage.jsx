import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { analysisAPI, getErrorMessage } from '../services/api';
import '../styles/DemoPage.css';

function DemoPage() {
  const [text, setText] = useState('');
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const sampleTexts = [
    {
      title: 'Positive News',
      text: 'The economy shows remarkable growth with GDP expanding at 7.5% annually. Companies are hiring more employees, stock markets are reaching new highs, and consumer confidence is at an all-time high. Experts predict continued prosperity and innovation across all sectors.'
    },
    {
      title: 'Negative News',
      text: 'The climate crisis continues to worsen with devastating wildfires destroying thousands of acres. Rising temperatures have led to severe droughts affecting millions of people. Scientists warn that immediate action is needed to prevent catastrophic consequences for future generations.'
    },
    {
      title: 'Neutral News',
      text: 'The weather forecast for this week shows a mix of sun and clouds. Temperatures will remain moderate with occasional light rain expected in some areas. No major weather systems are anticipated, and conditions should remain relatively stable throughout the region.'
    }
  ];

  const handleAnalyze = async () => {
    if (!text.trim()) {
      setError('Please enter some text to analyze');
      return;
    }

    if (text.length < 20) {
      setError('Please enter at least 20 characters for accurate analysis');
      return;
    }

    setError('');
    setAnalyzing(true);
    setResult(null);

    try {
      const response = await analysisAPI.quickAnalyze({
        text: text,
        title: 'Demo Analysis'
      });
      
      setResult(response);
    } catch (err) {
      console.error('Analysis failed:', err);
      setError(getErrorMessage(err) || 'Failed to analyze text. Please try again.');
    } finally {
      setAnalyzing(false);
    }
  };

  const loadSample = (sample) => {
    setText(sample.text);
    setResult(null);
    setError('');
  };

  const getSentimentColor = (sentiment) => {
    if (!sentiment) return '#999';
    const s = sentiment.toLowerCase();
    if (s === 'positive') return '#43e97b';
    if (s === 'negative') return '#fa709a';
    return '#feca57';
  };

  const getSentimentEmoji = (sentiment) => {
    if (!sentiment) return '😐';
    const s = sentiment.toLowerCase();
    if (s === 'positive') return '😊';
    if (s === 'negative') return '😟';
    return '😐';
  };

  return (
    <div className="demo-page">
      <div className="demo-header">
        <Link to="/" className="back-button">← Back to Home</Link>
        <h1>🚀 Try Sentiment Analysis - Free Demo</h1>
        <p>Experience our dual AI sentiment analysis without creating an account</p>
      </div>

      <div className="demo-container">
        <div className="demo-input-section">
          <div className="sample-texts">
            <h3>Quick Samples:</h3>
            <div className="sample-buttons">
              {sampleTexts.map((sample, idx) => (
                <button 
                  key={idx}
                  onClick={() => loadSample(sample)}
                  className="sample-button"
                >
                  {sample.title}
                </button>
              ))}
            </div>
          </div>

          <div className="text-input-area">
            <label htmlFor="demo-text">Enter News Text or Article:</label>
            <textarea
              id="demo-text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Paste any news article or text here... (minimum 20 characters)"
              rows={12}
              maxLength={5000}
            />
            <div className="input-meta">
              <span className="char-count">{text.length} / 5000 characters</span>
              {text.length > 0 && text.length < 20 && (
                <span className="warning-text">Need at least 20 characters</span>
              )}
            </div>
          </div>

          <button 
            onClick={handleAnalyze}
            disabled={analyzing || !text.trim() || text.length < 20}
            className="analyze-button"
          >
            {analyzing ? (
              <>
                <span className="spinner"></span>
                Analyzing with Dual AI...
              </>
            ) : (
              <>
                🤖 Analyze Sentiment
              </>
            )}
          </button>

          {error && (
            <div className="error-message">
              ❌ {error}
            </div>
          )}
        </div>

        <div className="demo-result-section">
          {result ? (
            <div className="result-card">
              <div className="result-header">
                <h2>Analysis Results</h2>
                <div 
                  className="sentiment-badge-large"
                  style={{ background: getSentimentColor(result.sentiment) + '22', color: getSentimentColor(result.sentiment) }}
                >
                  <span className="sentiment-emoji">{getSentimentEmoji(result.sentiment)}</span>
                  <span className="sentiment-text">{result.sentiment || 'Unknown'}</span>
                </div>
              </div>

              <div className="result-metrics">
                <div className="metric-card">
                  <div className="metric-label">Overall Score</div>
                  <div className="metric-value" style={{ color: getSentimentColor(result.sentiment) }}>
                    {result.score?.toFixed(3) || '0.000'}
                  </div>
                  <div className="metric-range">-1.0 (Very Negative) to +1.0 (Very Positive)</div>
                </div>

                <div className="metric-card">
                  <div className="metric-label">Confidence</div>
                  <div className="metric-value">
                    {result.confidence || 0}%
                  </div>
                  <div className="confidence-bar">
                    <div 
                      className="confidence-fill"
                      style={{ width: `${result.confidence || 0}%`, background: getSentimentColor(result.sentiment) }}
                    ></div>
                  </div>
                </div>

                <div className="metric-card">
                  <div className="metric-label">Label</div>
                  <div className="metric-value" style={{ fontSize: '1.5rem', textTransform: 'capitalize' }}>
                    {result.label || result.sentiment || 'Neutral'}
                  </div>
                  <div className="metric-range">AI-determined classification</div>
                </div>
              </div>

              <div className="result-info">
                <div className="info-badge">
                  <span className="info-icon">🤖</span>
                  <span>Analyzed using TextBlob + VADER Dual AI</span>
                </div>
                <div className="info-badge">
                  <span className="info-icon">⚡</span>
                  <span>Analysis completed in &lt;200ms</span>
                </div>
              </div>

              <div className="demo-cta">
                <p className="cta-text">Want to save this analysis and track your history?</p>
                <Link to="/register" className="cta-button">
                  Create Free Account →
                </Link>
              </div>
            </div>
          ) : (
            <div className="result-placeholder">
              <div className="placeholder-icon">📊</div>
              <h3>Ready to Analyze</h3>
              <p>Enter text on the left and click "Analyze Sentiment" to see results here</p>
              <div className="placeholder-features">
                <div className="feature-item">✅ Dual AI Analysis (TextBlob + VADER)</div>
                <div className="feature-item">✅ Confidence Scores</div>
                <div className="feature-item">✅ Instant Results</div>
                <div className="feature-item">✅ No Sign-up Required</div>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="demo-limitations">
        <h3>🎯 Demo Limitations</h3>
        <div className="limitations-grid">
          <div className="limitation-card">
            <div className="limit-icon">🔒</div>
            <div className="limit-text">Results are not saved</div>
          </div>
          <div className="limitation-card">
            <div className="limit-icon">📊</div>
            <div className="limit-text">No history tracking</div>
          </div>
          <div className="limitation-card">
            <div className="limit-icon">📥</div>
            <div className="limit-text">Cannot export reports</div>
          </div>
          <div className="limitation-card">
            <div className="limit-icon">📈</div>
            <div className="limit-text">No analytics dashboard</div>
          </div>
        </div>
        <div className="upgrade-prompt">
          <p>Create a free account to unlock all features!</p>
          <Link to="/register" className="upgrade-button">Get Full Access →</Link>
        </div>
      </div>
    </div>
  );
}

export default DemoPage;
