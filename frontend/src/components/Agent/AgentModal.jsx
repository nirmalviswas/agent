import React, { useState, useRef, useEffect } from 'react';
import { agentAPI } from '../../services/api';

/* ─── Aria's persona facts (front-end too, for persona questions) ─── */
const ARIA_PERSONA = {
  name: 'Aria',
  fullName: 'Aria Sharma',
  role: 'Senior Financial Intelligence Analyst',
  org: 'RBI Analytics Platform',
  age: 28,
  location: 'Mumbai, Maharashtra, India',
  education: 'B.Tech (Computer Science) – IIT Bombay | M.Sc. Financial Analytics – ISB Hyderabad',
  experience: '5 years in financial data analysis, 3 years specialising in RBI & central bank datasets',
  personality: 'calm, precise, warm, occasionally witty',
  hobbies: 'reading Indian macroeconomic journals, yoga, brewing filter coffee',
  languages: 'English, Hindi, Marathi',
  bio: `I'm Aria Sharma — a financial intelligence analyst based in Mumbai. I was built to help analysts, researchers, and policymakers make sense of complex RBI loan datasets. I love numbers, but I believe data only matters when it tells a story people can act on. Outside of crunching loan disbursement figures, I enjoy a strong cup of filter coffee and a good economics book.`,
};

/* ─── Quick-prompt chips ─── */
const CHIPS = [
  'Who are you?',
  'Total loan amount',
  'Top 5 states',
  'Trend by year',
  'Loan types breakdown',
  'Average loan size',
];

/* ─── Typing indicator ─── */
const TypingDots = () => (
  <div style={{ display: 'flex', gap: 5, padding: '6px 4px', alignItems: 'center' }}>
    {[0, 1, 2].map((i) => (
      <span
        key={i}
        style={{
          width: 8, height: 8, borderRadius: '50%',
          background: 'rgba(108,99,255,0.7)',
          display: 'inline-block',
          animation: `typingBounce 1.2s ${i * 0.2}s ease-in-out infinite`,
        }}
      />
    ))}
  </div>
);

/* ─── Message bubble ─── */
const Bubble = ({ msg }) => {
  const isUser = msg.role === 'user';
  return (
    <div style={{
      display: 'flex',
      flexDirection: isUser ? 'row-reverse' : 'row',
      gap: 10,
      marginBottom: 18,
      alignItems: 'flex-end',
      animation: 'bubbleIn 0.3s ease',
    }}>
      {/* Avatar */}
      {!isUser && (
        <div style={{
          width: 34, height: 34, borderRadius: '50%', flexShrink: 0,
          background: 'linear-gradient(135deg,#6c63ff,#a855f7)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '0.9rem', fontWeight: 700, color: '#fff', boxShadow: '0 4px 12px rgba(108,99,255,0.4)',
          border: '2px solid rgba(108,99,255,0.3)',
        }}>A</div>
      )}
      <div style={{ maxWidth: '75%' }}>
        {!isUser && (
          <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.4)', marginBottom: 4, marginLeft: 2 }}>
            Aria · {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </div>
        )}
        <div style={{
          background: isUser
            ? 'linear-gradient(135deg,#6c63ff,#a855f7)'
            : 'rgba(255,255,255,0.07)',
          border: isUser ? 'none' : '1px solid rgba(108,99,255,0.18)',
          borderRadius: isUser ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
          padding: '12px 16px',
          color: '#fff',
          fontSize: '0.9rem',
          lineHeight: 1.65,
          whiteSpace: 'pre-wrap',
          boxShadow: isUser
            ? '0 4px 16px rgba(108,99,255,0.35)'
            : '0 2px 8px rgba(0,0,0,0.3)',
          backdropFilter: 'blur(8px)',
        }}>
          {msg.content}
        </div>
        {isUser && (
          <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.35)', marginTop: 4, textAlign: 'right', marginRight: 2 }}>
            {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </div>
        )}
      </div>
    </div>
  );
};

/* ─── Main Modal ─── */
export const AgentModal = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isTyping, setIsTyping] = useState(false);
  const [showIntro, setShowIntro] = useState(true);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  /* ── Build Aria intro message on first open ── */
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      const greeting = {
        role: 'assistant',
        content: `Hi there! 👋 I'm **Aria Sharma**, your Senior Financial Intelligence Analyst here at RBI Analytics.\n\nI specialize in India's RBI loan dataset — state-wise disbursements, year-over-year trends, facility types (WMA, SDF, Overdraft), and much more.\n\nFeel free to ask me anything about the data, or even ask who I am! ✨`,
        timestamp: new Date(),
      };
      setMessages([greeting]);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  const handleSend = async (text) => {
    const question = (text || input).trim();
    if (!question) return;

    setShowIntro(false);
    const userMsg = { role: 'user', content: question, timestamp: new Date() };
    setMessages((p) => [...p, userMsg]);
    setInput('');
    setLoading(true);
    setIsTyping(true);
    setError(null);

    try {
      const response = await agentAPI.askQuestion(question);
      setIsTyping(false);
      setMessages((p) => [...p, {
        role: 'assistant',
        content: response.data.answer,
        timestamp: new Date(),
      }]);
    } catch (err) {
      setIsTyping(false);
      setError(err.response?.data?.detail || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleChip = (chip) => handleSend(chip);

  const handleSubmit = (e) => { e.preventDefault(); handleSend(); };

  if (!isOpen) return null;

  return (
    <>
      {/* ── Backdrop ── */}
      <div
        onClick={onClose}
        style={{
          position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)',
          backdropFilter: 'blur(6px)', zIndex: 1000, animation: 'fadeIn 0.2s ease',
        }}
      />

      {/* ── Modal ── */}
      <div style={{
        position: 'fixed', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
        zIndex: 1001, padding: 16, pointerEvents: 'none',
      }}>
        <div style={{
          background: 'radial-gradient(ellipse at top, hsl(248,45%,10%) 0%, hsl(225,35%,7%) 100%)',
          border: '1px solid rgba(108,99,255,0.25)',
          borderRadius: 24,
          width: '100%', maxWidth: 680, height: '82vh', maxHeight: 720,
          display: 'flex', flexDirection: 'column',
          boxShadow: '0 40px 100px rgba(0,0,0,0.7), 0 0 0 1px rgba(108,99,255,0.12)',
          pointerEvents: 'all',
          animation: 'modalIn 0.35s cubic-bezier(0.34,1.56,0.64,1)',
          overflow: 'hidden',
          fontFamily: "'Inter','Segoe UI',sans-serif",
        }}>

          {/* ── Header ── */}
          <div style={{
            background: 'linear-gradient(135deg, rgba(108,99,255,0.3), rgba(168,85,247,0.2))',
            borderBottom: '1px solid rgba(108,99,255,0.2)',
            padding: '16px 20px',
            display: 'flex', alignItems: 'center', gap: 14,
          }}>
            {/* Avatar */}
            <div style={{ position: 'relative', flexShrink: 0 }}>
              <div style={{
                width: 48, height: 48, borderRadius: '50%',
                background: 'linear-gradient(135deg,#6c63ff,#ec4899)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '1.3rem', fontWeight: 800, color: '#fff',
                boxShadow: '0 6px 20px rgba(108,99,255,0.5)',
                border: '2px solid rgba(255,255,255,0.15)',
              }}>A</div>
              {/* Online dot */}
              <span style={{
                position: 'absolute', bottom: 2, right: 2,
                width: 10, height: 10, borderRadius: '50%',
                background: '#22c55e', border: '2px solid #0d0d1a',
                animation: 'pulse 2s infinite',
              }} />
            </div>

            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <h3 style={{ color: '#fff', fontWeight: 700, fontSize: '1rem', margin: 0 }}>
                  Aria Sharma
                </h3>
                <span style={{
                  background: 'rgba(108,99,255,0.3)', border: '1px solid rgba(108,99,255,0.4)',
                  color: '#a78bfa', fontSize: '0.65rem', padding: '2px 8px', borderRadius: 20, fontWeight: 600,
                }}>AI ANALYST</span>
              </div>
              <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.78rem', margin: '2px 0 0' }}>
                Senior Financial Intelligence Analyst · Mumbai 🟢 Online
              </p>
            </div>

            {/* Close */}
            <button
              id="agent-close-btn"
              onClick={onClose}
              style={{
                background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: 10, color: 'rgba(255,255,255,0.6)', width: 36, height: 36,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer', fontSize: '1.1rem', lineHeight: 1, transition: 'all 0.2s',
              }}
              onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(239,68,68,0.2)'}
              onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.06)'}
            >×</button>
          </div>

          {/* ── Messages area ── */}
          <div style={{
            flex: 1, overflowY: 'auto', padding: '20px 20px 8px',
            scrollbarWidth: 'thin', scrollbarColor: 'rgba(108,99,255,0.3) transparent',
          }}>
            {/* Quick chips (shown at top) */}
            {showIntro && messages.length <= 1 && (
              <div style={{ marginBottom: 18 }}>
                <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: '0.75rem', marginBottom: 10, textAlign: 'center' }}>
                  Try asking Aria:
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center' }}>
                  {CHIPS.map((c) => (
                    <button
                      key={c}
                      onClick={() => handleChip(c)}
                      style={{
                        background: 'rgba(108,99,255,0.12)', border: '1px solid rgba(108,99,255,0.3)',
                        color: '#c4b5fd', borderRadius: 20, padding: '6px 14px', fontSize: '0.8rem',
                        cursor: 'pointer', transition: 'all 0.2s', fontWeight: 500,
                      }}
                      onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(108,99,255,0.25)'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
                      onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(108,99,255,0.12)'; e.currentTarget.style.transform = 'none'; }}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {messages.map((msg, i) => <Bubble key={i} msg={msg} />)}

            {/* Typing indicator */}
            {isTyping && (
              <div style={{ display: 'flex', alignItems: 'flex-end', gap: 10, marginBottom: 16 }}>
                <div style={{
                  width: 34, height: 34, borderRadius: '50%', flexShrink: 0,
                  background: 'linear-gradient(135deg,#6c63ff,#a855f7)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '0.9rem', fontWeight: 700, color: '#fff',
                }}>A</div>
                <div style={{
                  background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(108,99,255,0.18)',
                  borderRadius: '18px 18px 18px 4px', padding: '8px 14px',
                }}>
                  <TypingDots />
                </div>
              </div>
            )}

            {error && (
              <div style={{
                background: 'rgba(239,68,68,0.12)', border: '1px solid rgba(239,68,68,0.35)',
                color: '#fca5a5', borderRadius: 12, padding: '10px 14px', fontSize: '0.85rem', marginBottom: 12,
              }}>
                ⚠️ {error}
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* ── Input bar ── */}
          <div style={{
            borderTop: '1px solid rgba(108,99,255,0.15)',
            padding: '14px 16px', background: 'rgba(0,0,0,0.2)',
          }}>
            <form onSubmit={handleSubmit} style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
              <input
                ref={inputRef}
                id="agent-input"
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask Aria anything about RBI loans…"
                disabled={loading}
                style={{
                  flex: 1, background: 'rgba(255,255,255,0.07)',
                  border: '1.5px solid rgba(108,99,255,0.2)', borderRadius: 14,
                  padding: '12px 16px', color: '#fff', fontSize: '0.9rem', outline: 'none',
                  transition: 'all 0.2s',
                }}
                onFocus={(e) => { e.target.style.borderColor = '#6c63ff'; e.target.style.boxShadow = '0 0 0 3px rgba(108,99,255,0.15)'; }}
                onBlur={(e) => { e.target.style.borderColor = 'rgba(108,99,255,0.2)'; e.target.style.boxShadow = 'none'; }}
              />
              <button
                id="agent-send-btn"
                type="submit"
                disabled={loading || !input.trim()}
                style={{
                  background: 'linear-gradient(135deg,#6c63ff,#a855f7)',
                  border: 'none', borderRadius: 14, padding: '12px 20px',
                  color: '#fff', fontWeight: 700, fontSize: '0.9rem', cursor: 'pointer',
                  boxShadow: '0 4px 16px rgba(108,99,255,0.4)',
                  transition: 'all 0.2s', display: 'flex', alignItems: 'center', gap: 6,
                  opacity: (loading || !input.trim()) ? 0.5 : 1,
                  flexShrink: 0,
                }}
                onMouseEnter={(e) => { if (!loading && input.trim()) e.currentTarget.style.transform = 'translateY(-1px)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = 'none'; }}
              >
                {loading ? (
                  <span style={{
                    width: 18, height: 18, borderRadius: '50%',
                    border: '2px solid rgba(255,255,255,0.3)', borderTopColor: '#fff',
                    animation: 'spin 0.7s linear infinite', display: 'inline-block',
                  }} />
                ) : (
                  <>Send ➤</>
                )}
              </button>
            </form>
            <p style={{ color: 'rgba(255,255,255,0.2)', fontSize: '0.7rem', textAlign: 'center', marginTop: 8 }}>
              Aria answers based on the live RBI loan dataset · Powered by RBI Analytics Platform
            </p>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes modalIn {
          from { opacity: 0; transform: scale(0.92) translateY(20px); }
          to   { opacity: 1; transform: scale(1) translateY(0); }
        }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes bubbleIn {
          from { opacity: 0; transform: translateY(10px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes typingBounce {
          0%, 80%, 100% { transform: scale(0.6); opacity: 0.4; }
          40%           { transform: scale(1); opacity: 1; }
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50%       { opacity: 0.4; }
        }
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </>
  );
};
