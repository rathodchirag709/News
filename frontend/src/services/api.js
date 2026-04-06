/**
 * API Service Layer
 * Handles all backend API communications with proper error handling
 */

import axios from 'axios';

// Base API configuration
const API_BASE_URL = 'http://localhost:5000/api';

// Create axios instance with base configuration
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 30000, // 30 seconds
});

// Request interceptor to add JWT token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid - clear auth and redirect to login
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// ====================
// Authentication APIs
// ====================

export const authAPI = {
  /**
   * Register a new user
   * @param {Object} userData - {name, email, password}
   * @returns {Promise<Object>} User data and token
   */
  register: async (userData) => {
    try {
      const response = await api.post('/auth/register', userData);
      if (response.data.token) {
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('user', JSON.stringify(response.data.user));
      }
      return response.data;
    } catch (error) {
      throw error.response?.data || { error: 'Registration failed' };
    }
  },

  /**
   * Login user
   * @param {Object} credentials - {email, password}
   * @returns {Promise<Object>} User data and token
   */
  login: async (credentials) => {
    try {
      const response = await api.post('/auth/login', credentials);
      if (response.data.token) {
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('user', JSON.stringify(response.data.user));
      }
      return response.data;
    } catch (error) {
      throw error.response?.data || { error: 'Login failed' };
    }
  },

  /**
   * Logout user
   */
  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/login';
  },

  /**
   * Get current user from localStorage
   * @returns {Object|null} User data
   */
  getCurrentUser: () => {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  },

  /**
   * Check if user is authenticated
   * @returns {boolean}
   */
  isAuthenticated: () => {
    return !!localStorage.getItem('token');
  },
};

// ====================
// News APIs
// ====================

export const newsAPI = {
  /**
   * Fetch news articles
   * @param {Object} params - {topic, language, page, page_size}
   * @returns {Promise<Object>} News articles
   */
  getNews: async (params = {}) => {
    try {
      const response = await api.get('/news', { params });
      return response.data;
    } catch (error) {
      throw error.response?.data || { error: 'Failed to fetch news' };
    }
  },

  /**
   * Search news articles
   * @param {string} query - Search query
   * @param {Object} params - {language, sort_by, page, page_size}
   * @returns {Promise<Object>} Search results
   */
  search: async (query, params = {}) => {
    try {
      const response = await api.get('/news/search', {
        params: { q: query, ...params },
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || { error: 'Search failed' };
    }
  },

  /**
   * Get available news categories
   * @returns {Promise<Array>} Categories list
   */
  getCategories: async () => {
    try {
      const response = await api.get('/news/categories');
      return response.data.categories;
    } catch (error) {
      throw error.response?.data || { error: 'Failed to fetch categories' };
    }
  },

  /**
   * Analyze text sentiment (requires authentication)
   * @param {Object} data - {text, title, article_id}
   * @returns {Promise<Object>} Analysis results
   */
  analyzeText: async (data) => {
    try {
      const response = await api.post('/analyze', data);
      return response.data;
    } catch (error) {
      throw error.response?.data || { error: 'Analysis failed' };
    }
  },
};

// ====================
// Analysis APIs
// ====================

export const analysisAPI = {
  /**
   * Analyze text sentiment (requires authentication)
   * @param {Object} data - {text, title, article_id}
   * @returns {Promise<Object>} Analysis results
   */
  analyze: async (data) => {
    try {
      const response = await api.post('/analyze', data);
      return response.data;
    } catch (error) {
      throw error.response?.data || { error: 'Analysis failed' };
    }
  },

  /**
   * Quick analyze without authentication (demo mode)
   * @param {Object} data - {text, title}
   * @returns {Promise<Object>} Analysis results
   */
  quickAnalyze: async (data) => {
    try {
      const response = await api.post('/analyze/quick', data);
      return response.data;
    } catch (error) {
      throw error.response?.data || { error: 'Quick analysis failed' };
    }
  },

  /**
   * Get user's analysis history
   * @returns {Promise<Array>} History of analyses
   */
  getHistory: async () => {
    try {
      const response = await api.get('/history');
      return response.data.history || [];
    } catch (error) {
      throw error.response?.data || { error: 'Failed to fetch history' };
    }
  },

  /**
   * Get analytics statistics
   * @returns {Promise<Object>} Statistics data
   */
  getStats: async () => {
    try {
      const response = await api.get('/analytics/stats');
      return response.data;
    } catch (error) {
      throw error.response?.data || { error: 'Failed to fetch statistics' };
    }
  },
};

// ====================
// History API (Legacy Support)
// ====================

export const historyAPI = {
  /**
   * Get user's analysis history
   * @returns {Promise<Array>} History of analyses
   */
  getHistory: async () => {
    try {
      const response = await api.get('/history');
      return response.data.history || [];
    } catch (error) {
      throw error.response?.data || { error: 'Failed to fetch history' };
    }
  },
};

// ====================
// Export APIs
// ====================

export const exportAPI = {
  /**
   * Export analysis data
   * @param {string} format - 'pdf', 'excel', or 'csv'
   * @param {Array} analysisIds - Optional array of specific analysis IDs
   * @returns {Promise<Blob>} File blob
   */
  export: async (format = 'pdf', analysisIds = []) => {
    try {
      const response = await api.post(
        '/export',
        { format, analysis_ids: analysisIds },
        { responseType: 'blob' }
      );
      return response.data;
    } catch (error) {
      throw error.response?.data || { error: 'Export failed' };
    }
  },

  /**
   * Download exported file
   * @param {Blob} blob - File blob
   * @param {string} filename - File name with extension
   */
  download: (blob, filename) => {
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  },

  /**
   * Export and download in one call
   * @param {string} format - 'pdf', 'excel', or 'csv'
   * @param {Array} analysisIds - Optional specific analysis IDs
   */
  exportAndDownload: async (format = 'pdf', analysisIds = []) => {
    try {
      const blob = await exportAPI.export(format, analysisIds);
      const extension = format === 'excel' ? 'xlsx' : format;
      const filename = `sentiment_analysis_${new Date().toISOString().split('T')[0]}.${extension}`;
      exportAPI.download(blob, filename);
    } catch (error) {
      throw error;
    }
  },
};

// ====================
// Health Check
// ====================

export const healthAPI = {
  /**
   * Check if backend is healthy
   * @returns {Promise<Object>} Health status
   */
  check: async () => {
    try {
      const response = await api.get('/health');
      return response.data;
    } catch (error) {
      throw error.response?.data || { error: 'Health check failed' };
    }
  },
};

// ====================
// Error Handler Utility
// ====================

/**
 * Extract error message from API error
 * @param {Error} error - Error object
 * @returns {string} User-friendly error message
 */
export const getErrorMessage = (error) => {
  // Network errors
  if (error.code === 'ECONNABORTED' || error.message === 'Network Error') {
    return 'Unable to connect to server. Please check your internet connection.';
  }
  
  // Timeout errors
  if (error.code === 'ETIMEDOUT' || error.message?.includes('timeout')) {
    return 'Request timed out. Please try again.';
  }
  
  // API error responses
  if (error.response) {
    const status = error.response.status;
    const data = error.response.data;
    
    // Authentication errors
    if (status === 401) {
      return 'Your session has expired. Please log in again.';
    }
    
    // Permission errors
    if (status === 403) {
      return 'You don\'t have permission to access this resource.';
    }
    
    // Not found
    if (status === 404) {
      return 'The requested resource was not found.';
    }
    
    // Validation errors
    if (status === 422) {
      if (data?.error) return data.error;
      return 'Please check your input and try again.';
    }
    
    // Server errors
    if (status >= 500) {
      return 'Server error. Our team has been notified. Please try again later.';
    }
    
    // Extract message from response
    if (data?.error) return data.error;
    if (data?.message) return data.message;
    if (data?.details) return data.details;
  }
  
  // Fallback to original error handling
  if (error.error) return error.error;
  if (error.message) return error.message;
  if (error.details) return error.details;
  
  return 'Something went wrong. Please try again.';
};

// Export default api instance for custom requests
export default api;