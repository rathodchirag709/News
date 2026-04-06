import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ProfileSkeleton } from '../components/LoadingSkeleton';
import { useBookmarks } from '../context/BookmarkContext';
import { useToast } from '../context/ToastContext';
import '../styles/ProfilePage.css';

function ProfilePage() {
  const navigate = useNavigate();
  const { bookmarks, removeBookmark } = useBookmarks();
  const { showToast } = useToast();
  const [activeTab, setActiveTab] = useState('profile');
  const [isLoading, setIsLoading] = useState(true);
  
  const [profileData, setProfileData] = useState({
    name: 'Chirag Rathod',
    email: 'chirag@newssense.ai',
    phone: '+91 98765 43210',
    location: 'Mumbai, India',
    bio: 'Passionate about AI and News Analytics. Building the future of sentiment analysis.',
    avatar: '',
    company: 'NewsSense AI',
    role: 'Data Analyst',
    website: 'https://newssense.ai'
  });

  const [avatarPreview, setAvatarPreview] = useState('');

  // Load avatar and profile from localStorage on mount
  useEffect(() => {
    const savedAvatar = localStorage.getItem('userAvatar');
    if (savedAvatar) {
      setAvatarPreview(savedAvatar);
      setProfileData(prev => ({ ...prev, avatar: savedAvatar }));
    }
    
    const savedProfile = localStorage.getItem('userProfile');
    if (savedProfile) {
      try {
        const parsed = JSON.parse(savedProfile);
        setProfileData(prev => ({ ...prev, ...parsed }));
      } catch (e) {
        console.error('Failed to parse saved profile');
      }
    }
    
    setTimeout(() => {
      setIsLoading(false);
    }, 800);
  }, []);

  const [preferences, setPreferences] = useState({
    language: 'en',
    theme: 'light',
    notifications: true,
    emailAlerts: true,
    weeklyReport: true,
    autoAnalyze:  false
  });

  const handlePreferenceChange = (key, value) => {
    setPreferences({ ...preferences, [key]: value });
  };

  const activityData = [
    { date:  '2026-01-02', action: 'Analyzed 45 news articles', icon: '📊', type: 'analysis' },
    { date: '2026-01-01', action: 'Exported analytics report', icon: '📥', type: 'export' },
    { date: '2025-12-31', action: 'Updated profile settings', icon: '⚙️', type: 'settings' },
    { date:  '2025-12-30', action: 'Uploaded 20 articles', icon: '📤', type: 'upload' },
    { date: '2025-12-29', action: 'Generated sentiment trends', icon: '📈', type: 'analysis' }
  ];

  const stats = [
    { label: 'Articles Analyzed', value: '1,234', icon:  '📰', color: '#667eea' },
    { label: 'Reports Generated', value:  '89', icon: '📊', color: '#43e97b' },
    { label: 'Days Active', value: '45', icon:  '🔥', color: '#fa709a' },
    { label: 'Accuracy Rate', value: '95%', icon:  '🎯', color: '#feca57' }
  ];

  // Show loading skeleton
  if (isLoading) {
    return (
      <div className="profile-page">
        <ProfileSkeleton />
      </div>
    );
  }

  const handleRemoveBookmark = (id) => {
    removeBookmark(id);
    showToast('बुकमार्क हटाया गया!', 'info');
  };

  return (
    <div className="profile-page">
      <div className="profile-container">
        {/* Profile Header */}
        <div className="profile-header">
          <div className="profile-banner"></div>
          <div className="profile-info-section">
            <div className="profile-top-row">
              <div className="avatar-section">
                <div 
                  className="profile-avatar" 
                  style={{
                    backgroundImage: avatarPreview ? `url(${avatarPreview})` : 'none',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundColor: avatarPreview ? 'transparent' : '#667eea'
                  }}
                >
                  {!avatarPreview && <span style={{color: 'white', fontSize: '3rem', fontWeight: 'bold'}}>CR</span>}
                </div>
              </div>
              <div className="profile-details">
                <h1>{profileData.name}</h1>
                <p className="profile-role">{profileData.role} at {profileData.company}</p>
                <p className="profile-location">📍 {profileData.location}</p>
              </div>
            </div>
            <div className="profile-actions">
              <button 
                className="action-btn primary"
                onClick={() => navigate('/profile/edit')}
              >
                <span>✏️</span>
                Edit Profile
              </button>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="stats-section">
          {stats.map((stat, idx) => (
            <div key={idx} className="stat-card" style={{ borderLeft: `4px solid ${stat.color}` }}>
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

        {/* Tabs */}
        <div className="profile-tabs">
          <button 
            className={`tab-btn ${activeTab === 'profile' ? 'active' : ''}`}
            onClick={() => setActiveTab('profile')}
          >
            <span>👤</span>
            Profile
          </button>
          <button 
            className={`tab-btn ${activeTab === 'activity' ? 'active' :  ''}`}
            onClick={() => setActiveTab('activity')}
          >
            <span>📊</span>
            Activity
          </button>
          <button 
            className={`tab-btn ${activeTab === 'bookmarks' ? 'active' :  ''}`}
            onClick={() => setActiveTab('bookmarks')}
          >
            <span>🔖</span>
            Bookmarks
          </button>
          <button 
            className={`tab-btn ${activeTab === 'settings' ? 'active' : ''}`}
            onClick={() => setActiveTab('settings')}
          >
            <span>⚙️</span>
            Settings
          </button>
          <button 
            className={`tab-btn ${activeTab === 'security' ? 'active' :  ''}`}
            onClick={() => setActiveTab('security')}
          >
            <span>🔒</span>
            Security
          </button>
        </div>

        {/* Tab Content */}
        <div className="tab-content">
          {/* Profile Tab */}
          {activeTab === 'profile' && (
            <div className="profile-tab">
              <div className="profile-info-card">
                <div className="form-section">
                  <h3>Personal Information</h3>
                  <div className="info-grid">
                    <div className="info-item">
                      <label>Full Name</label>
                      <p>{profileData.name}</p>
                    </div>
                    <div className="info-item">
                      <label>Email Address</label>
                      <p>{profileData.email}</p>
                    </div>
                    <div className="info-item">
                      <label>Phone Number</label>
                      <p>{profileData.phone}</p>
                    </div>
                    <div className="info-item">
                      <label>Location</label>
                      <p>{profileData.location}</p>
                    </div>
                  </div>
                </div>

                <div className="form-section">
                  <h3>Professional Details</h3>
                  <div className="info-grid">
                    <div className="info-item">
                      <label>Company</label>
                      <p>{profileData.company}</p>
                    </div>
                    <div className="info-item">
                      <label>Role/Position</label>
                      <p>{profileData.role}</p>
                    </div>
                    <div className="info-item full-width">
                      <label>Website</label>
                      <p><a href={profileData.website} target="_blank" rel="noopener noreferrer">{profileData.website}</a></p>
                    </div>
                    <div className="info-item full-width">
                      <label>Bio</label>
                      <p>{profileData.bio}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Activity Tab */}
          {activeTab === 'activity' && (
            <div className="activity-tab">
              <h3>Recent Activity</h3>
              <div className="activity-timeline">
                {activityData. map((activity, idx) => (
                  <div key={idx} className="activity-item">
                    <div className="activity-icon">{activity.icon}</div>
                    <div className="activity-content">
                      <p className="activity-action">{activity.action}</p>
                      <span className="activity-date">{activity.date}</span>
                    </div>
                    <span className={`activity-badge ${activity.type}`}>
                      {activity.type}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Settings Tab */}
          {activeTab === 'settings' && (
            <div className="settings-tab">
              <div className="settings-section">
                <h3>Preferences</h3>
                <div className="settings-group">
                  <div className="setting-item">
                    <div className="setting-info">
                      <h4>🌐 Language</h4>
                      <p>Choose your preferred language</p>
                    </div>
                    <select 
                      value={preferences.language}
                      onChange={(e) => handlePreferenceChange('language', e.target.value)}
                      className="setting-select"
                    >
                      <option value="en">English</option>
                      <option value="hi">Hindi (हिंदी)</option>
                      <option value="mr">Marathi (मराठी)</option>
                      <option value="gu">Gujarati (ગુજરાતી)</option>
                    </select>
                  </div>

                  <div className="setting-item">
                    <div className="setting-info">
                      <h4>🎨 Theme</h4>
                      <p>Select your interface theme</p>
                    </div>
                    <select 
                      value={preferences.theme}
                      onChange={(e) => handlePreferenceChange('theme', e.target.value)}
                      className="setting-select"
                    >
                      <option value="light">Light</option>
                      <option value="dark">Dark</option>
                      <option value="auto">Auto</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="settings-section">
                <h3>Notifications</h3>
                <div className="settings-group">
                  <div className="setting-item">
                    <div className="setting-info">
                      <h4>🔔 Push Notifications</h4>
                      <p>Receive notifications about analysis updates</p>
                    </div>
                    <label className="toggle-switch">
                      <input
                        type="checkbox"
                        checked={preferences.notifications}
                        onChange={(e) => handlePreferenceChange('notifications', e.target.checked)}
                      />
                      <span className="toggle-slider"></span>
                    </label>
                  </div>

                  <div className="setting-item">
                    <div className="setting-info">
                      <h4>📧 Email Alerts</h4>
                      <p>Get important updates via email</p>
                    </div>
                    <label className="toggle-switch">
                      <input
                        type="checkbox"
                        checked={preferences.emailAlerts}
                        onChange={(e) => handlePreferenceChange('emailAlerts', e.target.checked)}
                      />
                      <span className="toggle-slider"></span>
                    </label>
                  </div>

                  <div className="setting-item">
                    <div className="setting-info">
                      <h4>📊 Weekly Report</h4>
                      <p>Receive weekly analytics summary</p>
                    </div>
                    <label className="toggle-switch">
                      <input
                        type="checkbox"
                        checked={preferences. weeklyReport}
                        onChange={(e) => handlePreferenceChange('weeklyReport', e. target.checked)}
                      />
                      <span className="toggle-slider"></span>
                    </label>
                  </div>

                  <div className="setting-item">
                    <div className="setting-info">
                      <h4>⚡ Auto-Analyze</h4>
                      <p>Automatically analyze uploaded news</p>
                    </div>
                    <label className="toggle-switch">
                      <input
                        type="checkbox"
                        checked={preferences.autoAnalyze}
                        onChange={(e) => handlePreferenceChange('autoAnalyze', e.target.checked)}
                      />
                      <span className="toggle-slider"></span>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Security Tab */}
          {activeTab === 'security' && (
            <div className="security-tab">
              <div className="security-section">
                <h3>Password & Authentication</h3>
                <div className="security-item">
                  <div className="security-icon">🔑</div>
                  <div className="security-content">
                    <h4>Change Password</h4>
                    <p>Update your password regularly for security</p>
                  </div>
                  <button className="security-btn">Change</button>
                </div>
                <div className="security-item">
                  <div className="security-icon">🔐</div>
                  <div className="security-content">
                    <h4>Two-Factor Authentication</h4>
                    <p>Add an extra layer of security</p>
                  </div>
                  <button className="security-btn">Enable</button>
                </div>
              </div>

              <div className="security-section">
                <h3>Account Management</h3>
                <div className="security-item">
                  <div className="security-icon">📱</div>
                  <div className="security-content">
                    <h4>Active Sessions</h4>
                    <p>Manage devices logged into your account</p>
                  </div>
                  <button className="security-btn">View All</button>
                </div>
                <div className="security-item danger">
                  <div className="security-icon">⚠️</div>
                  <div className="security-content">
                    <h4>Delete Account</h4>
                    <p>Permanently delete your account and data</p>
                  </div>
                  <button className="security-btn danger">Delete</button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProfilePage;