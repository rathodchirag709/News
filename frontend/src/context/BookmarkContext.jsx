import React, { createContext, useContext, useState, useEffect } from 'react';

const BookmarkContext = createContext();

export function useBookmarks() {
  return useContext(BookmarkContext);
}

export function BookmarkProvider({ children }) {
  const [bookmarks, setBookmarks] = useState([]);

  const getKey = (item) => item?.id ?? item?.url;

  useEffect(() => {
    const stored = localStorage.getItem('bookmarkedNews');
    if (stored) setBookmarks(JSON.parse(stored));
  }, []);

  useEffect(() => {
    localStorage.setItem('bookmarkedNews', JSON.stringify(bookmarks));
  }, [bookmarks]);

  const addBookmark = (news) => {
    const key = getKey(news);
    if (!bookmarks.find((item) => getKey(item) === key)) {
      setBookmarks([...bookmarks, news]);
    }
  };

  const removeBookmark = (id) => {
    setBookmarks(bookmarks.filter((item) => getKey(item) !== id));
  };

  const isBookmarked = (id) => bookmarks.some((item) => getKey(item) === id);

  return (
    <BookmarkContext.Provider value={{ bookmarks, addBookmark, removeBookmark, isBookmarked }}>
      {children}
    </BookmarkContext.Provider>
  );
}
