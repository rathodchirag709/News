import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/AdvancedSearch.css';

function AdvancedSearch({ isOpen, onClose }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [results, setResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [activeFilter, setActiveFilter] = useState('all');
  const [listening, setListening] = useState(false);
  const recognitionRef = useRef(null);
  const searchRef = useRef(null);
  const navigate = useNavigate();
  // Voice Input Functions
  const handleVoiceInput = () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      alert('आपका ब्राउज़र वॉइस इनपुट सपोर्ट नहीं करता!');
      return;
    }
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!recognitionRef.current) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.lang = 'hi-IN';
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setSearchQuery(prev => prev + (prev ? ' ' : '') + transcript);
        setListening(false);
      };
      recognitionRef.current.onerror = () => setListening(false);
      recognitionRef.current.onend = () => setListening(false);
    }
    setListening(true);
    recognitionRef.current.lang = 'hi-IN';
    recognitionRef.current.start();
  };

  // Mock search data - Replace with real API
  const mockData = [
    { id: 1, title: 'India\'s Economic Growth', type: 'news', category: 'Business', sentiment: 'positive' },
    { id: 2, title: 'Dashboard Overview', type: 'page', path: '/dashboard' },
    { id: 3, title: 'Analytics Reports', type: 'page', path: '/analytics' },
    { id: 4, title: 'Upload News Article', type: 'page', path: '/upload' },
    { id: 5, title: 'Profile Settings', type: 'page', path: '/profile' },
    { id: 6, title: 'Climate Crisis News', type: 'news', category: 'Environment', sentiment: 'negative' },
    { id: 7, title: 'Technology Innovation', type: 'news', category: 'Tech', sentiment: 'positive' },
    { id: 8, title: 'Sports Championship', type: 'news', category: 'Sports', sentiment: 'positive' },
  ];

  useEffect(() => {
    if (searchQuery.length > 0) {
      setIsSearching(true);
      const timer = setTimeout(() => {
        const filtered = mockData.filter(item => {
          const matchesQuery = item.title.toLowerCase().includes(searchQuery.toLowerCase());
          const matchesFilter = activeFilter === 'all' || item.type === activeFilter;
          return matchesQuery && matchesFilter;
        });
        setResults(filtered);
        setIsSearching(false);
      }, 300);
      return () => clearTimeout(timer);
    } else {
      setResults([]);
    }
  }, [searchQuery, activeFilter]);

  useEffect(() => {
    if (isOpen && searchRef.current) {
      searchRef.current. focus();
    }
  }, [isOpen]);

  const handleResultClick = (item) => {
    if (item.type === 'page') {
      navigate(item.path);
    } else {
      navigate(`/news/${item.id}`);
    }
    onClose();
  };

  const getResultIcon = (type) => {
    switch(type) {
      case 'news':  return '📰';
      case 'page': return '📄';
      default: return '🔍';
    }
  };

  if (!isOpen) return null;

  return (
    <>
      <div className="search-overlay" onClick={onClose}></div>
      <div className="advanced-search-modal">
        <div className="search-header">
          <h2>🔍 Search Everything</h2>
          <button className="close-search" onClick={onClose}>✖</button>
        </div>

        <div className="search-input-container" style={{display:'flex',alignItems:'center',gap:8}}>
          <span className="search-input-icon">🔍</span>
          <input
            ref={searchRef}
            type="text"
            className="search-input-main"
            placeholder="Search news, pages, analytics..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{flex:1}}
          />
          <button type="button" onClick={handleVoiceInput} style={{background:'none',border:'none',cursor:'pointer',fontSize:'1.5rem'}} title="Speak">
            {listening ? <span role="img" aria-label="Listening">🎤🔴</span> : <span role="img" aria-label="Mic">🎤</span>}
          </button>
          {searchQuery && (
            <button className="clear-search" onClick={() => setSearchQuery('')}>✖</button>
          )}
        </div>

        <div className="search-filters">
          <button
            className={`search-filter-btn ${activeFilter === 'all' ? 'active' : ''}`}
            onClick={() => setActiveFilter('all')}
          >
            All
          </button>
          <button
            className={`search-filter-btn ${activeFilter === 'news' ?  'active' : ''}`}
            onClick={() => setActiveFilter('news')}
          >
            📰 News
          </button>
          <button
            className={`search-filter-btn ${activeFilter === 'page' ? 'active' : ''}`}
            onClick={() => setActiveFilter('page')}
          >
            📄 Pages
          </button>
        </div>

        <div className="search-results">
          {isSearching ? (
            <div className="search-loading">
              <div className="search-spinner"></div>
              <p>Searching...</p>
            </div>
          ) : searchQuery. length === 0 ? (
            <div className="search-empty">
              <span className="empty-icon">🔍</span>
              <h3>Start typing to search</h3>
              <p>Search across news articles, pages, and analytics</p>
            </div>
          ) : results.length > 0 ? (
            <div className="results-list">
              {results.map(item => (
                <div
                  key={item.id}
                  className="result-item"
                  onClick={() => handleResultClick(item)}
                >
                  <span className="result-icon">{getResultIcon(item.type)}</span>
                  <div className="result-content">
                    <h4>{item.title}</h4>
                    <p>{item.type === 'news' ? item.category : item.path}</p>
                  </div>
                  <span className="result-arrow">→</span>
                </div>
              ))}
            </div>
          ) : (
            <div className="search-empty">
              <span className="empty-icon">😞</span>
              <h3>No results found</h3>
              <p>Try different keywords or filters</p>
            </div>
          )}
        </div>

        <div className="search-footer">
          <div className="search-shortcuts">
            <kbd>↑</kbd><kbd>↓</kbd> Navigate
            <kbd>Enter</kbd> Select
            <kbd>Esc</kbd> Close
          </div>
        </div>
      </div>
    </>
  );
}

export default AdvancedSearch;