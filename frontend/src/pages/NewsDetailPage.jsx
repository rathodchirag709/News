import React, { useState, useEffect } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useBookmarks } from '../context/BookmarkContext';
import { useToast } from '../context/ToastContext';
import '../styles/NewsDetailPage.css';
import ShareModal from '../components/ShareModal';

// Mock news data (only data, no JSX or functions)
const mockNewsData = {
  1: {
    id: 1,
    title: 'भारत ने जीता विश्व कप',
    content: `भारतीय क्रिकेट टीम ने आज इतिहास रच दिया। फाइनल मैच में शानदार प्रदर्शन करते हुए टीम ने विश्व कप अपने नाम कर लिया।

कप्तान ने शतक जड़ा और गेंदबाजों ने शानदार गेंदबाजी की। पूरी टीम ने एक साथ मिलकर यह उपलब्धि हासिल की।

यह जीत भारतीय क्रिकेट के इतिहास में सुनहरे अक्षरों में लिखी जाएगी। देश भर में जश्न का माहौल है।

विशेषज्ञों का मानना है कि यह टीम वर्षों की मेहनत का परिणाम है। खिलाड़ियों ने अपनी प्रतिभा और समर्पण से यह मुकाम हासिल किया है।`,
    author: 'रवि शर्मा',
    date: '2026-01-09',
    readTime: '3 min',
    views: 12345,
    shares: 678,
    sentiment: 'positive',
    score: 0.92,
    language: 'Hindi',
    category: 'sports',
    source: 'Dainik Bhaskar',
  },
  // Add more mock news as needed
};

const mockRelatedNews = [
  { id: 4, title: 'टीम की तैयारी का राज', sentiment: 'positive', category: 'sports' },
  { id: 5, title: 'खिलाड़ियों का जश्न', sentiment: 'positive', category: 'sports' },
  { id: 6, title: 'कोच का बयान', sentiment: 'neutral', category: 'sports' },
];

function NewsDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addBookmark, removeBookmark, isBookmarked } = useBookmarks();
  const { showToast } = useToast();

  const [news, setNews] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showShareModal, setShowShareModal] = useState(false);
  const [relatedNews, setRelatedNews] = useState([]);

  // Get current page URL for QR
  const getShareUrl = () => {
    if (typeof window !== 'undefined') {
      return window.location.href;
    }
    return '';
  };

  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      const newsData = mockNewsData[id] || mockNewsData[1];
      setNews(newsData);
      setRelatedNews(mockRelatedNews);
      setLoading(false);
    }, 600);
  }, [id]);

  const getSentimentColor = (sentiment) => {
    switch (sentiment) {
      case 'positive':
        return '#4caf50';
      case 'negative':
        return '#f44336';
      default:
        return '#ff9800';
    }
  };

  const getSentimentEmoji = (sentiment) => {
    switch (sentiment) {
      case 'positive':
        return '😊';
      case 'negative':
        return '😢';
      default:
        return '😐';
    }
  };

  const getSentimentLabel = (sentiment) => {
    switch (sentiment) {
      case 'positive':
        return 'Positive';
      case 'negative':
        return 'Negative';
      default:
        return 'Neutral';
    }
  };

  const handleBookmark = () => {
    if (!news) return;
    if (isBookmarked(news.id)) {
      removeBookmark(news.id);
      showToast('बुकमार्क हटाया गया!', 'info');
    } else {
      addBookmark(news);
      showToast('बुकमार्क में सेव किया गया!', 'success');
    }
  };

  // ========== BEAUTIFUL SKELETON LOADER ========== 
  if (loading) {
    return (
      <div className="news-detail-page">
        <div className="breadcrumb-skeleton">
          <div className="skeleton-line" style={{ width: '150px', height: '16px' }}></div>
        </div>
        <div className="detail-container">
          {/* Main Content Skeleton */}
          <div className="detail-main">
            {/* Header Skeleton */}
            <div className="article-header">
              <div className="article-meta-top">
                <div className="skeleton-badge"></div>
                <div className="skeleton-badge"></div>
              </div>
              <div className="skeleton-line" style={{ width: '85%', height: '48px', marginBottom: '20px' }}></div>
              <div className="skeleton-line" style={{ width: '65%', height: '48px', marginBottom: '30px' }}></div>
              <div className="article-meta-info">
                <div className="meta-left">
                  <div className="skeleton-line" style={{ width: '120px', height: '16px' }}></div>
                  <div className="skeleton-line" style={{ width: '100px', height: '16px' }}></div>
                  <div className="skeleton-line" style={{ width: '90px', height: '16px' }}></div>
                </div>
                <div className="meta-right">
                  <div className="skeleton-line" style={{ width: '110px', height: '16px' }}></div>
                </div>
              </div>
              <div className="sentiment-badge-large skeleton-sentiment">
                <div className="skeleton-circle"></div>
                <div style={{ flex: 1 }}>
                  <div className="skeleton-line" style={{ width: '180px', height: '28px', marginBottom: '12px' }}></div>
                  <div className="skeleton-line" style={{ width: '100%', height: '12px', marginBottom: '10px' }}></div>
                  <div className="skeleton-line" style={{ width: '100px', height: '16px' }}></div>
                </div>
              </div>
            </div>
            {/* Content Skeleton */}
            <div className="article-content">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                <div key={i} className="skeleton-line" style={{
                  width: i % 4 === 0 ? '85%' : '100%',
                  height: '20px',
                  marginBottom: '18px'
                }}></div>
              ))}
            </div>
            {/* Footer Skeleton */}
            <div className="article-footer" style={{ paddingTop: '30px', borderTop: '2px solid #f0f0f0' }}>
              <div className="footer-stats">
                <div className="skeleton-line" style={{ width: '180px', height: '18px' }}></div>
                <div className="skeleton-line" style={{ width: '120px', height: '18px' }}></div>
              </div>
              <div className="footer-actions">
                <div className="skeleton-button"></div>
                <div className="skeleton-button"></div>
              </div>
            </div>
          </div>
          {/* Sidebar Skeleton */}
          <div className="detail-sidebar">
            {/* Analysis Card Skeleton */}
            <div className="sidebar-card">
              <div className="skeleton-line" style={{ width: '180px', height: '24px', marginBottom: '25px' }}></div>
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  paddingBottom: '15px',
                  marginBottom: '15px',
                  borderBottom: '1px solid #f0f0f0'
                }}>
                  <div className="skeleton-line" style={{ width: '90px', height: '16px' }}></div>
                  <div className="skeleton-line" style={{ width: '100px', height: '16px' }}></div>
                </div>
              ))}
            </div>
            {/* Related News Skeleton */}
            <div className="sidebar-card">
              <div className="skeleton-line" style={{ width: '170px', height: '24px', marginBottom: '25px' }}></div>
              {[1, 2, 3].map((i) => (
                <div key={i} style={{ display: 'flex', gap: '15px', marginBottom: '18px' }}>
                  <div className="skeleton-circle" style={{ width: '48px', height: '48px' }}></div>
                  <div style={{ flex: 1 }}>
                    <div className="skeleton-line" style={{ width: '100%', height: '16px', marginBottom: '10px' }}></div>
                    <div className="skeleton-line" style={{ width: '70px', height: '14px' }}></div>
                  </div>
                </div>
              ))}
            </div>
            {/* Quick Actions Skeleton */}
            <div className="sidebar-card">
              <div className="skeleton-line" style={{ width: '150px', height: '24px', marginBottom: '25px' }}></div>
              <div className="skeleton-button" style={{ width: '100%', marginBottom: '15px' }}></div>
              <div className="skeleton-button" style={{ width: '100%' }}></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!news) {
    return (
      <div className="error-screen">
        <span className="error-icon">❌</span>
        <h2>Article not found</h2>
        <p>The article you're looking for doesn't exist</p>
      </div>
    );
  }

  return (
    <div className="news-detail-page">
      <div className="news-detail-container">
        <div className="news-main">
          <div className="news-header">
            <div className="news-meta">
              <span>{news.category}</span>
              <span>{news.language}</span>
              <span>By {news.author}</span>
              <span>{news.date}</span>
            </div>
            <h1 className="news-title">{news.title}</h1>
          </div>
          {news.image && <img src={news.image} alt={news.title} className="news-image" />}
          <div className="news-content">
            {news.content.split('\n\n').map((paragraph, idx) => (
              <p key={idx}>{paragraph.trim()}</p>
            ))}
          </div>
          <div className="news-share-panel">
            <button className="news-share-btn" title="Share" onClick={() => setShowShareModal(true)}>📤 Share</button>
          </div>
          <ShareModal
            open={showShareModal}
            onClose={() => setShowShareModal(false)}
            url={window.location.href}
            title={news.title}
          />
        </div>
        <div className="news-sidebar">
          <div className="related-news-list">
            <h3 style={{marginBottom:12}}>Related Articles</h3>
            {relatedNews.map((item) => (
              <div
                key={item.id}
                className="related-news-item"
                onClick={() => navigate(`/news/${item.id}`)}
                tabIndex={0}
                onKeyDown={e => {if(e.key==='Enter'){navigate(`/news/${item.id}`)}}}
              >
                <span className="related-title">{item.title}</span>
                <span className="related-category">{item.category}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default NewsDetailPage;
