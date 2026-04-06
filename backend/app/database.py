"""
Database connection with MongoDB
Falls back to in-memory storage if MongoDB is not available
"""

from pymongo import MongoClient
from pymongo.errors import ConnectionFailure, ServerSelectionTimeoutError
from config import Config
import logging
from datetime import datetime

logger = logging.getLogger(__name__)

# Try to connect to MongoDB
try:
    client = MongoClient(Config.MONGO_URI, serverSelectionTimeoutMS=3000)
    # Test connection
    client.admin.command('ping')
    db = client['news_sentiment_db']
    MONGODB_AVAILABLE = True
    logger.info("✅ MongoDB connected successfully")
except (ConnectionFailure, ServerSelectionTimeoutError) as e:
    logger.warning(f"⚠️  MongoDB not available: {e}. Using in-memory storage.")
    MONGODB_AVAILABLE = False
    db = None
    # In-memory storage as fallback
    memory_storage = {
        'users': [],
        'articles': [],
        'summaries': [],
        'history': []
    }

# Collections
if MONGODB_AVAILABLE:
    users_collection = db['users']
    articles_collection = db['articles']
    summaries_collection = db['summaries_sentiments']
    history_collection = db['history_trends']

# Helper functions for in-memory storage
def get_next_id(collection_name):
    """Generate next ID for in-memory storage"""
    if not memory_storage[collection_name]:
        return 1
    return max([item.get('_id', 0) for item in memory_storage[collection_name]]) + 1

# Database operations
def save_user(user_data):
    """Save user to database"""
    if MONGODB_AVAILABLE:
        return users_collection.insert_one(user_data)
    else:
        user_data['_id'] = get_next_id('users')
        user_data['created_at'] = datetime.utcnow().isoformat()
        memory_storage['users'].append(user_data)
        class MemoryResult:
            def __init__(self, id):
                self.inserted_id = id
        return MemoryResult(user_data['_id'])

def find_user_by_email(email):
    """Find user by email"""
    if MONGODB_AVAILABLE:
        return users_collection.find_one({"email": email})
    else:
        for user in memory_storage['users']:
            if user.get('email') == email:
                return user
        return None

def save_article(article_data):
    """Save article to database"""
    if MONGODB_AVAILABLE:
        return articles_collection.insert_one(article_data)
    else:
        article_data['_id'] = get_next_id('articles')
        article_data['created_at'] = datetime.utcnow().isoformat()
        memory_storage['articles'].append(article_data)
        class MemoryResult:
            def __init__(self, id):
                self.inserted_id = id
        return MemoryResult(article_data['_id'])

def save_summary_sentiment(data):
    """Save summary and sentiment analysis"""
    if MONGODB_AVAILABLE:
        return summaries_collection.insert_one(data)
    else:
        data['_id'] = get_next_id('summaries')
        data['created_at'] = datetime.utcnow().isoformat()
        memory_storage['summaries'].append(data)
        class MemoryResult:
            def __init__(self, id):
                self.inserted_id = id
        return MemoryResult(data['_id'])

def get_user_history(user_id):
    """Get user's sentiment history"""
    if MONGODB_AVAILABLE:
        results = list(summaries_collection.find({"user_id": user_id}))
        # Convert ObjectId to string for JSON serialization
        for result in results:
            if '_id' in result:
                result['_id'] = str(result['_id'])
        return results
    else:
        results = [item for item in memory_storage['summaries'] if item.get('user_id') == user_id]
        return results

def get_all_articles():
    """Get all articles"""
    if MONGODB_AVAILABLE:
        results = list(articles_collection.find().limit(100))
        for result in results:
            if '_id' in result:
                result['_id'] = str(result['_id'])
        return results
    else:
        return memory_storage['articles']

def clear_memory_storage():
    """Clear all in-memory storage (for testing)"""
    if not MONGODB_AVAILABLE:
        memory_storage['users'].clear()
        memory_storage['articles'].clear()
        memory_storage['summaries'].clear()
        memory_storage['history'].clear()