
import React, { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import '../styles/ShareModal.css';

export default function ShareModal({ open, onClose, url, title }) {
  const [copied, setCopied] = useState(false);
  if (!open) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="share-modal-backdrop" onClick={onClose}>
      <div
        className="share-modal"
        onClick={e => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Share this article"
        tabIndex={-1}
      >
        <button className="share-modal-x" aria-label="Close" onClick={onClose}>
          <span aria-hidden="true">✖</span>
        </button>
        <h2>Share this article</h2>
        <div className="share-modal-links">
          <button onClick={handleCopy} title="Copy link" aria-label="Copy link">
            <span role="img" aria-label="Copy">🔗</span>
          </button>
          <a href={`https://wa.me/?text=${encodeURIComponent(title + ' ' + url)}`} target="_blank" rel="noopener noreferrer" title="WhatsApp" aria-label="Share on WhatsApp">
            <span role="img" aria-label="WhatsApp">🟢</span>
          </a>
          <a href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(title + ' ' + url)}`} target="_blank" rel="noopener noreferrer" title="Twitter" aria-label="Share on Twitter">
            <span role="img" aria-label="Twitter">🐦</span>
          </a>
          <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`} target="_blank" rel="noopener noreferrer" title="Facebook" aria-label="Share on Facebook">
            <span role="img" aria-label="Facebook">📘</span>
          </a>
          <a href={`https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(url)}&title=${encodeURIComponent(title)}`} target="_blank" rel="noopener noreferrer" title="LinkedIn" aria-label="Share on LinkedIn">
            <span role="img" aria-label="LinkedIn">💼</span>
          </a>
        </div>
        <div className="share-modal-link-labels">
          <span>Copy</span>
          <span>WhatsApp</span>
          <span>Twitter</span>
          <span>Facebook</span>
          <span>LinkedIn</span>
        </div>
        <div className="share-modal-qr">
          <QRCodeSVG value={url} size={120} />
          <div className="share-modal-qr-label">Scan to open</div>
        </div>
        <button className="share-modal-close" onClick={onClose}>Close</button>
        {copied && <div className="share-modal-toast" role="status">Link copied!</div>}
      </div>
    </div>
  );
}
