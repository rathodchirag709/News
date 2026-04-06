import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { analysisAPI, newsAPI, exportAPI, getErrorMessage } from '../services/api';
import { useToast } from '../context/ToastContext';
import { useAuth } from '../context/AuthContext';
import '../styles/Dashboard.css';

function Dashboard() {
  const [isLoading, setIsLoading] = useState(true);
  const [dark, setDark] = useState(false);
  const [stats, setStats] = useState(null);
  const [recentNews, setRecentNews] = useState([]);
  const [exporting, setExporting] = useState(false);
  const { showToast } = useToast();
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    // Check authentication before loading data
    if (!user) {
      showToast?.('Please log in to view your analytics dashboard', 'info');
      navigate('/login');
      return;
    }
    loadDashboardData();
  }, [user]);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setIsLoading(true);
      
      // Load analytics stats
      const statsData = await analysisAPI.getStats();
      setStats(statsData);
      
      // Load recent news
      const newsData = await newsAPI.getNews({ topic: 'general', page_size: 4 });
      setRecentNews(newsData.articles || []);
      
    } catch (error) {
      console.error('Failed to load dashboard data:', getErrorMessage(error));
      showToast?.('Failed to load dashboard data', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleExport = async () => {
    try {
      setExporting(true);
      await exportAPI.exportAndDownload('pdf');
      showToast?.('Analytics exported successfully!', 'success');
    } catch (error) {
      console.error('Export failed:', getErrorMessage(error));
      showToast?.('Failed to export data', 'error');
    } finally {
      setExporting(false);
    }
  };

  // Theme toggle
  useEffect(() => {
    document.body.style.background = dark ? '#181c24' : '#f5f7fa';
  }, [dark]);

  if (isLoading) {
    return <div className="dashboard-loading">Loading Dashboard...</div>;
  }

  // Prepare stats for display
  const statsCards = stats ? [
    { label: 'Total News Analyzed', value: stats.total_analyses || 0, icon: '📰', color: '#667eea' },
    { label: 'Positive %', value: `${stats.percentages?.positive || 0}%`, icon: '😊', color: '#43e97b' },
    { label: 'Negative %', value: `${stats.percentages?.negative || 0}%`, icon: '😟', color: '#fa709a' },
    { label: 'Neutral %', value: `${stats.percentages?.neutral || 0}%`, icon: '😐', color: '#feca57' },
  ] : [
    { label: 'Total News Analyzed', value: '0', icon: '📰', color: '#667eea' },
    { label: 'Positive %', value: '0%', icon: '😊', color: '#43e97b' },
    { label: 'Negative %', value: '0%', icon: '😟', color: '#fa709a' },
    { label: 'Neutral %', value: '0%', icon: '😐', color: '#feca57' },
  ];

  // Prepare pie chart data
  const pieData = stats ? [
    { name: 'Positive', value: stats.sentiment_distribution?.positive || 0, color: '#43e97b' },
    { name: 'Negative', value: stats.sentiment_distribution?.negative || 0, color: '#fa709a' },
    { name: 'Neutral', value: stats.sentiment_distribution?.neutral || 0, color: '#feca57' }
  ] : [
    { name: 'Positive', value: 0, color: '#43e97b' },
    { name: 'Negative', value: 0, color: '#fa709a' },
    { name: 'Neutral', value: 0, color: '#feca57' }
  ];

  // Mock trend data (can be enhanced with real historical data from backend)
  const trendData = [
    { date: '2026-02-01', positive: stats?.percentages?.positive || 0, negative: stats?.percentages?.negative || 0, neutral: stats?.percentages?.neutral || 0 },
    { date: '2026-02-06', positive: stats?.percentages?.positive || 0, negative: stats?.percentages?.negative || 0, neutral: stats?.percentages?.neutral || 0 }
  ];

  // Download/export handler
  const handleExportOld = () => {
    alert('Exported analytics data!');
  };

  return (
    <>
      <div className="dashboard-bg" />
      <div className={`dashboard-container${dark ? ' dark' : ''}`}> 
      <div className="dashboard-header" style={{justifyContent: 'space-between'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
          <span style={{ fontSize: 38, marginRight: 8 }}>👤</span>
          <div>
            <h1 style={{margin: 0}}>📊 News Analytics Dashboard</h1>
            <p style={{margin: 0}}>Welcome! Here is a quick overview of news sentiment and language trends.</p>
          </div>
        </div>
        <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
          <button className="refresh-btn" onClick={handleExport} disabled={exporting} title="Export Data">
            {exporting ? '⏳ Exporting...' : '⬇️ Export'}
          </button>
          <button className="refresh-btn" onClick={() => setDark(d => !d)} title="Toggle Theme">
            {dark ? '🌞 Light' : '🌙 Dark'}
          </button>
        </div>
      </div>

      <div className="stats-grid">
        {statsCards.map((stat, idx) => (
          <div className="stat-card" key={idx} style={{ borderLeft: `6px solid ${stat.color}` }}>
            <div className="stat-icon" style={{ background: `${stat.color}22` }}>{stat.icon}</div>
            <div className="stat-content">
              <div className="stat-label">{stat.label}</div>
              <div className="stat-value">{stat.value}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="charts-grid">
        <div className="chart-card large">
          <div className="chart-header">
            <h3>📈 Sentiment Trend</h3>
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="positive" stroke="#43e97b" strokeWidth={3} isAnimationActive={true} />
              <Line type="monotone" dataKey="negative" stroke="#fa709a" strokeWidth={3} isAnimationActive={true} />
              <Line type="monotone" dataKey="neutral" stroke="#feca57" strokeWidth={3} isAnimationActive={true} />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="chart-card">
          <div className="chart-header">
            <h3>🥧 Sentiment Distribution</h3>
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label isAnimationActive={true}>
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="chart-card">
          <div className="chart-header">
            <h3>📊 Recent Trend</h3>
          </div>
          <div style={{ padding: '20px', textAlign: 'center' }}>
            {stats ? (
              <>
                <div style={{ fontSize: '2.5rem', marginBottom: '10px' }}>
                  {stats.recent_trend === 'positive' ? '📈' : stats.recent_trend === 'negative' ? '📉' : '➡️'}
                </div>
                <div style={{ fontSize: '1.5rem', fontWeight: 'bold', textTransform: 'capitalize', color: stats.recent_trend === 'positive' ? '#43e97b' : stats.recent_trend === 'negative' ? '#fa709a' : '#feca57' }}>
                  {stats.recent_trend}
                </div>
                <div style={{ marginTop: '10px', color: '#888' }}>
                  Trend based on last 10 analyses
                </div>
              </>
            ) : (
              <div style={{ color: '#888' }}>No data available</div>
            )}
          </div>
        </div>
      </div>

      <div className="recent-news-section">
        <div className="section-header">
          <h3>📰 Recent News</h3>
        </div>
        <div className="news-grid">
          {recentNews.length > 0 ? (
            recentNews.map((news, idx) => (
              <div className="news-card" key={idx}>
                <div className="news-header">
                  <span className="news-category">{news.source || 'General'}</span>
                </div>
                <div className="news-title">{news.title}</div>
                <div className="news-meta">
                  <span>📅 {news.publishedAt ? new Date(news.publishedAt).toLocaleDateString() : 'N/A'}</span>
                  <span>✍️ {news.author || 'Unknown'}</span>
                </div>
                <div>{news.description || news.content?.substring(0, 100) + '...' || 'No description available'}</div>
              </div>
            ))
          ) : (
            <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '40px', color: '#888' }}>
              No recent news available. Try analyzing some articles!
            </div>
          )}
        </div>
      </div>
      </div>
    </>
  );
}

export default Dashboard;