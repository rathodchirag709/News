# Frontend API Integration Guide

## How to Update Frontend Components to Use Real Backend

All the backend APIs are ready! Here's how to use them in your React components:

## 📦 Import the API Service

```javascript
import { authAPI, newsAPI, analysisAPI, exportAPI, getErrorMessage } from '../services/api';
```

## 🔐 Authentication

### Register User

```javascript
const handleRegister = async (e) => {
  e.preventDefault();
  try {
    const result = await authAPI.register({
      name: formData.name,
      email: formData.email,
      password: formData.password
    });
    
    // Token and user data are automatically stored in localStorage
    console.log('Registered:', result.user);
    navigate('/dashboard');
  } catch (error) {
    console.error('Registration failed:', getErrorMessage(error));
    setError(getErrorMessage(error));
  }
};
```

### Login User

```javascript
const handleLogin = async (e) => {
  e.preventDefault();
  try {
    const result = await authAPI.login({
      email: formData.email,
      password: formData.password
    });
    
    console.log('Logged in:', result.user);
    navigate('/dashboard');
  } catch (error) {
    console.error('Login failed:', getErrorMessage(error));
    setError(getErrorMessage(error));
  }
};
```

### Logout User

```javascript
const handleLogout = () => {
  authAPI.logout(); // Clears token and redirects to login
};
```

### Check Authentication

```javascript
useEffect(() => {
  if (!authAPI.isAuthenticated()) {
    navigate('/login');
  }
}, []);
```

## 📰 News Fetching

### Fetch News by Topic

```javascript
const fetchNews = async () => {
  try {
    setLoading(true);
    const result = await newsAPI.getNews({
      topic: 'technology',
      language: 'en',
      page: 1,
      page_size: 20
    });
    
    setArticles(result.articles);
    setTotalResults(result.totalResults);
  } catch (error) {
    console.error('Failed to fetch news:', getErrorMessage(error));
  } finally {
    setLoading(false);
  }
};
```

### Search News

```javascript
const searchNews = async (query) => {
  try {
    setLoading(true);
    const result = await newsAPI.search(query, {
      language: 'en',
      sort_by: 'publishedAt',
      page: 1
    });
    
    setSearchResults(result.articles);
  } catch (error) {
    console.error('Search failed:', getErrorMessage(error));
  } finally {
    setLoading(false);
  }
};
```

### Get News Categories

```javascript
const loadCategories = async () => {
  try {
    const categories = await newsAPI.getCategories();
    setCategories(categories);
  } catch (error) {
    console.error('Failed to load categories:', getErrorMessage(error));
  }
};
```

## 🤖 Sentiment Analysis

### Analyze Text (Authenticated)

```javascript
const analyzeArticle = async (article) => {
  try {
    setAnalyzing(true);
    const result = await analysisAPI.analyze({
      text: article.content || article.description,
      title: article.title,
      article_id: article.id
    });
    
    console.log('Analysis result:', result);
    setSentiment(result.sentiment);
    setScore(result.sentiment_scores.combined_score);
    setConfidence(result.sentiment_scores.confidence);
  } catch (error) {
    console.error('Analysis failed:', getErrorMessage(error));
  } finally {
    setAnalyzing(false);
  }
};
```

### Quick Analysis (No Auth Required - Demo Mode)

```javascript
const quickAnalyze = async (text) => {
  try {
    const result = await analysisAPI.quickAnalyze({
      text: text,
      title: 'Quick Analysis'
    });
    
    return {
      sentiment: result.sentiment,
      score: result.score,
      confidence: result.confidence
    };
  } catch (error) {
    console.error('Quick analysis failed:', getErrorMessage(error));
  }
};
```

### Get Analysis History

```javascript
const loadHistory = async () => {
  try {
    setLoading(true);
    const history = await analysisAPI.getHistory();
    setHistoryData(history);
  } catch (error) {
    console.error('Failed to load history:', getErrorMessage(error));
  } finally {
    setLoading(false);
  }
};
```

### Get Analytics Statistics

```javascript
const loadStats = async () => {
  try {
    const stats = await analysisAPI.getStats();
    
    setTotalAnalyses(stats.total_analyses);
    setSentimentDistribution(stats.sentiment_distribution);
    setAverageScore(stats.average_score);
    setRecentTrend(stats.recent_trend);
  } catch (error) {
    console.error('Failed to load stats:', getErrorMessage(error));
  }
};
```

## 📊 Export Functionality

### Export to PDF

```javascript
const exportToPDF = async () => {
  try {
    setExporting(true);
    await exportAPI.exportAndDownload('pdf');
    toast.success('PDF exported successfully!');
  } catch (error) {
    console.error('Export failed:', getErrorMessage(error));
    toast.error('Failed to export PDF');
  } finally {
    setExporting(false);
  }
};
```

### Export to Excel

```javascript
const exportToExcel = async () => {
  try {
    await exportAPI.exportAndDownload('excel');
    toast.success('Excel file exported!');
  } catch (error) {
    console.error('Export failed:', getErrorMessage(error));
  }
};
```

### Export to CSV

```javascript
const exportToCSV = async () => {
  try {
    await exportAPI.exportAndDownload('csv');
    toast.success('CSV file exported!');
  } catch (error) {
    console.error('Export failed:', getErrorMessage(error));
  }
};
```

### Export Specific Analyses

```javascript
const exportSelected = async (format, selectedIds) => {
  try {
    await exportAPI.exportAndDownload(format, selectedIds);
  } catch (error) {
    console.error('Export failed:', getErrorMessage(error));
  }
};
```

## 🏥 Health Check

```javascript
const checkBackendHealth = async () => {
  try {
    const health = await healthAPI.check();
    console.log('Backend is healthy:', health);
    setBackendStatus('online');
  } catch (error) {
    console.log('Backend is offline');
    setBackendStatus('offline');
  }
};
```

## 🎯 Complete Component Example

Here's a complete example of a component using all the APIs:

```javascript
import React, { useState, useEffect } from 'react';
import { newsAPI, analysisAPI, exportAPI, getErrorMessage } from '../services/api';

const NewsAnalysisPage = () => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [analysisResult, setAnalysisResult] = useState(null);

  // Load news on mount
  useEffect(() => {
    loadNews();
  }, []);

  const loadNews = async () => {
    try {
      setLoading(true);
      const result = await newsAPI.getNews({
        topic: 'technology',
        page_size: 10
      });
      setArticles(result.articles);
    } catch (error) {
      console.error('Failed to load news:', getErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  const analyzeArticle = async (article) => {
    try {
      setAnalyzing(true);
      setSelectedArticle(article);
      
      const result = await analysisAPI.analyze({
        text: article.content || article.description,
        title: article.title
      });
      
      setAnalysisResult(result);
    } catch (error) {
      console.error('Analysis failed:', getErrorMessage(error));
    } finally {
      setAnalyzing(false);
    }
  };

  const handleExport = async (format) => {
    try {
      await exportAPI.exportAndDownload(format);
      alert(`Exported to ${format.toUpperCase()}!`);
    } catch (error) {
      alert('Export failed: ' + getErrorMessage(error));
    }
  };

  return (
    <div className="news-analysis-page">
      <h1>News Sentiment Analysis</h1>
      
      {/* Export Buttons */}
      <div className="export-buttons">
        <button onClick={() => handleExport('pdf')}>Export PDF</button>
        <button onClick={() => handleExport('excel')}>Export Excel</button>
        <button onClick={() => handleExport('csv')}>Export CSV</button>
      </div>

      {/* Articles List */}
      <div className="articles">
        {loading ? (
          <p>Loading news...</p>
        ) : (
          articles.map((article, index) => (
            <div key={index} className="article-card">
              <h3>{article.title}</h3>
              <p>{article.description}</p>
              <button onClick={() => analyzeArticle(article)}>
                Analyze Sentiment
              </button>
            </div>
          ))
        )}
      </div>

      {/* Analysis Result */}
      {analyzing && <p>Analyzing...</p>}
      
      {analysisResult && (
        <div className="analysis-result">
          <h2>Analysis Result</h2>
          <p>Article: {selectedArticle?.title}</p>
          <p>Sentiment: {analysisResult.sentiment}</p>
          <p>Score: {analysisResult.sentiment_scores.combined_score}</p>
          <p>Confidence: {analysisResult.sentiment_scores.confidence}%</p>
          <p>TextBlob Score: {analysisResult.sentiment_scores.textblob_score}</p>
          <p>VADER Score: {analysisResult.sentiment_scores.vader_score}</p>
        </div>
      )}
    </div>
  );
};

export default NewsAnalysisPage;
```

## 🔄 Updating Existing Components

### 1. Update LoginPage.jsx

Replace localStorage authentication with real API:

```javascript
// Old way (remove this):
// localStorage.setItem('user', JSON.stringify(user));

// New way:
const handleLogin = async (e) => {
  e.preventDefault();
  try {
    await authAPI.login(credentials);
    navigate('/dashboard');
  } catch (error) {
    setError(getErrorMessage(error));
  }
};
```

### 2. Update RegisterPage.jsx

```javascript
const handleRegister = async (e) => {
  e.preventDefault();
  try {
    await authAPI.register(formData);
    navigate('/dashboard');
  } catch (error) {
    setError(getErrorMessage(error));
  }
};
```

### 3. Update AllNewsPage.jsx

```javascript
useEffect(() => {
  const fetchNews = async () => {
    try {
      const result = await newsAPI.getNews({
        topic: selectedTopic,
        page: currentPage
      });
      setNews(result.articles);
    } catch (error) {
      console.error(getErrorMessage(error));
    }
  };
  fetchNews();
}, [selectedTopic, currentPage]);
```

### 4. Update AnalyticsPage.jsx

```javascript
useEffect(() => {
  const loadAnalytics = async () => {
    try {
      const stats = await analysisAPI.getStats();
      setStatistics(stats);
    } catch (error) {
      console.error(getErrorMessage(error));
    }
  };
  loadAnalytics();
}, []);
```

### 5. Update HistoryPage.jsx

```javascript
useEffect(() => {
  const loadHistory = async () => {
    try {
      const history = await analysisAPI.getHistory();
      setHistoryData(history);
    } catch (error) {
      console.error(getErrorMessage(error));
    }
  };
  loadHistory();
}, []);

// Add export buttons
const handleExport = async (format) => {
  await exportAPI.exportAndDownload(format);
};
```

## 🚨 Error Handling Best Practices

Always wrap API calls in try-catch:

```javascript
const fetchData = async () => {
  try {
    const result = await someAPI.method();
    // Handle success
  } catch (error) {
    // Use getErrorMessage utility
    const message = getErrorMessage(error);
    console.error('Error:', message);
    // Show to user via toast/alert
    toast.error(message);
  } finally {
    // Always cleanup (like setLoading(false))
    setLoading(false);
  }
};
```

## ✅ Next Steps

1. **Update AuthContext** to use real API instead of localStorage
2. **Update all pages** to fetch data from backend
3. **Remove dummy data** from components
4. **Test authentication** flow
5. **Test news fetching** and analysis
6. **Test export functionality**

All backend APIs are ready and working! The servers are running:
- **Backend:** http://localhost:5000
- **Frontend:** http://localhost:3003

Just update your React components to use the API service layer and everything will work with real data! 🚀
