import React, { createContext, useContext, useState, useEffect } from 'react';

const LanguageContext = createContext();

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
};

// Translation dictionary
const translations = {
  en: {
    // Navigation
    home: 'Home',
    news: 'All News',
    analytics: 'Analytics',
    upload: 'Upload',
    profile: 'Profile',
    settings: 'Settings',
    history: 'History',
    dashboard: 'Dashboard',
    logout: 'Logout',
    
    // Common
    search: 'Search',
    filter: 'Filter',
    export: 'Export',
    delete: 'Delete',
    edit: 'Edit',
    save: 'Save',
    cancel: 'Cancel',
    loading: 'Loading...',
    noData: 'No data available',
    
    // Auth
    login: 'Login',
    register: 'Register',
    email: 'Email',
    password: 'Password',
    name: 'Name',
    forgotPassword: 'Forgot Password?',
    
    // Sentiment
    positive: 'Positive',
    negative: 'Negative',
    neutral: 'Neutral',
    sentiment: 'Sentiment',
    
    // Messages
    loginSuccess: 'Login successful!',
    logoutSuccess: 'Logged out successfully!',
    bookmarkAdded: 'Bookmark added!',
    bookmarkRemoved: 'Bookmark removed!',
    profileUpdated: 'Profile updated successfully!',
    settingsSaved: 'Settings saved!',
  },
  hi: {
    // Navigation
    home: 'होम',
    news: 'सभी समाचार',
    analytics: 'विश्लेषण',
    upload: 'अपलोड',
    profile: 'प्रोफ़ाइल',
    settings: 'सेटिंग्स',
    history: 'इतिहास',
    dashboard: 'डैशबोर्ड',
    logout: 'लॉग आउट',
    
    // Common
    search: 'खोजें',
    filter: 'फ़िल्टर',
    export: 'निर्यात',
    delete: 'हटाएं',
    edit: 'संपादित करें',
    save: 'सहेजें',
    cancel: 'रद्द करें',
    loading: 'लोड हो रहा है...',
    noData: 'कोई डेटा उपलब्ध नहीं',
    
    // Auth
    login: 'लॉगिन',
    register: 'रजिस्टर',
    email: 'ईमेल',
    password: 'पासवर्ड',
    name: 'नाम',
    forgotPassword: 'पासवर्ड भूल गए?',
    
    // Sentiment
    positive: 'सकारात्मक',
    negative: 'नकारात्मक',
    neutral: 'तटस्थ',
    sentiment: 'भावना',
    
    // Messages
    loginSuccess: 'लॉगिन सफल!',
    logoutSuccess: 'लॉग आउट सफल!',
    bookmarkAdded: 'बुकमार्क जोड़ा गया!',
    bookmarkRemoved: 'बुकमार्क हटाया गया!',
    profileUpdated: 'प्रोफ़ाइल अपडेट हो गया!',
    settingsSaved: 'सेटिंग्स सहेजी गईं!',
  },
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(() => {
    const saved = localStorage.getItem('appLanguage');
    return saved || 'en';
  });

  useEffect(() => {
    localStorage.setItem('appLanguage', language);
    document.documentElement.setAttribute('lang', language);
  }, [language]);

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'en' ? 'hi' : 'en');
  };

  const t = (key) => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};
