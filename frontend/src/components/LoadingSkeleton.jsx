import React from 'react';
import '../styles/LoadingSkeleton.css';

export const CardSkeleton = () => (
  <div className="skeleton-card">
    <div className="skeleton-header">
      <div className="skeleton skeleton-circle"></div>
      <div className="skeleton-text-group">
        <div className="skeleton skeleton-text skeleton-text-title"></div>
        <div className="skeleton skeleton-text skeleton-text-subtitle"></div>
      </div>
    </div>
    <div className="skeleton skeleton-text skeleton-text-long"></div>
    <div className="skeleton skeleton-text skeleton-text-medium"></div>
    <div className="skeleton-footer">
      <div className="skeleton skeleton-button"></div>
      <div className="skeleton skeleton-button"></div>
    </div>
  </div>
);

export const TableSkeleton = ({ rows = 5 }) => (
  <div className="skeleton-table">
    {[...Array(rows)].map((_, idx) => (
      <div key={idx} className="skeleton-table-row">
        <div className="skeleton skeleton-text skeleton-text-short"></div>
        <div className="skeleton skeleton-text skeleton-text-medium"></div>
        <div className="skeleton skeleton-text skeleton-text-short"></div>
        <div className="skeleton skeleton-badge"></div>
      </div>
    ))}
  </div>
);

export const ChartSkeleton = () => (
  <div className="skeleton-chart">
    <div className="skeleton skeleton-text skeleton-text-title"></div>
    <div className="skeleton-chart-body">
      <div className="skeleton-bar" style={{ height: '60%' }}></div>
      <div className="skeleton-bar" style={{ height: '80%' }}></div>
      <div className="skeleton-bar" style={{ height: '50%' }}></div>
      <div className="skeleton-bar" style={{ height: '90%' }}></div>
      <div className="skeleton-bar" style={{ height: '70%' }}></div>
    </div>
  </div>
);

export const ProfileSkeleton = () => (
  <div className="skeleton-profile">
    <div className="skeleton-profile-banner"></div>
    <div className="skeleton-profile-content">
      <div className="skeleton skeleton-avatar"></div>
      <div className="skeleton-profile-info">
        <div className="skeleton skeleton-text skeleton-text-title"></div>
        <div className="skeleton skeleton-text skeleton-text-medium"></div>
        <div className="skeleton skeleton-text skeleton-text-short"></div>
      </div>
    </div>
  </div>
);

export const HistorySkeleton = () => (
  <div className="skeleton-history">
    {[...Array(3)].map((_, idx) => (
      <div key={idx} className="skeleton-history-item">
        <div className="skeleton-history-header">
          <div className="skeleton skeleton-badge-large"></div>
          <div className="skeleton skeleton-text skeleton-text-short"></div>
        </div>
        <div className="skeleton skeleton-text skeleton-text-title"></div>
        <div className="skeleton skeleton-text skeleton-text-medium"></div>
        <div className="skeleton-tags">
          <div className="skeleton skeleton-tag"></div>
          <div className="skeleton skeleton-tag"></div>
          <div className="skeleton skeleton-tag"></div>
        </div>
        <div className="skeleton-actions">
          <div className="skeleton skeleton-button-small"></div>
          <div className="skeleton skeleton-button-small"></div>
          <div className="skeleton skeleton-button-small"></div>
        </div>
      </div>
    ))}
  </div>
);

export const DashboardSkeleton = () => (
  <div className="skeleton-dashboard">
    <div className="skeleton-stats">
      {[...Array(4)].map((_, idx) => (
        <div key={idx} className="skeleton-stat-card">
          <div className="skeleton skeleton-circle-small"></div>
          <div className="skeleton-stat-content">
            <div className="skeleton skeleton-text skeleton-text-short"></div>
            <div className="skeleton skeleton-text skeleton-text-number"></div>
          </div>
        </div>
      ))}
    </div>
    <div className="skeleton-charts">
      <ChartSkeleton />
      <ChartSkeleton />
    </div>
  </div>
);