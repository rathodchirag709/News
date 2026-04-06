from flask import Blueprint, request, jsonify
from datetime import datetime
from flask_jwt_extended import jwt_required, get_jwt_identity
import requests
from config import Config
from app.nlp_pipeline import (
    summarize_text, analyze_sentiment, get_sentiment_score, 
    get_detailed_analysis, clean_text
)
from app.database import (
    save_article, save_summary_sentiment, get_user_history,
    get_all_articles
)
from app.auth import register_user, login_user
import logging

logger = logging.getLogger(__name__)
api = Blueprint('api', __name__)

@api.route('/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        "status": "healthy",
        "message": "NewsSense AI Backend is running",
        "timestamp": datetime.utcnow().isoformat()
    }), 200

@api.route('/auth/register', methods=['POST'])
def register():
    """Register new user"""
    data = request.json
    
    if not data.get('email') or not data.get('password'):
        return jsonify({"error": "Email and password required"}), 400
    
    result, status = register_user(
        data.get('name', 'User'),
        data.get('email'),
        data.get('password'),
        data.get('language', 'english')
    )
    return jsonify(result), status

@api.route('/auth/login', methods=['POST'])
def login():
    """Login user"""
    data = request.json
    
    if not data.get('email') or not data.get('password'):
        return jsonify({"error": "Email and password required"}), 400
    
    result, status = login_user(data.get('email'), data.get('password'))
    return jsonify(result), status

@api.route('/news', methods=['GET'])
def fetch_news():
    """Fetch news articles (public GET for demo)"""
    topic = request.args.get('topic', 'technology')
    language = request.args.get('language', 'en')
    url = f"https://newsapi.org/v2/everything?q={topic}&language={language}&apiKey={Config.NEWS_API_KEY}"
    try:
        response = requests.get(url, timeout=5)
        if response.status_code == 200:
            articles = response.json().get('articles', [])
            news = []
            for idx, art in enumerate(articles[:12]):
                news.append({
                    'id': idx+1,
                    'title': art.get('title'),
                    'summary': art.get('description'),
                    'date': art.get('publishedAt', '')[:10],
                    'author': art.get('author') or 'Unknown',
                    'image': art.get('urlToImage'),
                    'category': topic.title(),
                    'sentiment': 'neutral',
                    'content': art.get('content') or art.get('description') or '',
                    'url': art.get('url')
                })
            if news:
                return jsonify({'news': news}), 200
    except Exception as e:
        print('NewsAPI error:', e)
    # Fallback dummy news
    dummy_news = [
        {
            'id': 1,
            'title': 'Demo News: AI Revolutionizes News Industry',
            'summary': 'Artificial Intelligence is transforming how news is gathered, analyzed, and delivered.',
            'date': '2026-01-19',
            'author': 'Jane Doe',
            'image': 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80',
            'category': topic.title(),
            'sentiment': 'positive',
            'content': 'Full details about how AI is revolutionizing the news industry...\n\nThis is a demo fallback article.',
            'url': 'https://example.com/demo-news-1'
        },
        {
            'id': 2,
            'title': 'Demo News: Global Markets Rally',
            'summary': 'Stock markets around the world see significant gains amid economic optimism.',
            'date': '2026-01-18',
            'author': 'John Smith',
            'image': 'https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=600&q=80',
            'category': topic.title(),
            'sentiment': 'neutral',
            'content': 'Full details about the global market rally...\n\nThis is a demo fallback article.',
            'url': 'https://example.com/demo-news-2'
        }
    ]
    return jsonify({'news': dummy_news}), 200

@api.route('/news/search', methods=['GET'])
def search_news():
    """Search news articles"""
    from app.news_api import search_news as search_news_api
    
    try:
        query = request.args.get('q', '')
        if not query:
            return jsonify({"error": "Query parameter 'q' is required"}), 400
        
        language = request.args.get('language', 'en')
        sort_by = request.args.get('sort_by', 'publishedAt')
        page = int(request.args.get('page', 1))
        page_size = int(request.args.get('page_size', 20))
        
        if page_size > 100:
            page_size = 100
        
        result = search_news_api(query, language, sort_by, page, page_size)
        return jsonify(result), 200
        
    except Exception as e:
        logger.error(f"News search error: {str(e)}")
        return jsonify({
            "success": False,
            "error": "Search failed",
            "details": str(e)
        }), 500

@api.route('/news/categories', methods=['GET'])
def get_news_categories():
    """Get available news categories"""
    from app.news_api import get_categories
    
    categories = get_categories()
    return jsonify({
        "success": True,
        "categories": categories
    }), 200

@api.route('/analyze', methods=['POST'])
@jwt_required()
def analyze():
    """Comprehensive text analysis with detailed sentiment scoring"""
    data = request.json
    text = data.get('text')
    article_id = data.get('article_id')
    title = data.get('title', 'Untitled')
    user_id = get_jwt_identity()
    
    if not text:
        return jsonify({"error": "No text provided"}), 400
    
    try:
        # Get detailed analysis
        analysis = get_detailed_analysis(text)
        
        # Save to database
        analysis_data = {
            "user_id": user_id,
            "article_id": article_id,
            "title": title,
            "summary": analysis['summary'],
            "sentiment": analysis['sentiment'],
            "sentiment_scores": analysis['scores'],
            "textblob_analysis": analysis['textblob'],
            "vader_analysis": analysis['vader'],
            "text_length": analysis['text_length'],
            "word_count": analysis['word_count'],
            "created_at": datetime.utcnow().isoformat()
        }
        save_summary_sentiment(analysis_data)
        
        return jsonify({
            "success": True,
            "summary": analysis['summary'],
            "sentiment": analysis['sentiment'],
            "scores": analysis['scores'],
            "details": {
                "textblob": analysis['textblob'],
                "vader": analysis['vader'],
                "text_length": analysis['text_length'],
                "word_count": analysis['word_count']
            }
        }), 200
        
    except Exception as e:
        logger.error(f"Analysis error: {str(e)}")
        return jsonify({"error": "Analysis failed", "details": str(e)}), 500

@api.route('/analyze/quick', methods=['POST'])
def analyze_quick():
    """Quick sentiment analysis without authentication (for demo)"""
    data = request.json
    text = data.get('text')
    
    if not text:
        return jsonify({"error": "No text provided"}), 400
    
    try:
        text = clean_text(text)
        sentiment = analyze_sentiment(text)
        scores = get_sentiment_score(text)
        
        return jsonify({
            "sentiment": sentiment,
            "score": scores['combined_score'],
            "confidence": scores['confidence'],
            "label": scores['label']
        }), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@api.route('/history', methods=['GET'])
@jwt_required()
def get_history():
    """Get user's sentiment history"""
    user_id = get_jwt_identity()
    history = get_user_history(user_id)
    return jsonify({"success": True, "history": history, "count": len(history)}), 200

@api.route('/export', methods=['POST'])
@jwt_required()
def export_data():
    """Export analysis data in various formats"""
    from app.export_utils import generate_pdf_report, generate_excel_report, generate_csv_report
    from flask import send_file
    
    data = request.json
    format_type = data.get('format', 'pdf').lower()  # pdf, excel, csv
    analysis_ids = data.get('analysis_ids', [])
    user_id = get_jwt_identity()
    
    # Get analysis data
    if analysis_ids:
        # Get specific analyses
        history = get_user_history(user_id)
        analysis_data = [item for item in history if str(item.get('_id')) in analysis_ids]
    else:
        # Export all user history
        analysis_data = get_user_history(user_id)
    
    if not analysis_data:
        return jsonify({"error": "No data to export"}), 400
    
    try:
        user_info = {"name": "User"}  # Could fetch from database
        
        if format_type == 'pdf':
            buffer = generate_pdf_report(analysis_data, user_info)
            return send_file(
                buffer,
                mimetype='application/pdf',
                as_attachment=True,
                download_name=f'sentiment_analysis_{datetime.now().strftime("%Y%m%d")}.pdf'
            )
        elif format_type == 'excel' or format_type == 'xlsx':
            buffer = generate_excel_report(analysis_data, user_info)
            return send_file(
                buffer,
                mimetype='application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
                as_attachment=True,
                download_name=f'sentiment_analysis_{datetime.now().strftime("%Y%m%d")}.xlsx'
            )
        elif format_type == 'csv':
            buffer = generate_csv_report(analysis_data)
            return send_file(
                buffer,
                mimetype='text/csv',
                as_attachment=True,
                download_name=f'sentiment_analysis_{datetime.now().strftime("%Y%m%d")}.csv'
            )
        else:
            return jsonify({"error": "Invalid format. Use 'pdf', 'excel', or 'csv'"}), 400
            
    except Exception as e:
        logger.error(f"Export error: {str(e)}")
        return jsonify({"error": "Export failed", "details": str(e)}), 500

@api.route('/analytics/stats', methods=['GET'])
@jwt_required()
def get_analytics_stats():
    """Get user analytics statistics"""
    user_id = get_jwt_identity()
    history = get_user_history(user_id)
    
    if not history:
        return jsonify({
            "total_analyses": 0,
            "sentiment_distribution": {"positive": 0, "negative": 0, "neutral": 0},
            "average_score": 0,
            "recent_trend": "neutral"
        }), 200
    
    # Calculate statistics
    total = len(history)
    sentiments = [item.get('sentiment', 'neutral') for item in history]
    positive_count = sentiments.count('positive')
    negative_count = sentiments.count('negative')
    neutral_count = sentiments.count('neutral')
    
    # Average score
    scores = []
    for item in history:
        score_data = item.get('sentiment_scores', {})
        if isinstance(score_data, dict):
            score = score_data.get('combined_score', 0)
        else:
            score = 0
        scores.append(score)
    
    avg_score = sum(scores) / len(scores) if scores else 0
    
    # Recent trend (last 10)
    recent = history[-10:] if len(history) >= 10 else history
    recent_sentiments = [item.get('sentiment', 'neutral') for item in recent]
    recent_positive = recent_sentiments.count('positive')
    recent_negative = recent_sentiments.count('negative')
    
    if recent_positive > recent_negative:
        trend = "positive"
    elif recent_negative > recent_positive:
        trend = "negative"
    else:
        trend = "neutral"
    
    return jsonify({
        "success": True,
        "total_analyses": total,
        "sentiment_distribution": {
            "positive": positive_count,
            "negative": negative_count,
            "neutral": neutral_count
        },
        "percentages": {
            "positive": round((positive_count / total) * 100, 1),
            "negative": round((negative_count / total) * 100, 1),
            "neutral": round((neutral_count / total) * 100, 1)
        },
        "average_score": round(avg_score, 3),
        "recent_trend": trend
    }), 200