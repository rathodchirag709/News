import React, { useState } from 'react';
import { 
  exportToPDF, 
  exportToExcel, 
  exportToCSV, 
  exportToJSON,
  exportSingleItemToPDF,
  sendReportByEmail 
} from '../utils/exportUtils';
import '../styles/ExportModal.css';

function ExportModal({ isOpen, onClose, data, filename = 'analysis', type = 'single', onExportSuccess, onExportError }) {
  const [selectedFormat, setSelectedFormat] = useState('pdf');
  const [includeCharts, setIncludeCharts] = useState(true);
  const [isExporting, setIsExporting] = useState(false);
  const [exportStatus, setExportStatus] = useState(null);
  const [emailMode, setEmailMode] = useState(false);
  const [emailAddress, setEmailAddress] = useState('');

  if (!isOpen) return null;

  const handleExport = async () => {
    setIsExporting(true);
    setExportStatus(null);
    
    try {
      let result;
      
      switch (selectedFormat) {
        case 'pdf':
          if (type === 'single') {
            result = exportSingleItemToPDF(data, filename);
          } else {
            result = exportToPDF(data, filename);
          }
          break;
          
        case 'excel': 
          result = exportToExcel(data, filename);
          break;
          
        case 'csv':
          result = exportToCSV(data, filename);
          break;
          
        case 'json':  
          result = exportToJSON(data, filename);
          break;
          
        default: 
          result = { success: false, message: 'Invalid format' };
      }
      
      if (result.success) {
        setExportStatus({ type: 'success', message: result.message });
        if (onExportSuccess) onExportSuccess();
        setTimeout(() => {
          onClose();
          setExportStatus(null);
        }, 2000);
      } else {
        setExportStatus({ type:  'error', message: result. message });
        if (onExportError) onExportError();
      }
      
    } catch (error) {
      console.error('Export failed:', error);
      setExportStatus({ type: 'error', message: 'Export failed.  Please try again.' });
      if (onExportError) onExportError();
    } finally {
      setIsExporting(false);
    }
  };

  const handleEmailExport = async () => {
    if (!emailAddress || !emailAddress.includes('@')) {
      setExportStatus({ type: 'error', message: 'Please enter a valid email address' });
      return;
    }

    setIsExporting(true);
    setExportStatus(null);

    try {
      const result = await sendReportByEmail(data, emailAddress, selectedFormat);
      
      if (result.success) {
        setExportStatus({ type: 'success', message: result.message });
        setTimeout(() => {
          onClose();
          setExportStatus(null);
          setEmailMode(false);
          setEmailAddress('');
        }, 2000);
      } else {
        setExportStatus({ type: 'error', message:  result.message });
      }
    } catch (error) {
      setExportStatus({ type: 'error', message: 'Failed to send email. Please try again.' });
    } finally {
      setIsExporting(false);
    }
  };

  const formatOptions = [
    { 
      id: 'pdf', 
      icon: '📄', 
      name: 'PDF', 
      desc: 'Formatted report with charts',
      color: '#e74c3c'
    },
    { 
      id: 'excel', 
      icon: '📊', 
      name: 'Excel', 
      desc: 'Spreadsheet with data',
      color: '#27ae60'
    },
    { 
      id: 'csv', 
      icon: '📋', 
      name:  'CSV', 
      desc: 'Comma-separated values',
      color: '#3498db'
    },
    { 
      id: 'json', 
      icon: '🔧', 
      name: 'JSON', 
      desc:  'Raw data format',
      color: '#f39c12'
    }
  ];

  const getPreviewData = () => {
    if (Array.isArray(data)) {
      return {
        records: data. length,
        sentiment: data[0]?.sentiment || 'N/A',
        avgConfidence: data. reduce((acc, d) => acc + (d.confidence || d.score || 0), 0) / data.length
      };
    } else {
      return {
        records: 1,
        sentiment: data. sentiment || 'N/A',
        confidence: data.confidence || data.score || 'N/A'
      };
    }
  };

  const previewData = getPreviewData();

  return (
    <div className="export-modal-overlay" onClick={onClose}>
      <div className="export-modal" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="export-modal-header">
          <div className="header-content">
            <h2>📥 Export Analysis</h2>
            <p>Choose your preferred export format</p>
          </div>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>

        {/* Body */}
        <div className="export-modal-body">
          {/* Export Mode Toggle */}
          <div className="export-mode-toggle">
            <button 
              className={`mode-btn ${! emailMode ? 'active' : ''}`}
              onClick={() => setEmailMode(false)}
            >
              <span>💾</span>
              Download
            </button>
            <button 
              className={`mode-btn ${emailMode ? 'active' : ''}`}
              onClick={() => setEmailMode(true)}
            >
              <span>📧</span>
              Email
            </button>
          </div>

          {/* Format Selection */}
          <div className="format-selection">
            {formatOptions.map((format) => (
              <div 
                key={format.id}
                className={`format-card ${selectedFormat === format.id ?  'active' : ''}`}
                onClick={() => setSelectedFormat(format. id)}
                style={{
                  '--format-color': format.color
                }}
              >
                <div className="format-icon">{format.icon}</div>
                <div className="format-name">{format.name}</div>
                <div className="format-desc">{format.desc}</div>
                {selectedFormat === format.id && (
                  <div className="format-check">✓</div>
                )}
              </div>
            ))}
          </div>

          {/* Email Input */}
          {emailMode && (
            <div className="email-input-section">
              <label htmlFor="email-input">
                <span>📧</span>
                Email Address
              </label>
              <input
                id="email-input"
                type="email"
                placeholder="Enter email address"
                value={emailAddress}
                onChange={(e) => setEmailAddress(e.target. value)}
                className="email-input"
              />
            </div>
          )}

          {/* Options */}
          {selectedFormat === 'pdf' && ! emailMode && (
            <div className="export-options">
              <label className="checkbox-label">
                <input 
                  type="checkbox" 
                  checked={includeCharts}
                  onChange={(e) => setIncludeCharts(e.target.checked)}
                />
                <span>Include charts and visualizations</span>
              </label>
            </div>
          )}

          {/* Preview */}
          <div className="export-preview">
            <div className="preview-header">
              <h4>📊 Preview</h4>
              <span className="preview-badge">{type === 'single' ? 'Single Item' : `${previewData.records} Records`}</span>
            </div>
            <div className="preview-content">
              <div className="preview-item">
                <span className="preview-label">Records:</span>
                <span className="preview-value">{previewData.records}</span>
              </div>
              <div className="preview-item">
                <span className="preview-label">Sentiment:</span>
                <span className={`preview-value sentiment-${previewData.sentiment?. toLowerCase()}`}>
                  {previewData.sentiment}
                </span>
              </div>
              {Array.isArray(data) ? (
                <div className="preview-item">
                  <span className="preview-label">Avg Confidence:</span>
                  <span className="preview-value">{(previewData.avgConfidence * 100).toFixed(1)}%</span>
                </div>
              ) : (
                <div className="preview-item">
                  <span className="preview-label">Confidence:</span>
                  <span className="preview-value">
                    {typeof previewData.confidence === 'number' 
                      ? `${(previewData.confidence * 100).toFixed(1)}%`
                      : previewData.confidence}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Status Message */}
          {exportStatus && (
            <div className={`export-status ${exportStatus.type}`}>
              <span className="status-icon">
                {exportStatus.type === 'success' ? '✅' : '❌'}
              </span>
              <span className="status-message">{exportStatus.message}</span>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="export-modal-footer">
          <button className="btn-cancel" onClick={onClose} disabled={isExporting}>
            Cancel
          </button>
          <button 
            className="btn-export" 
            onClick={emailMode ? handleEmailExport : handleExport}
            disabled={isExporting || (emailMode && !emailAddress)}
          >
            {isExporting ?  (
              <>
                <span className="spinner"></span>
                {emailMode ? 'Sending...' : 'Exporting...'}
              </>
            ) : (
              <>
                <span>{emailMode ? '📧' : '📥'}</span>
                {emailMode ? `Email ${selectedFormat.toUpperCase()}` : `Export ${selectedFormat.toUpperCase()}`}
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ExportModal;