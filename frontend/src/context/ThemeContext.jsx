import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
};

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => {
    // Check localStorage first
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) return savedTheme;
    
    // Auto-detect system preference
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
    return 'light';
  });

  const [scheduleEnabled, setScheduleEnabled] = useState(() => {
    const saved = localStorage.getItem('themeSchedule');
    return saved === 'true';
  });

  const [scheduleTime, setScheduleTime] = useState(() => {
    return localStorage.getItem('themeScheduleTime') || '20:00';
  });

  useEffect(() => {
    localStorage.setItem('theme', theme);
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Listen for system theme changes
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (e) => {
      if (!localStorage.getItem('theme')) {
        setTheme(e.matches ? 'dark' : 'light');
      }
    };
    
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  // Schedule-based theme switching
  useEffect(() => {
    if (!scheduleEnabled) return;

    const checkSchedule = () => {
      const now = new Date();
      const currentTime = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
      const [scheduleHour, scheduleMinute] = scheduleTime.split(':');
      
      if (currentTime === scheduleTime) {
        setTheme('dark');
      } else if (currentTime === '06:00') {
        setTheme('light');
      }
    };

    const interval = setInterval(checkSchedule, 60000); // Check every minute
    checkSchedule(); // Check immediately
    
    return () => clearInterval(interval);
  }, [scheduleEnabled, scheduleTime]);

  const toggleTheme = () => {
    setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light');
  };

  const enableSchedule = (enabled, time) => {
    setScheduleEnabled(enabled);
    localStorage.setItem('themeSchedule', enabled.toString());
    if (time) {
      setScheduleTime(time);
      localStorage.setItem('themeScheduleTime', time);
    }
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, scheduleEnabled, scheduleTime, enableSchedule }}>
      {children}
    </ThemeContext.Provider>
  );
};