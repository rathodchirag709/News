import React, { useState, useEffect } from 'react';
import { exportToCSV, exportToPDF, exportSingleItemToPDF } from '../utils/exportUtils';
import { analysisAPI, exportAPI, getErrorMessage } from '../services/api';
import ExportModal from '../components/ExportModal';
import Toast from '../components/Toast';
import { HistorySkeleton } from '../components/LoadingSkeleton';
import '../styles/HistoryPage.css';

function HistoryPage() {
  const [filter, setFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('date');
  const [toast, setToast] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showExportModal, setShowExportModal] = useState(false);
  const [exportData, setExportData] = useState(null);
  const [exportType, setExportType] = useState('single');
  const [historyData, setHistoryData] = useState([]);

  // Mock history data - fallback
  const fallbackHistoryData = [
    {
      id: 1,
      title: 'India\'s Economic Growth Surges',
      sentiment: 'positive',
      score: 0.89,
      confidence: 0.89,
      category: 'Business',
      language: 'English',
      date: '2026-01-02',
      time: '14:30',
      wordCount:  450,
      keywords: ['economy', 'growth', 'GDP'],
      content: 'India\'s economy shows remarkable growth with GDP expanding at 7.5% annually, driven by strong domestic consumption and export performance.'
    },
    {
      id: 2,
      title: 'भारत में नई शिक्षा नीति लागू',
      sentiment: 'positive',
      score: 0.76,
      confidence: 0.76,
      category: 'Education',
      language:  'Hindi',
      date:  '2026-01-02',
      time: '12:15',
      wordCount: 380,
      keywords: ['शिक्षा', 'नीति', 'सुधार'],
      content: 'भारत सरकार द्वारा नई शिक्षा नीति को लागू किया गया है जो छात्रों के समग्र विकास पर केंद्रित है।'
    },
    {
      id: 3,
      title: 'Climate Crisis Worsens',
      sentiment: 'negative',
      score: 0.82,
      confidence: 0.82,
      category: 'Environment',
      language: 'English',
      date: '2026-01-01',
      time: '18:45',
      wordCount: 520,
      keywords: ['climate', 'crisis', 'environment'],
      content: 'Global climate crisis continues to worsen with rising temperatures and extreme weather events affecting millions worldwide.'
    },
    {
      id: 4,
      title: 'Tech Industry Sees Moderate Growth',
      sentiment: 'neutral',
      score: 0.55,
      confidence: 0.55,
      category: 'Technology',
      language: 'English',
      date: '2026-01-01',
      time:  '16:20',
      wordCount: 410,
      keywords: ['tech', 'industry', 'growth'],
      content: 'Technology sector shows steady but moderate growth with mixed signals from various sub-sectors.'
    },
    {
      id: 5,
      title: 'Cricket Team Wins Championship',
      sentiment:  'positive',
      score:  0.95,
      confidence: 0.95,
      category: 'Sports',
      language: 'English',
      date: '2025-12-31',
      time: '20:10',
      wordCount: 320,
      keywords: ['cricket', 'championship', 'victory'],
      content: 'National cricket team clinches championship title in a thrilling final match, celebrating historic victory.'
    },
    {
      id: 6,
      title: 'Market Crash Concerns Investors',
      sentiment:  'negative',
      score:  0.78,
      confidence: 0.78,
      category: 'Finance',
      language: 'English',
      date: '2025-12-31',
      time: '10:30',
      wordCount: 490,
      keywords: ['market', 'crash', 'investors'],
      content: 'Stock market experiences significant downturn causing widespread concern among investors and analysts.'
    },
    {
      id: 7,
      title: 'नई फिल्म बॉक्स ऑफिस पर हिट',
      sentiment: 'positive',
      score: 0.84,
      confidence: 0.84,
      category: 'Entertainment',
      language: 'Hindi',
      date: '2025-12-30',
      time: '19:00',
      wordCount: 290,
      keywords: ['फिल्म', 'बॉक्स ऑफिस', 'सफलता'],
      content:  'नई बॉलीवुड फिल्म ने बॉक्स ऑफिस पर धूम मचा दी है और दर्शकों से शानदार प्रतिक्रिया मिली है।'
    },
    {
      id: 8,
      title: 'Healthcare System Under Pressure',
      sentiment: 'negative',
      score: 0.71,
      confidence: 0.71,
      category: 'Health',
      language: 'English',
      date: '2025-12-30',
      time: '11:45',
      wordCount:  560,
      keywords: ['healthcare', 'pressure', 'system'],
      content: 'Healthcare infrastructure faces mounting pressure with increasing patient numbers and resource constraints.'
    }
  ];

  const getSentimentColor = (sentiment) => {
    switch(sentiment) {
      case 'positive': return '#43e97b';
      case 'negative': return '#fa709a';
      case 'neutral': return '#feca57';
      default: return '#999';
    }
  };

  const getSentimentEmoji = (sentiment) => {
    switch(sentiment) {
      case 'positive': return '😊';
      case 'negative': return '😟';
      case 'neutral': return '😐';
      default: return '❓';
    }
  };

  const filteredHistory = historyData.filter(item => {
    const matchesFilter = filter === 'all' || item.sentiment === filter;
    const matchesSearch = item.title.toLowerCase().includes(searchQuery. toLowerCase()) ||
                         item.keywords.some(k => k.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesFilter && matchesSearch;
  });

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this analysis?')) {
      setToast({ message: `Analysis #${id} deleted successfully! `, type: 'success' });
      // Implement actual delete logic
    }
  };

  const handleExportSingle = (item) => {
    setExportData(item);
    setExportType('single');
    setShowExportModal(true);
  };

  const handleExportAll = () => {
    setExportData(filteredHistory);
    setExportType('bulk');
    setShowExportModal(true);
  };

  const handleBulkDelete = () => {
    if (window.confirm('Delete all history?  This cannot be undone!')) {
      setToast({ message: 'All history deleted! ', type: 'warning' });
      // Implement actual bulk delete
    }
  };

  const stats = [
    { label: 'Total Analyses', value: historyData.length, icon: '📊', color: '#667eea' },
    { label: 'Positive', value:  historyData.filter(h => h.sentiment === 'positive').length, icon: '😊', color: '#43e97b' },
    { label: 'Negative', value: historyData.filter(h => h.sentiment === 'negative').length, icon: '😟', color: '#fa709a' },
    { label: 'Neutral', value: historyData.filter(h => h.sentiment === 'neutral').length, icon: '😐', color: '#feca57' }
  ];

  useEffect(() => {
    let isMounted = true;
    const fetchHistory = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          if (isMounted) {
            setHistoryData(fallbackHistoryData);
            setIsLoading(false);
          }
          return;
        }
        
        const apiHistory = await analysisAPI.getHistory();
        const normalized = apiHistory.map((item, idx) => {
          const createdAt = item.created_at ? new Date(item.created_at) : new Date();
          return {
            id: item._id || item.id || idx + 1,
            title: item.title || `Article ${item.article_id || idx + 1}`,
            sentiment: item.sentiment || 'neutral',
            score: item.sentiment_scores?.combined_score ?? item.sentiment_score ?? 0,
            confidence: item.sentiment_scores?.confidence ?? item.confidence ?? 0,
            category: item.category || 'General',
            language: item.language || 'English',
            date: item.date || createdAt.toISOString().slice(0, 10),
            time: item.time || createdAt.toLocaleTimeString(),
            wordCount: item.word_count || item.wordCount || 0,
            keywords: item.keywords || [],
            content: item.summary || item.text || ''
          };
        });
        
        if (isMounted) {
          setHistoryData(normalized.length > 0 ? normalized : fallbackHistoryData);
          setIsLoading(false);
        }
      } catch (error) {
        console.error('Failed to load history:', getErrorMessage(error));
        if (isMounted) {
          setHistoryData(fallbackHistoryData);
          setIsLoading(false);
        }
      }
    };
    fetchHistory();
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="history-page">
      <div className="history-container">
        {/* Header */}
        <div className="history-header">
          <div className="header-content">
            <h1>📜 Analysis History</h1>
            <p>View and manage all your past sentiment analyses</p>
          </div>

          <div className="header-actions">
            <button className="export-all-btn" onClick={handleExportAll}>
              <span>📥</span>
              Export All
            </button>
            <button className="delete-all-btn" onClick={handleBulkDelete}>
              <span>🗑️</span>
              Clear History
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        {! isLoading && (
          <div className="history-stats">
            {stats. map((stat, idx) => (
              <div key={idx} className="stat-card" style={{ borderTop: `4px solid ${stat.color}` }}>
                <div className="stat-icon" style={{ background: `${stat.color}20` }}>
                  <span>{stat.icon}</span>
                </div>
                <div>
                  <h3 style={{ color: stat.color }}>{stat.value}</h3>
                  <p>{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Filters & Search */}
        {!isLoading && (
          <div className="history-controls">
            <div className="search-bar">
              <span className="search-icon">🔍</span>
              <input
                type="text"
                placeholder="Search by title or keywords..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target. value)}
              />
            </div>

            <div className="filter-buttons">
              <button
                className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
                onClick={() => setFilter('all')}
              >
                All
              </button>
              <button
                className={`filter-btn positive ${filter === 'positive' ?  'active' : ''}`}
                onClick={() => setFilter('positive')}
              >
                😊 Positive
              </button>
              <button
                className={`filter-btn negative ${filter === 'negative' ? 'active' : ''}`}
                onClick={() => setFilter('negative')}
              >
                😟 Negative
              </button>
              <button
                className={`filter-btn neutral ${filter === 'neutral' ? 'active' :  ''}`}
                onClick={() => setFilter('neutral')}
              >
                😐 Neutral
              </button>
            </div>

            <select
              className="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="date">Sort by Date</option>
              <option value="score">Sort by Score</option>
              <option value="title">Sort by Title</option>
            </select>
          </div>
        )}

        {/* History List */}
        <div className="history-list">
          {isLoading ? (
            <HistorySkeleton />
          ) : filteredHistory.length > 0 ? (
            filteredHistory.map((item) => (
              <div key={item.id} className="history-item">
                <div className="item-header">
                  <div 
                    className="item-sentiment" 
                    style={{ 
                      background: `${getSentimentColor(item.sentiment)}20`, 
                      color: getSentimentColor(item.sentiment) 
                    }}
                  >
                    <span className="sentiment-emoji">{getSentimentEmoji(item. sentiment)}</span>
                    <span className="sentiment-label">{item.sentiment}</span>
                    <span className="sentiment-score">{(item.score * 100).toFixed(0)}%</span>
                  </div>
                  <div className="item-meta">
                    <span className="item-date">📅 {item.date}</span>
                    <span className="item-time">⏰ {item.time}</span>
                  </div>
                </div>

                <div className="item-content">
                  <h3 className="item-title">{item.title}</h3>
                  <div className="item-details">
                    <span className="detail-badge">📂 {item.category}</span>
                    <span className="detail-badge">🌐 {item.language}</span>
                    <span className="detail-badge">📝 {item.wordCount} words</span>
                  </div>
                  <div className="item-keywords">
                    {item.keywords.map((keyword, idx) => (
                      <span key={idx} className="keyword-tag">{keyword}</span>
                    ))}
                  </div>
                </div>

                <div className="item-actions">
                  <button className="action-btn view">
                    <span>👁️</span>
                    View
                  </button>
                  <button 
                    className="action-btn export" 
                    onClick={() => handleExportSingle(item)}
                  >
                    <span>📥</span>
                    Export
                  </button>
                  <button className="action-btn delete" onClick={() => handleDelete(item.id)}>
                    <span>🗑️</span>
                    Delete
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="empty-state">
              <div className="empty-icon">📭</div>
              <h3>No Results Found</h3>
              <p>Try adjusting your search or filters</p>
            </div>
          )}
        </div>

        {/* Pagination */}
        {!isLoading && filteredHistory.length > 0 && (
          <div className="pagination">
            <button className="page-btn">← Previous</button>
            <div className="page-numbers">
              <button className="page-num active">1</button>
              <button className="page-num">2</button>
              <button className="page-num">3</button>
              <span>...</span>
              <button className="page-num">10</button>
            </div>
            <button className="page-btn">Next →</button>
          </div>
        )}
      </div>

      {/* Export Modal */}
      <ExportModal 
        isOpen={showExportModal}
        onClose={() => {
          setShowExportModal(false);
          setExportData(null);
        }}
        data={exportData}
        filename={exportType === 'single' 
          ? `analysis-${exportData?. id}` 
          : 'all-analyses'}
        type={exportType}
      />

      {/* Toast Notification */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
}

export default HistoryPage;