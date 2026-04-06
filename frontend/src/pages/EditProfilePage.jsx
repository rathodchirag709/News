import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useToast } from '../context/ToastContext';
import '../styles/EditProfilePage.css';

function EditProfilePage() {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const fileInputRef = useRef(null);
  const imgRef = useRef(null);
  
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
  const [showCropModal, setShowCropModal] = useState(false);
  const [originalImage, setOriginalImage] = useState(null);
  const [cropSettings, setCropSettings] = useState({
    scale: 1,
    posX: 0,
    posY: 0,
    rotation: 0
  });

  // Load saved data on mount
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
  }, []);

  const handleAvatarChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    if (!file.type.startsWith('image/')) {
      showToast('❌ Please select a valid image file', 'error');
      return;
    }
    
    if (file.size > 5 * 1024 * 1024) {
      showToast('❌ Image size should be less than 5MB', 'error');
      return;
    }
    
    const reader = new FileReader();
    reader.onloadend = () => {
      setOriginalImage(reader.result);
      setShowCropModal(true);
      setCropSettings({ scale: 1, posX: 0, posY: 0, rotation: 0 });
    };
    reader.readAsDataURL(file);
  };

  const applyCrop = () => {
    if (!originalImage) return;
    
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();
    
    img.onload = () => {
      const size = 500;
      canvas.width = size;
      canvas.height = size;
      
      // Create circular clip
      ctx.save();
      ctx.beginPath();
      ctx.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2);
      ctx.closePath();
      ctx.clip();
      
      // Apply transformations
      ctx.translate(size / 2, size / 2);
      ctx.rotate((cropSettings.rotation * Math.PI) / 180);
      ctx.scale(cropSettings.scale, cropSettings.scale);
      ctx.translate(cropSettings.posX, cropSettings.posY);
      
      // Draw image
      const imgWidth = size / cropSettings.scale;
      const imgHeight = size / cropSettings.scale;
      ctx.drawImage(img, -imgWidth / 2, -imgHeight / 2, imgWidth, imgHeight);
      
      ctx.restore();
      
      const croppedImage = canvas.toDataURL('image/jpeg', 0.95);
      setAvatarPreview(croppedImage);
      setShowCropModal(false);
      showToast('✅ Profile photo updated!', 'success');
    };
    
    img.src = originalImage;
  };

  const handleRemoveAvatar = () => {
    setAvatarPreview('');
    setProfileData(prev => ({ ...prev, avatar: '' }));
    localStorage.removeItem('userAvatar');
    showToast('🗑️ Profile photo removed', 'info');
  };

  const handleSave = (e) => {
    e.preventDefault();
    
    if (!profileData.name || !profileData.email) {
      showToast('❌ Name and Email are required', 'error');
      return;
    }
    
    if (avatarPreview) {
      localStorage.setItem('userAvatar', avatarPreview);
      profileData.avatar = avatarPreview;
    } else {
      localStorage.removeItem('userAvatar');
    }
    
    localStorage.setItem('userProfile', JSON.stringify(profileData));
    showToast('✅ Profile updated successfully!', 'success');
    setTimeout(() => navigate('/profile'), 800);
  };

  const handleCancel = () => {
    navigate('/profile');
  };

  return (
    <div className="edit-profile-page">
      <div className="edit-banner">
        <div className="banner-content">
          <button className="back-btn-float" onClick={handleCancel}>
            <span>←</span>
          </button>
          <div className="banner-text">
            <h1>✨ Edit Your Profile</h1>
            <p>Make your profile shine with your personality</p>
          </div>
        </div>
      </div>

      <div className="edit-profile-container">
        <form onSubmit={handleSave} className="edit-form">
          {/* Avatar Section - Premium Design */}
          <div className="avatar-showcase">
            <div className="showcase-left">
              <div 
                className="avatar-display" 
                style={{
                  backgroundImage: avatarPreview ? `url(${avatarPreview})` : 'none'
                }}
              >
                {!avatarPreview && <span className="avatar-initials">CR</span>}
                <div className="avatar-overlay">
                  <button 
                    type="button"
                    className="overlay-btn"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    📷 Change
                  </button>
                </div>
              </div>
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleAvatarChange}
                accept="image/png,image/jpeg,image/jpg,image/gif,image/webp"
                style={{ display: 'none' }}
              />
            </div>
            <div className="showcase-right">
              <h2>Profile Picture</h2>
              <p className="showcase-desc">Upload a professional photo that represents you</p>
              <div className="photo-actions">
                <button 
                  type="button"
                  className="action-upload"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <span>📸</span>
                  Upload New Photo
                </button>
                {avatarPreview && (
                  <button 
                    type="button"
                    className="action-remove"
                    onClick={handleRemoveAvatar}
                  >
                    <span>🗑️</span>
                    Remove
                  </button>
                )}
              </div>
              <div className="photo-tips">
                <span className="tip-icon">💡</span>
                <div>
                  <strong>Tips:</strong>
                  <ul>
                    <li>Use a square image for best results</li>
                    <li>Maximum file size: 5MB</li>
                    <li>Supported formats: JPG, PNG, GIF, WEBP</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Personal Information */}
          <div className="info-section">
            <div className="section-header">
              <span className="section-icon">👤</span>
              <h3>Personal Information</h3>
            </div>
            <div className="form-row">
              <div className="form-field">
                <label>Full Name *</label>
                <div className="input-wrapper">
                  <span className="input-icon">✍️</span>
                  <input
                    type="text"
                    value={profileData.name}
                    onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                    placeholder="Enter your full name"
                    required
                  />
                </div>
              </div>
              <div className="form-field">
                <label>Email Address *</label>
                <div className="input-wrapper">
                  <span className="input-icon">✉️</span>
                  <input
                    type="email"
                    value={profileData.email}
                    onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                    placeholder="your.email@example.com"
                    required
                  />
                </div>
              </div>
            </div>
            <div className="form-row">
              <div className="form-field">
                <label>Phone Number</label>
                <div className="input-wrapper">
                  <span className="input-icon">📱</span>
                  <input
                    type="tel"
                    value={profileData.phone}
                    onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                    placeholder="+91 98765 43210"
                  />
                </div>
              </div>
              <div className="form-field">
                <label>Location</label>
                <div className="input-wrapper">
                  <span className="input-icon">📍</span>
                  <input
                    type="text"
                    value={profileData.location}
                    onChange={(e) => setProfileData({ ...profileData, location: e.target.value })}
                    placeholder="City, Country"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Professional Details */}
          <div className="info-section">
            <div className="section-header">
              <span className="section-icon">💼</span>
              <h3>Professional Details</h3>
            </div>
            <div className="form-row">
              <div className="form-field">
                <label>Company</label>
                <div className="input-wrapper">
                  <span className="input-icon">🏢</span>
                  <input
                    type="text"
                    value={profileData.company}
                    onChange={(e) => setProfileData({ ...profileData, company: e.target.value })}
                    placeholder="Your company name"
                  />
                </div>
              </div>
              <div className="form-field">
                <label>Role/Position</label>
                <div className="input-wrapper">
                  <span className="input-icon">🎯</span>
                  <input
                    type="text"
                    value={profileData.role}
                    onChange={(e) => setProfileData({ ...profileData, role: e.target.value })}
                    placeholder="Your job title"
                  />
                </div>
              </div>
            </div>
            <div className="form-field full-width">
              <label>Website</label>
              <div className="input-wrapper">
                <span className="input-icon">🌐</span>
                <input
                  type="url"
                  value={profileData.website}
                  onChange={(e) => setProfileData({ ...profileData, website: e.target.value })}
                  placeholder="https://yourwebsite.com"
                />
              </div>
            </div>
            <div className="form-field full-width">
              <label>Bio</label>
              <div className="textarea-wrapper">
                <span className="textarea-icon">📝</span>
                <textarea
                  rows={4}
                  value={profileData.bio}
                  onChange={(e) => setProfileData({ ...profileData, bio: e.target.value })}
                  placeholder="Tell us about yourself, your interests, and what makes you unique..."
                />
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="form-actions">
            <button type="button" className="btn-cancel" onClick={handleCancel}>
              <span>✖️</span>
              Cancel
            </button>
            <button type="submit" className="btn-save">
              <span>💾</span>
              Save Changes
            </button>
          </div>
        </form>
      </div>

      {/* Modern Crop Modal */}
      {showCropModal && (
        <div className="crop-overlay" onClick={() => setShowCropModal(false)}>
          <div className="crop-modal" onClick={(e) => e.stopPropagation()}>
            <div className="crop-header">
              <h3>🎨 Adjust Your Photo</h3>
              <button className="crop-close" onClick={() => setShowCropModal(false)}>✖</button>
            </div>
            
            <div className="crop-container">
              <div className="crop-preview-wrapper">
                <div 
                  className="crop-preview-image"
                  style={{
                    backgroundImage: `url(${originalImage})`,
                    backgroundSize: `${cropSettings.scale * 100}%`,
                    backgroundPosition: `${50 + cropSettings.posX}% ${50 + cropSettings.posY}%`,
                    transform: `rotate(${cropSettings.rotation}deg)`
                  }}
                >
                  <div className="crop-circle-guide"></div>
                </div>
              </div>
            </div>

            <div className="crop-controls">
              <div className="control-item">
                <label>🔍 Zoom</label>
                <input
                  type="range"
                  min="50"
                  max="300"
                  step="5"
                  value={cropSettings.scale * 100}
                  onChange={(e) => setCropSettings({ ...cropSettings, scale: parseFloat(e.target.value) / 100 })}
                />
                <span className="control-value">{cropSettings.scale.toFixed(1)}x</span>
              </div>
              
              <div className="control-item">
                <label>↔️ Position X</label>
                <input
                  type="range"
                  min="-50"
                  max="50"
                  step="1"
                  value={cropSettings.posX}
                  onChange={(e) => setCropSettings({ ...cropSettings, posX: parseFloat(e.target.value) })}
                />
                <span className="control-value">{cropSettings.posX}%</span>
              </div>
              
              <div className="control-item">
                <label>↕️ Position Y</label>
                <input
                  type="range"
                  min="-50"
                  max="50"
                  step="1"
                  value={cropSettings.posY}
                  onChange={(e) => setCropSettings({ ...cropSettings, posY: parseFloat(e.target.value) })}
                />
                <span className="control-value">{cropSettings.posY}%</span>
              </div>
              
              <div className="control-item">
                <label>🔄 Rotate</label>
                <input
                  type="range"
                  min="0"
                  max="360"
                  step="1"
                  value={cropSettings.rotation}
                  onChange={(e) => setCropSettings({ ...cropSettings, rotation: parseFloat(e.target.value) })}
                />
                <span className="control-value">{cropSettings.rotation}°</span>
              </div>
            </div>

            <div className="crop-actions">
              <button className="btn-crop-reset" onClick={() => setCropSettings({ scale: 1, posX: 0, posY: 0, rotation: 0 })}>
                🔄 Reset
              </button>
              <button className="btn-crop-cancel" onClick={() => setShowCropModal(false)}>
                Cancel
              </button>
              <button className="btn-crop-apply" onClick={applyCrop}>
                ✨ Apply
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default EditProfilePage;
