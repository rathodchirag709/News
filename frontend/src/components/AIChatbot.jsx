import React, { useState, useRef, useEffect } from 'react';
import '../styles/AIChatbot.css';

function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, type: 'bot', text: 'Hi! 👋 I\'m your AI assistant. Ask me anything about news sentiment analysis!' }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = () => {
    if (! inputText.trim()) return;

    const userMessage = {
      id: Date.now(),
      type: 'user',
      text: inputText
    };

    setMessages([...messages, userMessage]);
    setInputText('');
    setIsTyping(true);

    setTimeout(() => {
      const botResponse = generateResponse(inputText);
      setMessages(prev => [...prev, {
        id: Date.now(),
        type: 'bot',
        text: botResponse
      }]);
      setIsTyping(false);
    }, 1500);
  };

  const generateResponse = (question) => {
    const q = question.toLowerCase();
    
    if (q.includes('sentiment') || q.includes('analyze')) {
      return '📊 Sentiment analysis uses NLP to determine if news is positive, negative, or neutral.  Upload a news article to try it out!';
    } else if (q.includes('language')) {
      return '🌍 We support 5 languages: English, Hindi, Marathi, Gujarati, and Tamil! ';
    } else if (q.includes('accuracy')) {
      return '🎯 Our AI model has 95%+ accuracy across all supported languages!';
    } else if (q.includes('how') || q.includes('work')) {
      return '⚙️ Our system uses advanced machine learning models trained on millions of news articles to detect sentiment patterns. ';
    } else if (q.includes('upload')) {
      return '📤 Go to Upload page and paste your news article or upload a file.  Click "Analyze Sentiment" to see results!';
    } else {
      return '🤔 That\'s interesting! Try asking about sentiment analysis, supported languages, or how to upload news. ';
    }
  };

  const quickQuestions = [
    '💡 How does sentiment analysis work?',
    '🌍 What languages are supported?',
    '📤 How do I upload news? ',
    '🎯 What is the accuracy? '
  ];

  return (
    <>
      <button
        className={`chatbot-fab ${isOpen ? 'open' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? '✕' : '🤖'}
      </button>

      {isOpen && (
        <div className="chatbot-window">
          <div className="chatbot-header">
            <div className="header-info">
              <div className="bot-avatar">🤖</div>
              <div>
                <h4>AI Assistant</h4>
                <span className="status">● Online</span>
              </div>
            </div>
            <button className="minimize-btn" onClick={() => setIsOpen(false)}>
              ─
            </button>
          </div>

          <div className="chatbot-messages">
            {messages.map((msg) => (
              <div key={msg.id} className={`message ${msg.type}`}>
                {msg.type === 'bot' && <div className="msg-avatar">🤖</div>}
                <div className="msg-bubble">
                  <p>{msg.text}</p>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="message bot">
                <div className="msg-avatar">🤖</div>
                <div className="msg-bubble typing">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {messages.length === 1 && (
            <div className="quick-questions">
              <p className="quick-title">Quick questions:</p>
              {quickQuestions.map((q, idx) => (
                <button
                  key={idx}
                  className="quick-btn"
                  onClick={() => {
                    setInputText(q. substring(2));
                  }}
                >
                  {q}
                </button>
              ))}
            </div>
          )}

          <div className="chatbot-input">
            <input
              type="text"
              placeholder="Ask me anything..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            />
            <button className="send-btn" onClick={handleSend}>
              ➤
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default AIChatbot;