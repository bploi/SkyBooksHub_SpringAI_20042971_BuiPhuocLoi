import React, { useState } from 'react';
import { chatWithAI } from '../api/booksApi';

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { sender: 'bot', text: 'Xin chào! Tôi là trợ lý AI của SkyBooks. Tôi có thể giúp gì cho bạn hôm nay?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const toggleChat = () => setIsOpen(!isOpen);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = { sender: 'user', text: input };
    setMessages([...messages, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await chatWithAI(input);
      const botMessage = { sender: 'bot', text: response.content || 'Xin lỗi, tôi không thể trả lời lúc này.' };
      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error('Chat error:', error);
      setMessages(prev => [...prev, { sender: 'bot', text: 'Đã có lỗi xảy ra. Vui lòng thử lại.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      {/* Floating Button */}
      <button style={styles.fab} onClick={toggleChat}>
        {isOpen ? '✕' : '✨'}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div style={styles.chatWindow}>
          <div style={styles.header}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ fontSize: '1.5rem' }}>🤖</span>
              <div>
                <h4 style={{ margin: 0, fontSize: '1rem' }}>SkyBooks AI</h4>
                <span style={{ fontSize: '0.75rem', opacity: 0.8 }}>Đang hoạt động</span>
              </div>
            </div>
            <button onClick={toggleChat} style={styles.closeBtn}>×</button>
          </div>
          
          <div style={styles.messagesContainer}>
            {messages.map((msg, index) => (
              <div
                key={index}
                style={{
                  ...styles.message,
                  alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                  backgroundColor: msg.sender === 'user' ? '#4f46e5' : '#f1f5f9',
                  color: msg.sender === 'user' ? 'white' : '#1e293b',
                  borderBottomRightRadius: msg.sender === 'user' ? '4px' : '16px',
                  borderBottomLeftRadius: msg.sender === 'user' ? '16px' : '4px',
                }}
              >
                {msg.text}
              </div>
            ))}
            {isLoading && (
              <div style={{ ...styles.message, alignSelf: 'flex-start', backgroundColor: '#f1f5f9', color: '#1e293b', borderBottomLeftRadius: '4px' }}>
                <span>Đang trả lời...</span>
              </div>
            )}
          </div>

          <div style={styles.inputArea}>
            <input
              type="text"
              style={styles.input}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Hỏi tôi bất cứ điều gì..."
            />
            <button style={styles.sendButton} onClick={handleSend} disabled={isLoading || !input.trim()}>
              <span style={{ fontSize: '1.2rem' }}>✈️</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    position: 'fixed',
    bottom: '30px',
    right: '30px',
    zIndex: 1000,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-end',
    fontFamily: "'Outfit', sans-serif",
  },
  fab: {
    width: '60px',
    height: '60px',
    borderRadius: '30px',
    background: 'linear-gradient(135deg, #4f46e5 0%, #06b6d4 100%)',
    color: 'white',
    border: 'none',
    fontSize: '24px',
    cursor: 'pointer',
    boxShadow: '0 4px 15px rgba(79, 70, 229, 0.4)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    transition: 'all 0.3s ease',
  },
  chatWindow: {
    width: '380px',
    height: '500px',
    backgroundColor: 'white',
    borderRadius: '20px',
    boxShadow: '0 10px 25px rgba(0,0,0,0.1), 0 20px 48px rgba(0,0,0,0.05)',
    display: 'flex',
    flexDirection: 'column',
    marginBottom: '20px',
    overflow: 'hidden',
    border: '1px solid rgba(0,0,0,0.05)',
  },
  header: {
    background: 'linear-gradient(to right, #4f46e5, #4338ca)',
    color: 'white',
    padding: '16px 20px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  closeBtn: {
    background: 'none',
    border: 'none',
    color: 'white',
    fontSize: '1.5rem',
    cursor: 'pointer',
    opacity: 0.8,
  },
  messagesContainer: {
    flex: 1,
    padding: '20px',
    overflowY: 'auto',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    background: '#f8fafc',
  },
  message: {
    maxWidth: '75%',
    padding: '12px 16px',
    borderRadius: '16px',
    fontSize: '0.9rem',
    wordBreak: 'break-word',
    whiteSpace: 'pre-wrap',
    boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
  },
  inputArea: {
    display: 'flex',
    padding: '16px',
    backgroundColor: 'white',
    borderTop: '1px solid #f1f5f9',
    gap: '10px',
  },
  input: {
    flex: 1,
    padding: '12px 16px',
    border: '1px solid #e2e8f0',
    borderRadius: '12px',
    outline: 'none',
    fontSize: '0.9rem',
    transition: 'all 0.3s ease',
  },
  sendButton: {
    width: '45px',
    height: '45px',
    backgroundColor: '#4f46e5',
    color: 'white',
    border: 'none',
    borderRadius: '12px',
    cursor: 'pointer',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    transition: 'all 0.3s ease',
  },
};

export default Chatbot;
