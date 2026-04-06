import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  AreaChart, Area, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import { format, subDays } from 'date-fns';
import { analysisAPI, getErrorMessage } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import '../styles/AnalyticsPage.css';

function AnalyticsPage() {
  const [dateRange, setDateRange] = useState('7days');
  const [category, setCategory] = useState('all');
  const [language, setLanguage] = useState('all');
  const [customDateStart, setCustomDateStart] = useState('');
  const [customDateEnd, setCustomDateEnd] = useState('');
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    // Check authentication before loading data
    if (!user) {
      showToast?.('Please log in to view detailed analytics', 'info');
      navigate('/login');
      return;
    }
    loadAnalytics();
  }, [user]);

  const loadAnalytics = async () => {
    try {
      setLoading(true);
      const data = await analysisAPI.getStats();
      setStats(data);
    } catch (error) {
      console.error('Failed to load analytics:', getErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  // Mock data - Replace with real API
  const sentimentTrend = [
    { date: '2026-01-01', positive: 65, negative: 20, neutral: 15 },
    { date: '2026-01-02', positive: 70, negative: 18, neutral:  12 },
    { date: '2026-01-03', positive: 68, negative: 22, neutral:  10 },
    { date: '2026-01-04', positive: 75, negative: 15, neutral:  10 },
    { date: '2026-01-05', positive: 72, negative: 20, neutral:  8 },
    { date: '2026-01-06', positive: 78, negative:  14, neutral: 8 },
    { date: '2026-01-07', positive: 80, negative: 12, neutral: 8 }
  ];

  const categoryData = [
    { name: 'Politics', positive: 45, negative: 35, neutral: 20 },
    { name: 'Business', positive: 65, negative: 20, neutral: 15 },
    { name: 'Technology', positive: 80, negative: 10, neutral:  10 },
    { name: 'Sports', positive: 70, negative: 15, neutral: 15 },
    { name: 'Entertainment', positive: 75, negative: 12, neutral: 13 },
    { name: 'Health', positive: 68, negative:  18, neutral: 14 }
  ];

  const languageDistribution = [
    { name: 'English', value: 45, color: '#667eea' },
    { name: 'Hindi', value: 30, color: '#f093fb' },
    { name:  'Marathi', value: 12, color: '#4facfe' },
    { name:  'Gujarati', value:  8, color: '#43e97b' },
    { name: 'Tamil', value: 5, color: '#fa709a' }
  ];

  const hourlyActivity = [
    { hour: '00:00', count: 45 },
    { hour: '03:00', count: 20 },
    { hour: '06:00', count: 80 },
    { hour: '09:00', count: 150 },
    { hour: '12:00', count: 200 },
    { hour: '15:00', count: 180 },
    { hour: '18:00', count: 220 },
    { hour: '21:00', count: 160 }
  ];

  const sentimentScore = [
    { subject: 'Accuracy', A: 95, fullMark: 100 },
    { subject: 'Speed', A: 88, fullMark: 100 },
    { subject: 'Coverage', A: 92, fullMark: 100 },
    { subject: 'Reliability', A: 90, fullMark: 100 },
    { subject: 'Insight', A: 85, fullMark: 100 }
  ];

  const topKeywords = [
    { word: 'economy', count: 450, sentiment: 'positive' },
    { word: 'growth', count: 380, sentiment: 'positive' },
    { word: 'crisis', count: 320, sentiment:  'negative' },
    { word: 'innovation', count: 290, sentiment:  'positive' },
    { word: 'challenge', count: 260, sentiment: 'neutral' },
    { word: 'success', count: 240, sentiment: 'positive' },
    { word: 'failure', count: 210, sentiment: 'negative' },
    { word: 'opportunity', count: 190, sentiment:  'positive' }
  ];

  const handleExport = (format) => {
    alert(`Exporting data as ${format. toUpperCase()}...`);
    // Implement actual export logic
  };

  const getSentimentColor = (sentiment) => {
    switch(sentiment) {
      case 'positive': return '#43e97b';
      case 'negative': return '#fa709a';
      case 'neutral': return '#feca57';
      default: return '#999';
    }
  };

  return (
    <div className="analytics-page">
      {/* Header with Filters */}
      <div className="analytics-header">
        <div className="header-content">
          <h1>📊 Advanced Analytics</h1>
          <p>Deep insights into news sentiment patterns and trends</p>
        </div>

        <div className="analytics-filters">
          <select 
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="filter-select"
          >
            <option value="24hours">Last 24 Hours</option>
            <option value="7days">Last 7 Days</option>
            <option value="30days">Last 30 Days</option>
            <option value="90days">Last 90 Days</option>
            <option value="custom">Custom Range 📅</option>
          </select>

          {dateRange === 'custom' && (
            <div className="custom-date-picker" style={{display: 'flex', gap: '10px', marginTop: '10px'}}>
              <input
                type="date"
                value={customDateStart}
                onChange={(e) => setCustomDateStart(e.target.value)}
                style={{padding: '8px 12px', borderRadius: '8px', border: '1px solid #ddd'}}
                placeholder="Start Date"
              />
              <span style={{alignSelf: 'center'}}>to</span>
              <input
                type="date"
                value={customDateEnd}
                onChange={(e) => setCustomDateEnd(e.target.value)}
                style={{padding: '8px 12px', borderRadius: '8px', border: '1px solid #ddd'}}
                placeholder="End Date"
              />
              <button 
                onClick={() => alert(`Fetching data from ${customDateStart} to ${customDateEnd}`)}
                style={{padding: '8px 16px', borderRadius: '8px', border: 'none', background: '#667eea', color: 'white', cursor: 'pointer'}}
              >
                Apply
              </button>
            </div>
          )}

          <select 
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="filter-select"
          >
            <option value="all">All Categories</option>
            <option value="politics">Politics</option>
            <option value="business">Business</option>
            <option value="technology">Technology</option>
            <option value="sports">Sports</option>
            <option value="entertainment">Entertainment</option>
          </select>

          <select 
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="filter-select"
          >
            <option value="all">All Languages</option>
            <option value="en">English</option>
            <option value="hi">Hindi</option>
            <option value="mr">Marathi</option>
            <option value="gu">Gujarati</option>
          </select>

          <div className="export-buttons">
            <button 
              className="export-btn"
              onClick={() => handleExport('csv')}
            >
              <span>📄</span>
              CSV
            </button>
            <button 
              className="export-btn"
              onClick={() => handleExport('pdf')}
            >
              <span>📕</span>
              PDF
            </button>
            <button 
              className="export-btn"
              onClick={() => window.print()}
              style={{background:'#667eea',color:'white'}}
            >
              <span>🖨️</span>
              Print
            </button>
          </div>
        </div>
      </div>

      {/* Key Metrics Cards */}
      <div className="metrics-grid">
        {[
          { icon: '📰', label: 'Total Articles', value: '12,458', change: '+12%', positive: true },
          { icon: '😊', label: 'Avg Positive', value: '68%', change: '+5%', positive: true },
          { icon: '⚡', label: 'Processing Speed', value: '0.8s', change: '-15%', positive: true },
          { icon: '🎯', label: 'Accuracy Rate', value: '95.2%', change: '+2%', positive: true }
        ].map((metric, idx) => (
          <div key={idx} className="metric-card">
            <div className="metric-icon">{metric.icon}</div>
            <div className="metric-content">
              <p className="metric-label">{metric.label}</p>
              <h2 className="metric-value">{metric.value}</h2>
              <span className={`metric-change ${metric.positive ? 'positive' : 'negative'}`}>
                {metric.positive ? '↑' : '↓'} {metric.change}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="charts-container">
        {/* Sentiment Trend - Area Chart */}
        <div className="chart-box large">
          <div className="chart-header">
            <h3>📈 Sentiment Trend Over Time</h3>
            <div className="chart-actions">
              <button className="chart-action-btn">⚙️</button>
              <button className="chart-action-btn">⬇️</button>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={350}>
            <AreaChart data={sentimentTrend}>
              <defs>
                <linearGradient id="colorPositive" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#43e97b" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#43e97b" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorNegative" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#fa709a" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#fa709a" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorNeutral" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#feca57" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#feca57" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis 
                dataKey="date" 
                tickFormatter={(date) => format(new Date(date), 'MMM dd')}
                stroke="#999"
              />
              <YAxis stroke="#999" />
              <Tooltip />
              <Legend />
              <Area 
                type="monotone" 
                dataKey="positive" 
                stroke="#43e97b" 
                fillOpacity={1}
                fill="url(#colorPositive)" 
              />
              <Area 
                type="monotone" 
                dataKey="negative" 
                stroke="#fa709a" 
                fillOpacity={1}
                fill="url(#colorNegative)" 
              />
              <Area 
                type="monotone" 
                dataKey="neutral" 
                stroke="#feca57" 
                fillOpacity={1}
                fill="url(#colorNeutral)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Category Analysis - Bar Chart */}
        <div className="chart-box">
          <div className="chart-header">
            <h3>📂 Sentiment by Category</h3>
          </div>
          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={categoryData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="name" stroke="#999" />
              <YAxis stroke="#999" />
              <Tooltip />
              <Legend />
              <Bar dataKey="positive" fill="#43e97b" radius={[8, 8, 0, 0]} />
              <Bar dataKey="negative" fill="#fa709a" radius={[8, 8, 0, 0]} />
              <Bar dataKey="neutral" fill="#feca57" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Language Distribution - Pie Chart */}
        <div className="chart-box">
          <div className="chart-header">
            <h3>🌐 Language Distribution</h3>
          </div>
          <ResponsiveContainer width="100%" height={350}>
            <PieChart>
              <Pie
                data={languageDistribution}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                outerRadius={120}
                fill="#8884d8"
                dataKey="value"
              >
                {languageDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Hourly Activity - Line Chart */}
        <div className="chart-box">
          <div className="chart-header">
            <h3>⏰ Hourly Activity Pattern</h3>
          </div>
          <ResponsiveContainer width="100%" height={350}>
            <LineChart data={hourlyActivity}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="hour" stroke="#999" />
              <YAxis stroke="#999" />
              <Tooltip />
              <Line 
                type="monotone" 
                dataKey="count" 
                stroke="#667eea" 
                strokeWidth={3}
                dot={{ r: 6, fill: '#667eea' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Performance Radar */}
        <div className="chart-box">
          <div className="chart-header">
            <h3>🎯 Performance Metrics</h3>
          </div>
          <ResponsiveContainer width="100%" height={350}>
            <RadarChart data={sentimentScore}>
              <PolarGrid stroke="#e0e0e0" />
              <PolarAngleAxis dataKey="subject" stroke="#666" />
              <PolarRadiusAxis stroke="#999" />
              <Radar 
                name="Score" 
                dataKey="A" 
                stroke="#667eea" 
                fill="#667eea" 
                fillOpacity={0.6} 
              />
              <Tooltip />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Top Keywords Section */}
      <div className="keywords-analysis">
        <div className="section-header">
          <h3>🔑 Top Keywords & Trends</h3>
          <button className="view-all-btn">View All →</button>
        </div>
        <div className="keywords-grid">
          {topKeywords.map((keyword, idx) => (
            <div key={idx} className="keyword-item">
              <div className="keyword-rank">#{idx + 1}</div>
              <div className="keyword-info">
                <h4>{keyword.word}</h4>
                <p>{keyword.count} mentions</p>
              </div>
              <div 
                className="keyword-sentiment"
                style={{ background: `${getSentimentColor(keyword.sentiment)}20`, color: getSentimentColor(keyword.sentiment) }}
              >
                {keyword.sentiment}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Summary Stats */}
      <div className="summary-section">
        <h3>📋 Summary Report</h3>
        <div className="summary-grid">
          <div className="summary-card">
            <h4>Total News Analyzed</h4>
            <p className="summary-value">12,458</p>
            <span className="summary-period">Last 7 days</span>
          </div>
          <div className="summary-card">
            <h4>Average Sentiment Score</h4>
            <p className="summary-value positive">+68%</p>
            <span className="summary-period">Trending positive</span>
          </div>
          <div className="summary-card">
            <h4>Most Active Category</h4>
            <p className="summary-value">Technology</p>
            <span className="summary-period">2,340 articles</span>
          </div>
          <div className="summary-card">
            <h4>Peak Analysis Time</h4>
            <p className="summary-value">18:00 - 20:00</p>
            <span className="summary-period">Evening hours</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AnalyticsPage;