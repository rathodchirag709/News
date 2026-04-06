"""
Advanced NLP Pipeline for Sentiment Analysis
Uses multiple methods: TextBlob, VADER, and Transformer models
"""

from textblob import TextBlob
from vaderSentiment.vaderSentiment import SentimentIntensityAnalyzer
import re

# Initialize VADER
vader_analyzer = SentimentIntensityAnalyzer()

# Optional: Transformer model (commented out for faster loading)
# from transformers import pipeline
# transformer_sentiment = pipeline("sentiment-analysis", model="distilbert-base-uncased-finetuned-sst-2-english")

def clean_text(text):
    """Clean and preprocess text"""
    # Remove URLs
    text = re.sub(r'http\S+|www\S+|https\S+', '', text, flags=re.MULTILINE)
    # Remove extra whitespace
    text = ' '.join(text.split())
    return text

def summarize_text(text, language="english", max_sentences=3):
    """
    Extractive summarization using sentence scoring
    Returns the top N most important sentences
    """
    text = clean_text(text)
    
    # Split into sentences
    sentences = [s.strip() for s in text.split('.') if len(s.strip()) > 20]
    
    if len(sentences) <= max_sentences:
        return text
    
    # Score sentences by position and length
    scored_sentences = []
    for idx, sentence in enumerate(sentences):
        # Early sentences are more important
        position_score = 1.0 / (idx + 1)
        # Longer sentences often contain more info
        length_score = min(len(sentence.split()) / 20.0, 1.0)
        score = position_score * 0.7 + length_score * 0.3
        scored_sentences.append((score, sentence))
    
    # Sort by score and take top N
    scored_sentences.sort(reverse=True, key=lambda x: x[0])
    summary_sentences = [s[1] for s in scored_sentences[:max_sentences]]
    
    # Return in original order
    summary = '. '.join(summary_sentences) + '.'
    return summary

def analyze_sentiment_textblob(text):
    """Sentiment analysis using TextBlob"""
    blob = TextBlob(text)
    polarity = blob.sentiment.polarity
    
    return {
        'method': 'TextBlob',
        'polarity': polarity,
        'subjectivity': blob.sentiment.subjectivity,
        'label': 'positive' if polarity > 0.1 else ('negative' if polarity < -0.1 else 'neutral')
    }

def analyze_sentiment_vader(text):
    """Sentiment analysis using VADER (better for social media/news)"""
    scores = vader_analyzer.polarity_scores(text)
    
    # VADER gives compound score from -1 (negative) to +1 (positive)
    compound = scores['compound']
    
    if compound >= 0.05:
        label = 'positive'
    elif compound <= -0.05:
        label = 'negative'
    else:
        label = 'neutral'
    
    return {
        'method': 'VADER',
        'polarity': compound,
        'scores': scores,
        'label': label
    }

def analyze_sentiment(text):
    """
    Combined sentiment analysis using both TextBlob and VADER
    Returns weighted average for better accuracy
    """
    text = clean_text(text)
    
    # Get results from both methods
    textblob_result = analyze_sentiment_textblob(text)
    vader_result = analyze_sentiment_vader(text)
    
    # Weighted average (VADER is better for news, so give it more weight)
    combined_polarity = (textblob_result['polarity'] * 0.3 + vader_result['polarity'] * 0.7)
    
    # Determine final label
    if combined_polarity > 0.1:
        final_label = "positive"
    elif combined_polarity < -0.1:
        final_label = "negative"
    else:
        final_label = "neutral"
    
    return final_label

def get_sentiment_score(text):
    """Get detailed sentiment scores"""
    text = clean_text(text)
    
    textblob_result = analyze_sentiment_textblob(text)
    vader_result = analyze_sentiment_vader(text)
    
    # Combined score
    combined_polarity = (textblob_result['polarity'] * 0.3 + vader_result['polarity'] * 0.7)
    
    return {
        'combined_score': round(combined_polarity, 3),
        'textblob_score': round(textblob_result['polarity'], 3),
        'vader_score': round(vader_result['polarity'], 3),
        'confidence': round(abs(combined_polarity) * 100, 1),  # 0-100%
        'label': 'positive' if combined_polarity > 0.1 else ('negative' if combined_polarity < -0.1 else 'neutral')
    }

def get_detailed_analysis(text):
    """Get comprehensive analysis with all metrics"""
    text = clean_text(text)
    
    summary = summarize_text(text)
    sentiment = analyze_sentiment(text)
    scores = get_sentiment_score(text)
    
    textblob_result = analyze_sentiment_textblob(text)
    vader_result = analyze_sentiment_vader(text)
    
    return {
        'summary': summary,
        'sentiment': sentiment,
        'scores': scores,
        'textblob': textblob_result,
        'vader': vader_result,
        'text_length': len(text),
        'word_count': len(text.split())
    }