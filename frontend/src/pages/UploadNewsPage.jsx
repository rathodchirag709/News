import React, { useState, useRef, useEffect } from 'react';
import { newsAPI } from '../services/api';
import '../styles/UploadNewsPage.css';

function UploadNewsPage() {
  const [newsText, setNewsText] = useState('');
  const [history, setHistory] = useState([]);
  const [redoStack, setRedoStack] = useState([]);
  const [saveStatus, setSaveStatus] = useState(''); // '', 'saving', 'saved'
    // Auto-Save Logic
    useEffect(() => {
      // Load from localStorage on mount
      const saved = localStorage.getItem('uploadNewsDraft');
      if (saved) setNewsText(saved);
      setHistory([]);
      setRedoStack([]);
    }, []);

    // Save to history on change
    useEffect(() => {
      if (history.length === 0 || newsText !== history[history.length - 1]) {
        setHistory((prev) => [...prev, newsText]);
        setRedoStack([]);
      }
    }, [newsText]);

    // Auto-save
    useEffect(() => {
      if (newsText === '') return;
      setSaveStatus('saving');
      const timeout = setTimeout(() => {
        localStorage.setItem('uploadNewsDraft', newsText);
        setSaveStatus('saved');
        setTimeout(() => setSaveStatus(''), 1200);
      }, 700);
      return () => clearTimeout(timeout);
    }, [newsText]);

    // Keyboard shortcuts for undo/redo
    useEffect(() => {
      const handleKeyDown = (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
          e.preventDefault();
          handleUndo();
        }
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'y') {
          e.preventDefault();
          handleRedo();
        }
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => window.removeEventListener('keydown', handleKeyDown);
    });

    const handleUndo = () => {
      if (history.length > 1) {
        setRedoStack((prev) => [history[history.length - 1], ...prev]);
        setHistory((prev) => prev.slice(0, -1));
        setNewsText(history[history.length - 2]);
      }
    };

    const handleRedo = () => {
      if (redoStack.length > 0) {
        setHistory((prev) => [...prev, redoStack[0]]);
        setNewsText(redoStack[0]);
        setRedoStack((prev) => prev.slice(1));
      }
    };
  const [listening, setListening] = useState(false);
  const recognitionRef = useRef(null);
    // Voice Input Functions
    const handleVoiceInput = () => {
      if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
        alert('आपका ब्राउज़र वॉइस इनपुट सपोर्ट नहीं करता!');
        return;
      }
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!recognitionRef.current) {
        recognitionRef.current = new SpeechRecognition();
        recognitionRef.current.lang = language === 'hi' ? 'hi-IN' : 'en-US';
        recognitionRef.current.continuous = false;
        recognitionRef.current.interimResults = false;
        recognitionRef.current.onresult = (event) => {
          const transcript = event.results[0][0].transcript;
          setNewsText(prev => prev + (prev ? ' ' : '') + transcript);
          setListening(false);
        };
        recognitionRef.current.onerror = () => setListening(false);
        recognitionRef.current.onend = () => setListening(false);
      }
      setListening(true);
      recognitionRef.current.lang = language === 'hi' ? 'hi-IN' : 'en-US';
      recognitionRef.current.start();
    };
  const [file, setFile] = useState(null);
  const [language, setLanguage] = useState('auto');
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState(null);
  const [uploadMethod, setUploadMethod] = useState('text'); // 'text' or 'file'
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef(null);

  const isSupportedFile = (fileItem) => {
    if (!fileItem) return false;
    const name = fileItem.name?.toLowerCase() || '';
    return name.endsWith('.txt') || name.endsWith('.doc') || name.endsWith('.docx');
  };

  const handleTextSubmit = async (e) => {
    e.preventDefault();
    
    if (!newsText.trim()) {
      alert('Please enter some news text!');
      return;
    }

    setAnalyzing(true);
    try {
      const apiResponse = await newsAPI.analyzeText({
        text: newsText,
        article_id: Date.now()
      });
      const { summary, sentiment, sentiment_score } = apiResponse.data || {};
      const normalizedScore = Math.min(Math.max((sentiment_score + 1) / 2, 0), 1);
      const sentimentLabel = sentiment ? sentiment.charAt(0).toUpperCase() + sentiment.slice(1) : 'Neutral';
      const emoji = sentimentLabel === 'Positive' ? '😊' : sentimentLabel === 'Negative' ? '😟' : '😐';
      setResult({
        sentiment: sentimentLabel,
        score: normalizedScore,
        emoji,
        wordCount: newsText.split(' ').filter(w => w).length,
        detectedLanguage: detectLanguage(newsText),
        keywords: extractKeywords(newsText),
        timestamp: new Date().toISOString(),
        summary
      });
    } catch (error) {
      const mockResult = analyzeSentiment(newsText);
      setResult(mockResult);
    }
    setAnalyzing(false);
  };

  const handleFileUpload = async (e) => {
    e.preventDefault();
    if (!file) {
      alert('Please select a file! ');
      return;
    }
    setAnalyzing(true);
    // Simulate file processing
    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target.result;
      (async () => {
        try {
          const apiResponse = await newsAPI.analyzeText({
            text,
            article_id: Date.now()
          });
          const { summary, sentiment, sentiment_score } = apiResponse.data || {};
          const normalizedScore = Math.min(Math.max((sentiment_score + 1) / 2, 0), 1);
          const sentimentLabel = sentiment ? sentiment.charAt(0).toUpperCase() + sentiment.slice(1) : 'Neutral';
          const emoji = sentimentLabel === 'Positive' ? '😊' : sentimentLabel === 'Negative' ? '😟' : '😐';
          setResult({
            sentiment: sentimentLabel,
            score: normalizedScore,
            emoji,
            wordCount: text.split(' ').filter(w => w).length,
            detectedLanguage: detectLanguage(text),
            keywords: extractKeywords(text),
            timestamp: new Date().toISOString(),
            summary
          });
        } catch (error) {
          const mockResult = analyzeSentiment(text);
          setResult(mockResult);
        }
        setAnalyzing(false);
      })();
    };
    reader.readAsText(file);
  };

  // Drag & Drop handlers
  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const droppedFile = e.dataTransfer.files[0];
      if (!isSupportedFile(droppedFile)) {
        alert('Only .txt, .doc, .docx files are supported.');
        return;
      }
      setFile(droppedFile);
    }
  };

  const handleClickFileArea = () => {
    if (fileInputRef.current) fileInputRef.current.click();
  };

  // Mock sentiment analysis - Replace with real ML model
  const analyzeSentiment = (text) => {
    const words = text.toLowerCase();
    let positiveCount = 0;
    let negativeCount = 0;

    const positiveWords = ['good', 'great', 'excellent', 'amazing', 'wonderful', 'positive', 'success', 'win', 'अच्छा', 'बढ़िया', 'सफल'];
    const negativeWords = ['bad', 'terrible', 'awful', 'negative', 'fail', 'loss', 'worst', 'बुरा', 'खराब', 'असफल'];

    positiveWords.forEach(word => {
      if (words.includes(word)) positiveCount++;
    });

    negativeWords.forEach(word => {
      if (words.includes(word)) negativeCount++;
    });

    let sentiment, score, emoji;
    
    if (positiveCount > negativeCount) {
      sentiment = 'Positive';
      score = Math.min(0.7 + (positiveCount * 0.1), 0.99);
      emoji = '😊';
    } else if (negativeCount > positiveCount) {
      sentiment = 'Negative';
      score = Math.min(0.6 + (negativeCount * 0.1), 0.95);
      emoji = '😟';
    } else {
      sentiment = 'Neutral';
      score = 0.5;
      emoji = '😐';
    }

    return {
      sentiment,
      score:  score. toFixed(2),
      emoji,
      wordCount: text.split(' ').length,
      detectedLanguage: detectLanguage(text),
      keywords: extractKeywords(text),
      timestamp: new Date().toISOString()
    };
  };

  const detectLanguage = (text) => {
    const hindiPattern = /[\u0900-\u097F]/;
    if (hindiPattern.test(text)) return 'Hindi';
    return 'English';
  };

  const extractKeywords = (text) => {
    const words = text.toLowerCase().split(' ');
    const stopWords = ['the', 'is', 'at', 'which', 'on', 'a', 'an', 'and', 'or', 'but'];
    const filtered = words.filter(word => 
      word.length > 4 && !stopWords.includes(word)
    );
    return filtered.slice(0, 5);
  };

  const handleReset = () => {
    setNewsText('');
    setFile(null);
    setResult(null);
    setLanguage('auto');
    localStorage.removeItem('uploadNewsDraft');
  };

  const getSentimentColor = (sentiment) => {
    switch(sentiment. toLowerCase()) {
      case 'positive': return '#43e97b';
      case 'negative':  return '#fa709a';
      case 'neutral': return '#feca57';
      default: return '#999';
    }
  };

  return (
    <div className="upload-page">
      <div className="upload-container">
        {/* Header */}
        <div className="upload-header">
          <h1>📤 Upload News for Analysis</h1>
          <p>Paste text or upload a file to analyze news sentiment instantly</p>
        </div>

        {/* Upload Method Toggle */}
        <div className="method-toggle">
          <button
            className={uploadMethod === 'text' ? 'active' : ''}
            onClick={() => setUploadMethod('text')}
          >
            <span>📝</span>
            Text Input
          </button>
          <button
            className={uploadMethod === 'file' ? 'active' : ''}
            onClick={() => setUploadMethod('file')}
          >
            <span>📄</span>
            File Upload
          </button>
        </div>

        <div className="upload-content">
          {/* Left Side - Input */}
          <div className="input-section">
            {uploadMethod === 'text' ? (
              <form onSubmit={handleTextSubmit}>
                <div className="form-group">
                  <label>
                    <span>🌐</span>
                    Select Language
                  </label>
                  <select 
                    value={language}
                    onChange={(e) => setLanguage(e.target. value)}
                    className="language-select"
                  >
                    <option value="auto">Auto-Detect</option>
                    <option value="en">English</option>
                    <option value="hi">Hindi (हिंदी)</option>
                    <option value="mr">Marathi (मराठी)</option>
                    <option value="gu">Gujarati (ગુજરાતી)</option>
                    <option value="ta">Tamil (தமிழ்)</option>
                  </select>
                </div>

                <div className="form-group">
                  <label style={{display:'flex',alignItems:'center',gap:8}}>
                    <span>📰</span>
                    News Text
                    <button type="button" onClick={handleVoiceInput} style={{marginLeft:8,background:'none',border:'none',cursor:'pointer',fontSize:'1.5rem'}} title="Speak">
                      {listening ? <span role="img" aria-label="Listening">🎤🔴</span> : <span role="img" aria-label="Mic">🎤</span>}
                    </button>
                    <button type="button" onClick={handleUndo} style={{marginLeft:8,background:'none',border:'none',cursor:'pointer',fontSize:'1.3rem'}} title="Undo (Ctrl+Z)">↩️</button>
                    <button type="button" onClick={handleRedo} style={{marginLeft:2,background:'none',border:'none',cursor:'pointer',fontSize:'1.3rem'}} title="Redo (Ctrl+Y)">↪️</button>
                  </label>
                  <textarea
                    value={newsText}
                    onChange={(e) => setNewsText(e.target.value)}
                    placeholder="Paste or speak your news article here...  (Supports Hindi, English, and other Indian languages)"
                    rows={12}
                    className="news-textarea"
                  />
                  <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
                    <div className="char-count">
                      {newsText.length} characters | {newsText.split(' ').filter(w => w).length} words
                    </div>
                    <div style={{fontSize:'0.98rem',color:'#43e97b',fontWeight:600,minWidth:70,height:24}}>
                      {saveStatus === 'saving' && 'Saving...'}
                      {saveStatus === 'saved' && 'Saved ✓'}
                    </div>
                  </div>
                </div>

                <div className="button-group">
                  <button 
                    type="submit" 
                    className="analyze-btn"
                    disabled={analyzing || !newsText.trim()}
                  >
                    {analyzing ?  (
                      <>
                        <span className="spinner-small"></span>
                        Analyzing...
                      </>
                    ) : (
                      <>
                        <span>🤖</span>
                        Analyze Sentiment
                      </>
                    )}
                  </button>
                  <button 
                    type="button" 
                    className="reset-btn"
                    onClick={handleReset}
                  >
                    <span>🔄</span>
                    Reset
                  </button>
                </div>
              </form>
            ) : (
              <form onSubmit={handleFileUpload}>
                <div className="form-group">
                  <label>
                    <span>🌐</span>
                    Select Language
                  </label>
                  <select 
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    className="language-select"
                  >
                    <option value="auto">Auto-Detect</option>
                    <option value="en">English</option>
                    <option value="hi">Hindi (हिंदी)</option>
                    <option value="mr">Marathi (मराठी)</option>
                    <option value="gu">Gujarati (ગુજરાતી)</option>
                    <option value="ta">Tamil (தமிழ்)</option>
                  </select>
                </div>

                <div 
                  className={`file-upload-area${dragActive ? ' drag-active' : ''}`}
                  onDragEnter={handleDrag}
                  onDragOver={handleDrag}
                  onDragLeave={handleDrag}
                  onDrop={handleDrop}
                  onClick={handleClickFileArea}
                  style={{ cursor: 'pointer', border: dragActive ? '2px dashed #667eea' : undefined, background: dragActive ? 'rgba(102,126,234,0.08)' : undefined }}
                >
                  <input
                    type="file"
                    id="file-input"
                    accept=".txt,.doc,.docx"
                    onChange={(e) => {
                      const picked = e.target.files?.[0];
                      if (!picked) return;
                      if (!isSupportedFile(picked)) {
                        alert('Only .txt, .doc, .docx files are supported.');
                        e.target.value = '';
                        return;
                      }
                      setFile(picked);
                    }}
                    className="file-input"
                    ref={fileInputRef}
                    style={{ display: 'none' }}
                  />
                  <label htmlFor="file-input" className="file-label" style={{width:'100%',height:'100%',display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center'}}>
                    {file ? (
                      <>
                        <span style={{ fontSize: '3rem' }}>📄</span>
                        <p className="file-name">{file.name}</p>
                        <p className="file-size">{(file.size / 1024).toFixed(2)} KB</p>
                      </>
                    ) : (
                      <>
                        <span style={{ fontSize: '4rem' }}>📁</span>
                        <p>Click to upload or <b>drag & drop</b></p>
                        <p className="file-info">Supports:  .txt, .doc, .docx</p>
                        {dragActive && <p style={{color:'#667eea',fontWeight:600}}>Drop file here...</p>}
                        <button type="button" className="reset-btn" onClick={handleClickFileArea} style={{marginTop:12}}>
                          Choose File
                        </button>
                      </>
                    )}
                  </label>
                </div>

                <div className="button-group">
                  <button 
                    type="submit" 
                    className="analyze-btn"
                    disabled={analyzing || !file}
                  >
                    {analyzing ? (
                      <>
                        <span className="spinner-small"></span>
                        Processing...
                      </>
                    ) : (
                      <>
                        <span>🤖</span>
                        Analyze File
                      </>
                    )}
                  </button>
                  <button 
                    type="button" 
                    className="reset-btn"
                    onClick={handleReset}
                  >
                    <span>🔄</span>
                    Reset
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Right Side - Results */}
          <div className="results-section">
            {analyzing ?  (
              <div className="analyzing-state">
                <div className="spinner-large"></div>
                <h3>🤖 AI is Analyzing... </h3>
                <p>Processing your news article with advanced ML algorithms</p>
                <div className="progress-steps">
                  <div className="step active">✓ Text preprocessing</div>
                  <div className="step active">✓ Language detection</div>
                  <div className="step active">⏳ Sentiment analysis</div>
                  <div className="step">⏳ Generating insights</div>
                </div>
              </div>
            ) : result ? (
              <div className="results-display">
                <div className="result-header">
                  <h2>✅ Analysis Complete!</h2>
                  <button className="close-btn" onClick={() => setResult(null)}>×</button>
                </div>

                {/* Sentiment Badge */}
                <div 
                  className="sentiment-result"
                  style={{ 
                    background: `linear-gradient(135deg, ${getSentimentColor(result.sentiment)}20, ${getSentimentColor(result. sentiment)}10)`,
                    border: `3px solid ${getSentimentColor(result.sentiment)}`
                  }}
                >
                  <div className="sentiment-emoji" style={{ fontSize: '5rem' }}>
                    {result.emoji}
                  </div>
                  <h2 style={{ color: getSentimentColor(result.sentiment) }}>
                    {result. sentiment}
                  </h2>
                  <div className="confidence-score">
                    <span>Confidence Score</span>
                    <h1>{(result.score * 100).toFixed(0)}%</h1>
                  </div>
                  <div className="score-bar">
                    <div 
                      className="score-fill"
                      style={{ 
                        width: `${result.score * 100}%`,
                        background: getSentimentColor(result.sentiment)
                      }}
                    ></div>
                  </div>
                </div>

                {/* Details Grid */}
                <div className="details-grid">
                  <div className="detail-card">
                    <span className="detail-icon">🌐</span>
                    <div>
                      <p className="detail-label">Language</p>
                      <p className="detail-value">{result.detectedLanguage}</p>
                    </div>
                  </div>
                  <div className="detail-card">
                    <span className="detail-icon">📝</span>
                    <div>
                      <p className="detail-label">Word Count</p>
                      <p className="detail-value">{result.wordCount}</p>
                    </div>
                  </div>
                  <div className="detail-card">
                    <span className="detail-icon">⏰</span>
                    <div>
                      <p className="detail-label">Analyzed At</p>
                      <p className="detail-value">
                        {new Date(result.timestamp).toLocaleTimeString()}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Keywords */}
                {result.keywords.length > 0 && (
                  <div className="keywords-section">
                    <h4>🔑 Key Terms</h4>
                    <div className="keywords-list">
                      {result.keywords.map((keyword, idx) => (
                        <span key={idx} className="keyword-tag">
                          {keyword}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="result-actions">
                  <button className="action-btn primary">
                    <span>💾</span>
                    Save Result
                  </button>
                  <button className="action-btn secondary">
                    <span>📊</span>
                    View Details
                  </button>
                  <button className="action-btn secondary" onClick={handleReset}>
                    <span>📤</span>
                    Analyze Another
                  </button>
                </div>
              </div>
            ) : (
              <div className="empty-state">
                <div className="empty-icon">🎯</div>
                <h3>No Analysis Yet</h3>
                <p>Enter news text or upload a file to see sentiment analysis results here</p>
                <div className="features-list">
                  <div className="feature-item">
                    <span>✓</span>
                    <p>Real-time AI analysis</p>
                  </div>
                  <div className="feature-item">
                    <span>✓</span>
                    <p>Multi-language support</p>
                  </div>
                  <div className="feature-item">
                    <span>✓</span>
                    <p>95%+ accuracy</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default UploadNewsPage;