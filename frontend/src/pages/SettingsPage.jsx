import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import '../styles/SettingsPage.css';

function SettingsPage() {
  const { user } = useAuth();
  
  const [settings, setSettings] = useState({
    // Appearance
    darkMode: false,
    compactView: false,
    animationsEnabled: true,
    
    // Notifications
    emailNotifications: true,
    pushNotifications: false,
    weeklyReport: true,
    newsAlerts: true,
    dailyDigest: false,
    sentimentAlerts: true,
    
    // Email Settings
    emailAddress: '',
    emailFrequency: 'daily', // 'instant', 'daily', 'weekly'
    digestTime: '09:00',
    
    // Language & Region
    defaultLanguage: 'english',
    region: 'india',
    timezone: 'Asia/Kolkata',
    
    // Privacy
    profileVisibility: 'public',
    showActivity: true,
    dataSharing: false,
    
    // Analysis
    autoAnalyze: true,
    confidenceThreshold: 70,
    saveHistory: true,
  });

  const [activeTab, setActiveTab] = useState('appearance');

  const handleToggle = (setting) => {
    setSettings({
      ...settings,
      [setting]: !settings[setting],
    });
  };

  const handleChange = (setting, value) => {
    setSettings({
      ... settings,
      [setting]: value,
    });
  };

  const handleSave = () => {
    alert('Settings saved successfully!');
  };

  const handleReset = () => {
    if (window.confirm('Reset all settings to default?')) {
      setSettings({
        darkMode: false,
        compactView: false,
        animationsEnabled: true,
        emailNotifications: true,
        pushNotifications: false,
        weeklyReport: true,
        newsAlerts: true,
        defaultLanguage: 'english',
        region: 'india',
        timezone: 'Asia/Kolkata',
        profileVisibility: 'public',
        showActivity: true,
        dataSharing: false,
        autoAnalyze: true,
        confidenceThreshold: 70,
        saveHistory: true,
      });
      alert('Settings reset to default! ');
    }
  };

  return (
    <div className="settings-page">
      <div className="settings-header">
        <h1>⚙️ Settings</h1>
        <p>Customize your NewsSense AI experience</p>
      </div>

      <div className="settings-container">
        {/* Sidebar Tabs */}
        <div className="settings-sidebar">
          <button
            className={`settings-tab ${activeTab === 'appearance' ? 'active' : ''}`}
            onClick={() => setActiveTab('appearance')}
          >
            <span className="tab-icon">🎨</span>
            <span className="tab-label">Appearance</span>
          </button>
          <button
            className={`settings-tab ${activeTab === 'notifications' ? 'active' : ''}`}
            onClick={() => setActiveTab('notifications')}
          >
            <span className="tab-icon">🔔</span>
            <span className="tab-label">Notifications</span>
          </button>
          <button
            className={`settings-tab ${activeTab === 'language' ? 'active' : ''}`}
            onClick={() => setActiveTab('language')}
          >
            <span className="tab-icon">🌍</span>
            <span className="tab-label">Language & Region</span>
          </button>
          <button
            className={`settings-tab ${activeTab === 'privacy' ? 'active' : ''}`}
            onClick={() => setActiveTab('privacy')}
          >
            <span className="tab-icon">🔒</span>
            <span className="tab-label">Privacy</span>
          </button>
          <button
            className={`settings-tab ${activeTab === 'analysis' ? 'active' : ''}`}
            onClick={() => setActiveTab('analysis')}
          >
            <span className="tab-icon">🤖</span>
            <span className="tab-label">Analysis</span>
          </button>
          <button
            className={`settings-tab ${activeTab === 'account' ? 'active' : ''}`}
            onClick={() => setActiveTab('account')}
          >
            <span className="tab-icon">👤</span>
            <span className="tab-label">Account</span>
          </button>
        </div>

        {/* Settings Content */}
        <div className="settings-content">
          {/* Appearance Settings */}
          {activeTab === 'appearance' && (
            <div className="settings-section">
              <h2>🎨 Appearance Settings</h2>
              <p className="section-description">Customize how NewsSense AI looks and feels</p>

              <div className="setting-item">
                <div className="setting-info">
                  <h3>🌙 Dark Mode</h3>
                  <p>Enable dark theme for reduced eye strain</p>
                </div>
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={settings.darkMode}
                    onChange={() => handleToggle('darkMode')}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>

              <div className="setting-item">
                <div className="setting-info">
                  <h3>📦 Compact View</h3>
                  <p>Show more content in less space</p>
                </div>
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={settings.compactView}
                    onChange={() => handleToggle('compactView')}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>

              <div className="setting-item">
                <div className="setting-info">
                  <h3>✨ Animations</h3>
                  <p>Enable smooth transitions and effects</p>
                </div>
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={settings.animationsEnabled}
                    onChange={() => handleToggle('animationsEnabled')}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>
            </div>
          )}

          {/* Notifications Settings */}
          {activeTab === 'notifications' && (
            <div className="settings-section">
              <h2>🔔 Notification Preferences</h2>
              <p className="section-description">Manage how and when you receive notifications</p>

              <div className="setting-item">
                <div className="setting-info">
                  <h3>📧 Email Notifications</h3>
                  <p>Receive updates via email</p>
                </div>
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={settings.emailNotifications}
                    onChange={() => handleToggle('emailNotifications')}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>

              {settings.emailNotifications && (
                <>
                  <div className="setting-item">
                    <div className="setting-info">
                      <h3>📮 Email Address</h3>
                      <p>Where to send notifications</p>
                    </div>
                    <input
                      type="email"
                      className="setting-input"
                      style={{padding: '10px', borderRadius: '8px', border: '1px solid #ddd', width: '300px'}}
                      placeholder="your-email@example.com"
                      value={settings.emailAddress}
                      onChange={(e) => handleChange('emailAddress', e.target.value)}
                    />
                  </div>

                  <div className="setting-item">
                    <div className="setting-info">
                      <h3>⏰ Email Frequency</h3>
                      <p>How often to send notifications</p>
                    </div>
                    <select
                      style={{padding: '10px', borderRadius: '8px', border: '1px solid #ddd', width: '300px'}}
                      value={settings.emailFrequency}
                      onChange={(e) => handleChange('emailFrequency', e.target.value)}
                    >
                      <option value="instant">Instant (Real-time)</option>
                      <option value="daily">Daily Digest</option>
                      <option value="weekly">Weekly Summary</option>
                    </select>
                  </div>

                  {settings.emailFrequency !== 'instant' && (
                    <div className="setting-item">
                      <div className="setting-info">
                        <h3>🕐 Digest Time</h3>
                        <p>When to receive your digest</p>
                      </div>
                      <input
                        type="time"
                        style={{padding: '10px', borderRadius: '8px', border: '1px solid #ddd', width: '300px'}}
                        value={settings.digestTime}
                        onChange={(e) => handleChange('digestTime', e.target.value)}
                      />
                    </div>
                  )}
                </>
              )}

              <div className="setting-item">
                <div className="setting-info">
                  <h3>🔔 Push Notifications</h3>
                  <p>Get instant alerts on your device</p>
                </div>
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={settings.pushNotifications}
                    onChange={() => handleToggle('pushNotifications')}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>

              <div className="setting-item">
                <div className="setting-info">
                  <h3>📊 Daily Digest</h3>
                  <p>Get a summary of your daily activity</p>
                </div>
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={settings.dailyDigest}
                    onChange={() => handleToggle('dailyDigest')}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>

              <div className="setting-item">
                <div className="setting-info">
                  <h3>😊 Sentiment Alerts</h3>
                  <p>Get notified about significant sentiment changes</p>
                </div>
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={settings.sentimentAlerts}
                    onChange={() => handleToggle('sentimentAlerts')}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>

              <div className="setting-item">
                <div className="setting-info">
                  <h3>📊 Weekly Report</h3>
                  <p>Receive weekly summary of your activity</p>
                </div>
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={settings.weeklyReport}
                    onChange={() => handleToggle('weeklyReport')}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>

              <div className="setting-item">
                <div className="setting-info">
                  <h3>🚨 News Alerts</h3>
                  <p>Get notified about breaking news</p>
                </div>
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={settings.newsAlerts}
                    onChange={() => handleToggle('newsAlerts')}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>
            </div>
          )}

          {/* Language & Region Settings */}
          {activeTab === 'language' && (
            <div className="settings-section">
              <h2>🌍 Language & Region</h2>
              <p className="section-description">Set your preferred language and location</p>

              <div className="setting-item-select">
                <label>
                  <h3>🗣️ Default Language</h3>
                  <p>Choose your preferred language for analysis</p>
                </label>
                <select
                  value={settings.defaultLanguage}
                  onChange={(e) => handleChange('defaultLanguage', e.target.value)}
                >
                  <option value="english">English</option>
                  <option value="hindi">Hindi</option>
                  <option value="marathi">Marathi</option>
                  <option value="gujarati">Gujarati</option>
                  <option value="tamil">Tamil</option>
                </select>
              </div>

              <div className="setting-item-select">
                <label>
                  <h3>🌏 Region</h3>
                  <p>Select your region for localized content</p>
                </label>
                <select
                  value={settings.region}
                  onChange={(e) => handleChange('region', e.target. value)}
                >
                  <option value="india">India</option>
                  <option value="usa">United States</option>
                  <option value="uk">United Kingdom</option>
                  <option value="canada">Canada</option>
                  <option value="australia">Australia</option>
                </select>
              </div>

              <div className="setting-item-select">
                <label>
                  <h3>🕐 Timezone</h3>
                  <p>Set your local timezone</p>
                </label>
                <select
                  value={settings.timezone}
                  onChange={(e) => handleChange('timezone', e.target.value)}
                >
                  <option value="Asia/Kolkata">Asia/Kolkata (IST)</option>
                  <option value="America/New_York">America/New York (EST)</option>
                  <option value="Europe/London">Europe/London (GMT)</option>
                  <option value="Asia/Tokyo">Asia/Tokyo (JST)</option>
                </select>
              </div>
            </div>
          )}

          {/* Privacy Settings */}
          {activeTab === 'privacy' && (
            <div className="settings-section">
              <h2>🔒 Privacy Settings</h2>
              <p className="section-description">Control your data and privacy preferences</p>

              <div className="setting-item-select">
                <label>
                  <h3>👁️ Profile Visibility</h3>
                  <p>Choose who can see your profile</p>
                </label>
                <select
                  value={settings.profileVisibility}
                  onChange={(e) => handleChange('profileVisibility', e.target.value)}
                >
                  <option value="public">Public</option>
                  <option value="private">Private</option>
                  <option value="friends">Friends Only</option>
                </select>
              </div>

              <div className="setting-item">
                <div className="setting-info">
                  <h3>📊 Show Activity</h3>
                  <p>Display your recent activity on profile</p>
                </div>
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={settings.showActivity}
                    onChange={() => handleToggle('showActivity')}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>

              <div className="setting-item">
                <div className="setting-info">
                  <h3>🔗 Data Sharing</h3>
                  <p>Share anonymized data for improvement</p>
                </div>
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={settings.dataSharing}
                    onChange={() => handleToggle('dataSharing')}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>
            </div>
          )}

          {/* Analysis Settings */}
          {activeTab === 'analysis' && (
            <div className="settings-section">
              <h2>🤖 Analysis Settings</h2>
              <p className="section-description">Configure AI sentiment analysis preferences</p>

              <div className="setting-item">
                <div className="setting-info">
                  <h3>⚡ Auto Analyze</h3>
                  <p>Automatically analyze uploaded articles</p>
                </div>
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={settings.autoAnalyze}
                    onChange={() => handleToggle('autoAnalyze')}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>

              <div className="setting-item-slider">
                <label>
                  <h3>🎯 Confidence Threshold</h3>
                  <p>Minimum confidence level for results:  {settings.confidenceThreshold}%</p>
                </label>
                <input
                  type="range"
                  min="50"
                  max="99"
                  value={settings. confidenceThreshold}
                  onChange={(e) => handleChange('confidenceThreshold', parseInt(e.target.value))}
                  className="confidence-slider"
                />
                <div className="slider-labels">
                  <span>50%</span>
                  <span>99%</span>
                </div>
              </div>

              <div className="setting-item">
                <div className="setting-info">
                  <h3>💾 Save History</h3>
                  <p>Keep record of all analyzed articles</p>
                </div>
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={settings.saveHistory}
                    onChange={() => handleToggle('saveHistory')}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>
            </div>
          )}

          {/* Account Settings */}
          {activeTab === 'account' && (
            <div className="settings-section">
              <h2>👤 Account Settings</h2>
              <p className="section-description">Manage your account and security</p>

              <div className="account-section">
                <h3>🔑 Change Password</h3>
                <button className="action-btn primary">Update Password</button>
              </div>

              <div className="account-section">
                <h3>📧 Email Verification</h3>
                <p>Your email is verified ✓</p>
                <button className="action-btn secondary">Change Email</button>
              </div>

              <div className="account-section">
                <h3>💳 Subscription</h3>
                <p>Current Plan: <strong>Premium User</strong></p>
                <button className="action-btn secondary">Manage Subscription</button>
              </div>

              <div className="account-section danger-zone">
                <h3>⚠️ Danger Zone</h3>
                <p>Irreversible actions that affect your account</p>
                <button className="action-btn danger">Delete Account</button>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="settings-actions">
            <button className="btn-save-settings" onClick={handleSave}>
              💾 Save All Changes
            </button>
            <button className="btn-reset-settings" onClick={handleReset}>
              🔄 Reset to Default
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SettingsPage;