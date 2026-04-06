"""
News API Integration Module
Handles fetching news articles from NewsAPI with fallback dummy data
"""

import logging
from newsapi import NewsApiClient
from datetime import datetime, timedelta
import os

logger = logging.getLogger(__name__)

# Initialize NewsAPI client
NEWS_API_KEY = os.environ.get('NEWS_API_KEY', '')
newsapi = None

if NEWS_API_KEY:
    try:
        newsapi = NewsApiClient(api_key=NEWS_API_KEY)
        logger.info("✅ NewsAPI client initialized")
    except Exception as e:
        logger.warning(f"⚠️ NewsAPI initialization failed: {str(e)}")
else:
    logger.warning("⚠️ NEWS_API_KEY not found in environment")

# Cache for API responses (simple in-memory cache)
_cache = {}
_cache_ttl = 300  # 5 minutes

def _get_cache_key(topic, language, page):
    """Generate cache key"""
    return f"{topic}_{language}_{page}"

def _is_cache_valid(key):
    """Check if cache entry is still valid"""
    if key not in _cache:
        return False
    timestamp, _ = _cache[key]
    return (datetime.now() - timestamp).seconds < _cache_ttl

def fetch_news(topic='technology', language='en', page=1, page_size=20):
    """
    Fetch news articles from NewsAPI with caching
    
    Args:
        topic: News category or keyword
        language: Language code (en, hi, etc.)
        page: Page number
        page_size: Number of articles per page
    
    Returns:
        dict: News articles with metadata
    """
    # Check cache first
    cache_key = _get_cache_key(topic, language, page)
    if _is_cache_valid(cache_key):
        logger.info(f"Returning cached news for {cache_key}")
        _, cached_data = _cache[cache_key]
        return cached_data
    
    # Try to fetch from NewsAPI
    if newsapi:
        try:
            # Calculate date range (last 7 days)
            to_date = datetime.now()
            from_date = to_date - timedelta(days=7)
            
            # Fetch top headlines or everything
            if topic in ['business', 'entertainment', 'general', 'health', 'science', 'sports', 'technology']:
                response = newsapi.get_top_headlines(
                    category=topic,
                    language=language,
                    page=page,
                    page_size=page_size
                )
            else:
                response = newsapi.get_everything(
                    q=topic,
                    language=language,
                    from_param=from_date.strftime('%Y-%m-%d'),
                    to=to_date.strftime('%Y-%m-%d'),
                    sort_by='publishedAt',
                    page=page,
                    page_size=page_size
                )
            
            if response.get('status') == 'ok':
                articles = response.get('articles', [])
                
                # Format articles
                formatted_articles = []
                for article in articles:
                    formatted_articles.append({
                        'title': article.get('title', 'No Title'),
                        'description': article.get('description', ''),
                        'content': article.get('content', ''),
                        'url': article.get('url', ''),
                        'urlToImage': article.get('urlToImage', ''),
                        'publishedAt': article.get('publishedAt', ''),
                        'source': article.get('source', {}).get('name', 'Unknown'),
                        'author': article.get('author', 'Unknown')
                    })
                
                result = {
                    'success': True,
                    'articles': formatted_articles,
                    'totalResults': response.get('totalResults', len(formatted_articles)),
                    'page': page,
                    'source': 'newsapi'
                }
                
                # Cache the result
                _cache[cache_key] = (datetime.now(), result)
                logger.info(f"Fetched {len(formatted_articles)} articles from NewsAPI")
                
                return result
            else:
                logger.warning(f"NewsAPI returned non-ok status: {response.get('status')}")
                
        except Exception as e:
            logger.error(f"NewsAPI fetch error: {str(e)}")
    
    # Fallback to dummy data
    logger.info("Using fallback dummy news data")
    return _get_dummy_news(topic, page, page_size)

def _get_dummy_news(topic, page=1, page_size=20):
    """Generate dummy news articles as fallback"""
    
    dummy_articles = [
        {
            'title': f'{topic.capitalize()} Innovation: Major Breakthrough Announced',
            'description': f'Industry leaders announce significant advancement in {topic} sector with new technology.',
            'content': f'A major breakthrough in {topic} has been announced by researchers. This development could revolutionize the industry and bring significant benefits to users worldwide. The innovation combines cutting-edge research with practical applications.',
            'url': f'https://example.com/news/{topic}-breakthrough',
            'urlToImage': 'https://via.placeholder.com/800x400?text=News+Image',
            'publishedAt': (datetime.now() - timedelta(hours=2)).isoformat(),
            'source': 'Tech News Daily',
            'author': 'John Doe'
        },
        {
            'title': f'Global {topic.capitalize()} Conference Highlights Future Trends',
            'description': f'Annual {topic} conference showcases emerging trends and innovations.',
            'content': f'The annual global {topic} conference brought together industry experts to discuss future trends. Key topics included sustainability, innovation, and digital transformation. Attendees shared insights on upcoming challenges and opportunities.',
            'url': f'https://example.com/news/{topic}-conference',
            'urlToImage': 'https://via.placeholder.com/800x400?text=Conference',
            'publishedAt': (datetime.now() - timedelta(hours=5)).isoformat(),
            'source': 'Industry Insider',
            'author': 'Jane Smith'
        },
        {
            'title': f'New Study Reveals Impact of {topic.capitalize()} on Economy',
            'description': f'Recent research shows significant economic impact from {topic} sector growth.',
            'content': f'A comprehensive study has revealed the substantial economic impact of the {topic} sector. The research indicates strong growth potential and increased job creation. Economists predict continued expansion in coming years.',
            'url': f'https://example.com/news/{topic}-economy',
            'urlToImage': 'https://via.placeholder.com/800x400?text=Economy',
            'publishedAt': (datetime.now() - timedelta(hours=8)).isoformat(),
            'source': 'Economic Review',
            'author': 'Michael Johnson'
        },
        {
            'title': f'{topic.capitalize()} Startup Secures Major Funding Round',
            'description': f'Promising startup in {topic} space raises significant capital for expansion.',
            'content': f'A promising startup in the {topic} industry has secured substantial funding in its latest round. Investors expressed confidence in the company\'s innovative approach and growth potential. The funding will be used for expansion and product development.',
            'url': f'https://example.com/news/{topic}-startup',
            'urlToImage': 'https://via.placeholder.com/800x400?text=Startup',
            'publishedAt': (datetime.now() - timedelta(hours=12)).isoformat(),
            'source': 'Startup Weekly',
            'author': 'Sarah Wilson'
        },
        {
            'title': f'Experts Debate Future of {topic.capitalize()} Regulation',
            'description': f'Policy makers and industry leaders discuss regulatory framework for {topic}.',
            'content': f'A heated debate over {topic} regulation continues among experts and policymakers. Key concerns include privacy, security, and innovation. Stakeholders are working to find balanced solutions that protect consumers while fostering growth.',
            'url': f'https://example.com/news/{topic}-regulation',
            'urlToImage': 'https://via.placeholder.com/800x400?text=Regulation',
            'publishedAt': (datetime.now() - timedelta(hours=16)).isoformat(),
            'source': 'Policy Today',
            'author': 'David Brown'
        }
    ]
    
    # Add more dummy articles to reach page_size
    while len(dummy_articles) < page_size:
        dummy_articles.extend(dummy_articles[:min(5, page_size - len(dummy_articles))])
    
    # Paginate
    start_idx = (page - 1) * page_size
    end_idx = start_idx + page_size
    paginated_articles = dummy_articles[start_idx:end_idx]
    
    return {
        'success': True,
        'articles': paginated_articles,
        'totalResults': len(dummy_articles),
        'page': page,
        'source': 'dummy'
    }

def search_news(query, language='en', sort_by='publishedAt', page=1, page_size=20):
    """
    Search for news articles by query
    
    Args:
        query: Search query
        language: Language code
        sort_by: Sort method (publishedAt, relevancy, popularity)
        page: Page number
        page_size: Results per page
    
    Returns:
        dict: Search results
    """
    cache_key = f"search_{query}_{language}_{sort_by}_{page}"
    
    if _is_cache_valid(cache_key):
        _, cached_data = _cache[cache_key]
        return cached_data
    
    if newsapi:
        try:
            to_date = datetime.now()
            from_date = to_date - timedelta(days=7)
            
            response = newsapi.get_everything(
                q=query,
                language=language,
                from_param=from_date.strftime('%Y-%m-%d'),
                to=to_date.strftime('%Y-%m-%d'),
                sort_by=sort_by,
                page=page,
                page_size=page_size
            )
            
            if response.get('status') == 'ok':
                articles = response.get('articles', [])
                formatted_articles = [{
                    'title': a.get('title', ''),
                    'description': a.get('description', ''),
                    'content': a.get('content', ''),
                    'url': a.get('url', ''),
                    'urlToImage': a.get('urlToImage', ''),
                    'publishedAt': a.get('publishedAt', ''),
                    'source': a.get('source', {}).get('name', ''),
                    'author': a.get('author', '')
                } for a in articles]
                
                result = {
                    'success': True,
                    'articles': formatted_articles,
                    'totalResults': response.get('totalResults', 0),
                    'page': page
                }
                
                _cache[cache_key] = (datetime.now(), result)
                return result
                
        except Exception as e:
            logger.error(f"Search error: {str(e)}")
    
    # Fallback to dummy search results
    return _get_dummy_news(query, page, page_size)

def get_categories():
    """Get available news categories"""
    return [
        'business',
        'entertainment',
        'general',
        'health',
        'science',
        'sports',
        'technology'
    ]

def clear_cache():
    """Clear the news cache"""
    global _cache
    _cache = {}
    logger.info("News cache cleared")
