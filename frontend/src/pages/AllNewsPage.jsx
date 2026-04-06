import React, { useState, useEffect, useContext, useRef, useCallback } from "react";
import { useTheme } from "../context/ThemeContext.jsx";
import { useBookmarks } from "../context/BookmarkContext.jsx";
import { useToast } from "../context/ToastContext.jsx";
import { newsAPI, getErrorMessage } from "../services/api";
import ShareModal from "../components/ShareModal.jsx";
import "../styles/AllNewsPage.css";

const fallbackNews = [
	{
		id: 1,
		title: "AI is Transforming Local Journalism",
		description: "Smart summarizers and real‑time translation are helping local newsrooms reach new audiences.",
		url: "https://example.com/ai-local-journalism",
		urlToImage: "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=900&q=80",
		publishedAt: "2026-02-05T10:12:00Z",
		source: { name: "NewsSense" },
		category: "Technology",
		trending: true,
		sentiment: "positive"
	},
	{
		id: 2,
		title: "Global Markets Rally on Rate Cut Hopes",
		description: "Stocks climb across Asia and Europe as investors price in slower inflation.",
		url: "https://example.com/markets-rally",
		urlToImage: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80",
		publishedAt: "2026-02-05T08:40:00Z",
		source: { name: "FinDaily" },
		category: "Business",
		sentiment: "positive"
	},
	{
		id: 3,
		title: "Championship Final Sets Viewership Record",
		description: "A dramatic overtime finish draws the biggest audience in league history.",
		url: "https://example.com/championship-final",
		urlToImage: "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=900&q=80",
		publishedAt: "2026-02-04T21:30:00Z",
		source: { name: "SportsWire" },
		category: "Sports",
		trending: true,
		sentiment: "positive"
	},
	{
		id: 4,
		title: "New Breakthrough in Cancer Screening",
		description: "Researchers announce a low‑cost test that improves early detection rates.",
		url: "https://example.com/cancer-screening",
		urlToImage: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=900&q=80",
		publishedAt: "2026-02-04T15:05:00Z",
		source: { name: "HealthLine" },
		category: "Health",
		sentiment: "positive"
	},
	{
		id: 5,
		title: "Ocean Cleanup Project Scales to New Region",
		description: "A fleet of autonomous collectors removes tons of plastic waste.",
		url: "https://example.com/ocean-cleanup",
		urlToImage: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80",
		publishedAt: "2026-02-04T12:15:00Z",
		source: { name: "GreenWorld" },
		category: "Science",
		sentiment: "positive"
	},
	{
		id: 6,
		title: "Indie Film Wins Top Festival Prize",
		description: "A minimalist drama captures the grand jury award and sparks streaming interest.",
		url: "https://example.com/indie-film",
		urlToImage: "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=900&q=80",
		publishedAt: "2026-02-03T19:00:00Z",
		source: { name: "CultureNow" },
		category: "Entertainment",
		sentiment: "neutral"
	},
	{
		id: 7,
		title: "Satellite Internet Expands to Remote Villages",
		description: "New low‑orbit launches aim to bridge the digital divide.",
		url: "https://example.com/satellite-internet",
		urlToImage: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=900&q=80",
		publishedAt: "2026-02-03T11:45:00Z",
		source: { name: "TechToday" },
		category: "Technology",
		trending: true,
		sentiment: "positive"
	},
	{
		id: 8,
		title: "Historic Peace Talks Resume",
		description: "Leaders meet to outline a framework for long‑term stability.",
		url: "https://example.com/peace-talks",
		urlToImage: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=900&q=80",
		publishedAt: "2026-02-02T14:20:00Z",
		source: { name: "WorldReport" },
		category: "World",
		sentiment: "neutral"
	},
	{
		id: 9,
		title: "Election Reform Bill Advances",
		description: "The proposal includes expanded early voting and stronger audit rules.",
		url: "https://example.com/election-reform",
		urlToImage: "https://images.unsplash.com/photo-1529101091764-c3526daf38fe?auto=format&fit=crop&w=900&q=80",
		publishedAt: "2026-02-02T09:10:00Z",
		source: { name: "PolicyWatch" },
		category: "Politics",
		sentiment: "neutral"
	},
	{
		id: 10,
		title: "Startup Unveils Battery with 2x Capacity",
		description: "Solid‑state cells promise longer range and faster charging.",
		url: "https://example.com/solid-state-battery",
		urlToImage: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80",
		publishedAt: "2026-02-01T18:55:00Z",
		source: { name: "EnergyBeat" },
		category: "Science",
		trending: true,
		sentiment: "positive"
	},
	{
		id: 11,
		title: "Community Health Drive Reaches 1M Vaccinations",
		description: "Mobile clinics improve access in rural regions.",
		url: "https://example.com/health-drive",
		urlToImage: "https://images.unsplash.com/photo-1580281658629-26002d1c6e12?auto=format&fit=crop&w=900&q=80",
		publishedAt: "2026-02-01T12:00:00Z",
		source: { name: "HealthLine" },
		category: "Health",
		sentiment: "positive"
	},
	{
		id: 12,
		title: "Global Music Tour Announces New Dates",
		description: "Additional shows added after record‑breaking ticket demand.",
		url: "https://example.com/music-tour",
		urlToImage: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=900&q=80",
		publishedAt: "2026-01-31T20:15:00Z",
		source: { name: "StagePass" },
		category: "Entertainment",
		sentiment: "positive"
	}
];

const normalizeArticle = (item, idx = 0) => {
	const image = item?.urlToImage || item?.image || item?.imageUrl || "https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=900&q=80";
	const title = item?.title || item?.headline || "Untitled Story";
	const description = item?.description || item?.summary || item?.content || "";
	const publishedAt = item?.publishedAt || item?.date || new Date().toISOString();
	return {
		id: item?.id ?? idx + 1,
		title,
		description,
		url: item?.url || item?.link || "#",
		urlToImage: image,
		publishedAt,
		source: item?.source || { name: item?.author || "NewsSense" },
		category: item?.category || "General",
		trending: Boolean(item?.trending),
		sentiment: item?.sentiment || "neutral"
	};
};

const categories = [
	"All", "Technology", "Business", "Sports", "Entertainment", "Science", "Health", "World", "Politics"
];

function TrendingBadge() {
	return <span className="trending-badge">🔥 Trending</span>;
}

function NewsCard({ article, onClick, onBookmark, isBookmarked, onShare }) {
	return (
		<div className="news-card" tabIndex={0} aria-label={article.title} onClick={onClick}>
			<div className="news-img-wrapper">
				<img
					src={article.urlToImage || "/public/default-news.jpg"}
					alt={article.title}
					loading="lazy"
				/>
				{article.trending && <TrendingBadge />}
			</div>
			<div className="news-content">
				<div className="news-tags">
					<span className="news-pill category">{article.category || "General"}</span>
					<span className={`news-pill sentiment ${article.sentiment || "neutral"}`}>{article.sentiment || "neutral"}</span>
				</div>
				<h3>{article.title}</h3>
				<p className="news-meta">
					<span>{article.source?.name || "Unknown"}</span> · <span>{new Date(article.publishedAt).toLocaleDateString()}</span>
				</p>
				<p className="news-desc">{article.description}</p>
				<div className="news-actions">
					<button
						className={isBookmarked ? "bookmark active" : "bookmark"}
						onClick={e => { e.stopPropagation(); onBookmark(); }}
						aria-label={isBookmarked ? "Remove Bookmark" : "Add Bookmark"}
						data-tooltip={isBookmarked ? "Remove bookmark" : "Save story"}
					>
						{isBookmarked ? "★" : "☆"}
					</button>
					<button
						className="share"
						onClick={e => { e.stopPropagation(); onShare(); }}
						aria-label="Share News"
						data-tooltip="Share"
					>
						🔗
					</button>
				</div>
			</div>
		</div>
	);
}

export default function AllNewsPage() {
	const { theme } = useTheme();
	const { bookmarks, addBookmark, removeBookmark, isBookmarked } = useBookmarks();
	const { showToast } = useToast();
	const [news, setNews] = useState([]);
	const [filtered, setFiltered] = useState([]);
	const [search, setSearch] = useState("");
	const [category, setCategory] = useState("All");
	const [loading, setLoading] = useState(true);
	const [page, setPage] = useState(1);
	const [hasMore, setHasMore] = useState(true);
	const [shareArticle, setShareArticle] = useState(null);
	const [showScrollTop, setShowScrollTop] = useState(false);
	const loader = useRef();

	// Fetch news with pagination
	const fetchNews = useCallback(async (pageNum = 1) => {
		setLoading(true);
		try {
			const data = await newsAPI.getNews({
				topic: 'general',
				language: 'en',
				page: pageNum,
				page_size: 20
			});
			
			const list = data?.articles || [];
			const normalized = list.map((item, idx) => normalizeArticle(item, idx));
			
			if (normalized.length > 0) {
				setNews(prev => pageNum === 1 ? normalized : [...prev, ...normalized]);
				setHasMore(normalized.length >= 20);
			} else if (pageNum === 1) {
				setNews(fallbackNews.map((item, idx) => normalizeArticle(item, idx)));
				setHasMore(false);
			}
		} catch (err) {
			console.error('Failed to fetch news:', getErrorMessage(err));
			if (pageNum === 1) {
				setNews(fallbackNews.map((item, idx) => normalizeArticle(item, idx)));
				setHasMore(false);
			}
		}
		setLoading(false);
	}, [showToast]);

	useEffect(() => {
		fetchNews(1);
		// eslint-disable-next-line
	}, []);

	// Infinite scroll
	useEffect(() => {
		if (!hasMore || loading) return;
		const handleScroll = () => {
			setShowScrollTop(window.scrollY > 480);
			if (
				window.innerHeight + document.documentElement.scrollTop + 200 >=
				document.documentElement.offsetHeight
			) {
				setPage(p => p + 1);
			}
		};
		window.addEventListener("scroll", handleScroll);
		return () => window.removeEventListener("scroll", handleScroll);
	}, [hasMore, loading]);

	useEffect(() => {
		if (page > 1) fetchNews(page);
		// eslint-disable-next-line
	}, [page]);

	// Filter and search
	useEffect(() => {
		let filteredNews = news;
		if (category !== "All") {
			filteredNews = filteredNews.filter(n => n.category === category);
		}
		if (search.trim()) {
			filteredNews = filteredNews.filter(n =>
				n.title.toLowerCase().includes(search.toLowerCase()) ||
				n.description?.toLowerCase().includes(search.toLowerCase())
			);
		}
		setFiltered(filteredNews);
	}, [news, search, category]);

	// Bookmark handler
	const handleBookmark = (article) => {
		const key = article?.id ?? article?.url;
		if (isBookmarked(key)) {
			removeBookmark(key);
		} else {
			addBookmark(article);
		}
		showToast(
			isBookmarked(key)
				? "Bookmark removed"
				: "Bookmarked!",
			"success"
		);
	};

	// Share handler
	const handleShare = (article) => {
		setShareArticle(article);
	};

	// Card click handler
	const handleCardClick = (article) => {
		window.open(`/news/${encodeURIComponent(article.url)}`, "_blank");
	};

	const scrollToTop = () => {
		window.scrollTo({ top: 0, behavior: "smooth" });
	};

	return (
		<div className={`all-news-page ${theme}`}>
			<div className="all-news-hero">
				<div className="hero-left">
					<span className="hero-badge">NewsSense AI • Live</span>
					<h1>All News</h1>
					<p className="hero-subtitle">
						Curated, high‑signal headlines with sentiment tags and smart insights.
					</p>
					<div className="hero-stats">
						<div className="stat">
							<span className="stat-value">{filtered.length}</span>
							<span className="stat-label">Stories</span>
						</div>
						<div className="stat">
							<span className="stat-value">{categories.length - 1}</span>
							<span className="stat-label">Categories</span>
						</div>
						<div className="stat">
							<span className="stat-value">{bookmarks.length}</span>
							<span className="stat-label">Bookmarked</span>
						</div>
					</div>
				</div>
				<div className="hero-right">
					<div className="search-filter-row">
						<input
							type="text"
							placeholder="Search news..."
							value={search}
							onChange={e => setSearch(e.target.value)}
							aria-label="Search news"
						/>
						<select
							value={category}
							onChange={e => setCategory(e.target.value)}
							aria-label="Filter by category"
						>
							{categories.map(cat => (
								<option key={cat} value={cat}>{cat}</option>
							))}
						</select>
					</div>
					<div className="hero-glass" />
				</div>
			</div>
			{filtered.length > 0 && !loading && (
				<div className="top-story">
					<div className="top-story-media" onClick={() => handleCardClick(filtered[0])}>
						<img src={filtered[0].urlToImage} alt={filtered[0].title} />
						<span className="top-story-badge">Top Story</span>
					</div>
					<div className="top-story-content">
						<div className="news-tags">
							<span className="news-pill category">{filtered[0].category || "General"}</span>
							<span className={`news-pill sentiment ${filtered[0].sentiment || "neutral"}`}>{filtered[0].sentiment || "neutral"}</span>
						</div>
						<h2>{filtered[0].title}</h2>
						<p className="top-story-meta">
							<span>{filtered[0].source?.name || "Unknown"}</span> · <span>{new Date(filtered[0].publishedAt).toLocaleDateString()}</span>
						</p>
						<p className="top-story-desc">{filtered[0].description}</p>
						<div className="top-story-actions">
							<button className="primary" onClick={() => handleCardClick(filtered[0])}>Read Story</button>
							<button className="ghost" onClick={() => handleShare(filtered[0])}>Share</button>
						</div>
					</div>
				</div>
			)}
			<div className="grid-header">
				<h3>Latest Headlines</h3>
				<div className="grid-divider" />
			</div>
			<div className="category-chips">
				{categories.map((cat) => (
					<button
						key={cat}
						className={`chip ${category === cat ? "active" : ""}`}
						onClick={() => setCategory(cat)}
					>
						{cat}
					</button>
				))}
			</div>
			<div className="news-list">
				{filtered.length === 0 && !loading && (
					<div className="no-news">
						<div className="no-news-card">
							<div className="no-news-icon">🧭</div>
							<h3>No stories match your search</h3>
							<p>Try a different keyword or switch the category filter.</p>
						</div>
					</div>
				)}
				{filtered.map((article, idx) => (
					<NewsCard
						key={article.url + idx}
						article={article}
						onClick={() => handleCardClick(article)}
						onBookmark={() => handleBookmark(article)}
						isBookmarked={isBookmarked(article?.id ?? article?.url)}
						onShare={() => handleShare(article)}
					/>
				))}
				{loading && (
					<div className="news-skeletons">
						{[...Array(6)].map((_, i) => (
							<div className="news-card skeleton" key={i} />
						))}
					</div>
				)}
			</div>
			<button
				className={`scroll-top ${showScrollTop ? "visible" : ""}`}
				onClick={scrollToTop}
				aria-label="Scroll to top"
			>
				↑
			</button>
			{shareArticle && (
				<ShareModal
					open={!!shareArticle}
					onClose={() => setShareArticle(null)}
					url={shareArticle.url}
					title={shareArticle.title}
				/>
			)}
			<div ref={loader} />
		</div>
	);
}
