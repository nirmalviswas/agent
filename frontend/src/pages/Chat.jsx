import React, { useState, useRef, useEffect } from 'react';
import { Navbar } from '../components/Navbar';
import { agentAPI } from '../services/api';

const MessageCard = ({ text }) => {
  // Check if the text looks like the structured card format
  // state: ... , facility: ..., amount: ...
  const lines = text.split('\n');
  const isStructured = lines.some(l => l.toLowerCase().includes('state:') || l.toLowerCase().includes('facility:'));

  if (!isStructured) return <div className="message-text">{text}</div>;

  return (
    <div className="chat-card">
      <div className="chat-card-title">Fiscal Record Detail</div>
      {lines.map((line, idx) => {
        if (!line.trim()) return null;
        if (line.includes(':')) {
          const [key, ...val] = line.split(':');
          return (
            <div key={idx} className="chat-card-row">
              <span style={{ fontWeight: 600, fontSize: '0.8rem' }}>{key.trim()}</span>
              <span style={{ fontSize: '0.85rem' }}>{val.join(':').trim()}</span>
            </div>
          );
        }
        return <div key={idx} style={{ padding: '4px 0', fontSize: '0.85rem' }}>{line}</div>;
      })}
    </div>
  );
};

export const Chat = () => {
  const [messages, setMessages] = useState([
    { role: 'assistant', text: 'I am a chatbot. I will answer regarding state debt details and RBI loan analytics. How can I help you today?' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMsg = input;
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setInput('');
    setLoading(true);

    try {
      const response = await agentAPI.ask(userMsg);
      setMessages(prev => [...prev, { role: 'assistant', text: response.data.answer }]);
    } catch (err) {
      setMessages(prev => [...prev, { role: 'assistant', text: 'The requested information is outside the scope of the current dataset or service error.' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ height: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <div style={{ flex: 1, overflowY: 'auto', padding: '40px 0' }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          {messages.map((m, i) => (
            <div key={i} style={{ 
              display: 'flex', 
              justifyContent: m.role === 'user' ? 'flex-end' : 'flex-start',
              marginBottom: '20px'
            }}>
              <div style={{ 
                maxWidth: '85%',
                padding: m.role === 'user' ? '12px 18px' : '0',
                borderRadius: '18px',
                background: m.role === 'user' ? 'var(--accent)' : 'transparent',
                color: m.role === 'user' ? 'white' : 'var(--text-main)',
                boxShadow: m.role === 'user' ? 'var(--shadow)' : 'none'
              }}>
                <MessageCard text={m.text} />
              </div>
            </div>
          ))}
          <div ref={scrollRef} />
        </div>
      </div>

      <div style={{ padding: '20px 0', background: 'white', borderTop: '1px solid var(--border)' }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          <form onSubmit={handleSend} style={{ display: 'flex', gap: '10px' }}>
            <input 
              type="text" 
              className="input-field" 
              value={input} 
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about state-wise trends, rankings, or fiscal norms..."
              disabled={loading}
            />
            <button className="btn btn-primary" disabled={loading} style={{ padding: '0 25px' }}>
              {loading ? '...' : 'Send'}
            </button>
          </form>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-sub)', textAlign: 'center', marginTop: '10px' }}>
            Powered by RBI FRBM Data Analytics
          </p>
        </div>
      </div>
    </div>
  );
};
