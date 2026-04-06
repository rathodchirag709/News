import React, { useState } from 'react';
import { useBookmarks } from '../context/BookmarkContext';
import { useNavigate } from 'react-router-dom';
import '../styles/ComparisonPage.css';

function ComparisonPage() {
  const { bookmarks } = useBookmarks();
  const [selected, setSelected] = useState([]);
  const navigate = useNavigate();

  const handleSelect = (news) => {
    if (selected.find((item) => item.id === news.id)) {
      setSelected(selected.filter((item) => item.id !== news.id));
    } else if (selected.length < 2) {
      setSelected([...selected, news]);
    }
  };

  return (
    <div className="comparison-page">
      <h2>तुलना करें (Compare News)</h2>
      <p>दो न्यूज़ चुनें और तुलना करें:</p>
      <div className="bookmark-list">
        {bookmarks.length === 0 ? (
          <p>कोई बुकमार्क नहीं मिला।</p>
        ) : (
          bookmarks.map((news) => (
            <div
              key={news.id}
              className={`bookmark-card${selected.find((item) => item.id === news.id) ? ' selected' : ''}`}
              onClick={() => handleSelect(news)}
            >
              <h4>{news.title}</h4>
              <div className="meta">{news.date} | {news.language} | {news.category}</div>
            </div>
          ))
        )}
      </div>
      <div className="compare-actions">
        <button
          disabled={selected.length !== 2}
          onClick={() => navigate(`/compare/${selected[0].id}/${selected[1].id}`)}
        >
          तुलना दिखाएं
        </button>
      </div>
      {selected.length === 2 && (
        <div className="comparison-preview">
          <div className="news-preview">
            <h3>{selected[0].title}</h3>
            <p>{selected[0].content?.slice(0, 120) || '...'}</p>
            <div className="meta">{selected[0].date} | {selected[0].language} | {selected[0].category}</div>
          </div>
          <div className="news-preview">
            <h3>{selected[1].title}</h3>
            <p>{selected[1].content?.slice(0, 120) || '...'}</p>
            <div className="meta">{selected[1].date} | {selected[1].language} | {selected[1].category}</div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ComparisonPage;
