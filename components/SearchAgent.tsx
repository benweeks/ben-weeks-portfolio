"use client";

import { useState } from "react";
import { Send, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const SUGGESTIONS = [
  { text: "What is Ben's teaching philosophy?", color: 'rgba(66, 133, 244, 0.1)', darkColor: 'rgba(102, 157, 246, 0.3)', border: 'rgba(102, 157, 246, 0.4)', textColor: 'var(--text-primary)', hover: '#669df6', radius: '2rem' }, 
  { text: "Who has he mentored?", color: 'rgba(234, 67, 53, 0.1)', darkColor: 'rgba(242, 139, 130, 0.3)', border: 'rgba(242, 139, 130, 0.4)', textColor: 'var(--text-primary)', hover: '#f28b82', radius: '40% 60% 70% 30% / 50% 35% 65% 50%' }, 
  { text: "Show me his motion design for Canada Goose", color: 'rgba(251, 188, 5, 0.15)', darkColor: 'rgba(253, 226, 147, 0.4)', border: 'rgba(253, 226, 147, 0.5)', textColor: '#000', hover: '#fde293', radius: '32% 68% 65% 35% / 46% 41% 59% 54%' }, 
  { text: "Has he worked in FinTech?", color: 'rgba(52, 168, 83, 0.15)', darkColor: 'rgba(129, 201, 149, 0.4)', border: 'rgba(129, 201, 149, 0.5)', textColor: '#000', hover: '#81c995', radius: '20px 50px 30px 40px' }, 
];

export default function SearchAgent() {
  const [query, setQuery] = useState("");
  const [messages, setMessages] = useState<{role: string, content: string}[]>([]);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<'idle' | 'loading' | 'error' | 'success'>('success'); // Initialized to success (Green) if model is ready

  const executeSearch = async (searchQuery: string) => {
    if (!searchQuery.trim()) return;

    const userMessage = { role: "user", content: searchQuery };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setQuery("");
    setLoading(true);
    setStatus('loading');

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: newMessages }),
      });
      
      const data = await res.json();
      if (res.ok && data.text) {
        setMessages([...newMessages, { role: "assistant", content: data.text }]);
        setStatus('success');
      } else {
        const errorMsg = data.error || "Connection error.";
        setMessages([...newMessages, { role: "assistant", content: errorMsg }]);
        setStatus('error');
      }
    } catch (error) {
      console.error(error);
      setMessages([...newMessages, { role: "assistant", content: "Failed to connect to the AI service." }]);
      setStatus('error');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    executeSearch(query);
  };

  return (
    <div style={{ 
      width: '100%',
      maxWidth: '1000px',
      margin: '2rem 0',
      border: '1px solid var(--border-color)', 
      borderRadius: '24px',
      overflow: 'hidden',
      backgroundColor: 'rgba(255,255,255,0.02)',
      backdropFilter: 'blur(10px)'
    }}>
      <div style={{ 
        padding: '1rem 2rem', 
        borderBottom: '1px solid var(--border-color)', 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        background: 'rgba(255,255,255,0.01)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <Sparkles style={{ width: '1.25rem', height: '1.25rem', color: 'var(--accent)' }} />
          <span style={{ fontSize: '0.9rem', fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase', opacity: 0.8 }}>Professional Assistant</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.75rem', opacity: 0.8 }}>
          <div style={{ 
            width: '8px', 
            height: '8px', 
            borderRadius: '50%', 
            backgroundColor: status === 'loading' ? 'var(--accent)' : status === 'error' ? '#ff4d4d' : status === 'success' ? '#4ade80' : '#888',
            boxShadow: status === 'loading' ? '0 0 10px var(--accent)' : status === 'error' ? '0 0 10px #ff4d4d' : 'none',
            transition: 'all 0.3s ease'
          }}></div>
          <span style={{ fontWeight: 600 }}>
            {status === 'loading' ? 'Processing...' : status === 'error' ? 'Error' : status === 'success' ? 'Active' : 'Neutral'}
          </span>
        </div>
      </div>
      <div style={{ padding: '2rem', minHeight: '300px', maxHeight: '500px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {messages.length === 0 ? (
          <div style={{ margin: 'auto', textAlign: 'center', width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <Sparkles style={{ width: '2.5rem', height: '2.5rem', margin: '0 auto 1.5rem', color: 'var(--accent)', opacity: 0.8 }} />
            <p style={{ fontSize: '1.2rem', fontWeight: 500, opacity: 0.8 }}>Ask your AI agent anything.</p>
          </div>
        ) : (
          <AnimatePresence>
            {messages.map((msg, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                style={{
                  alignSelf: msg.role === "user" ? "flex-end" : "flex-start",
                  backgroundColor: msg.role === "user" ? "var(--text-primary)" : "transparent",
                  color: msg.role === "user" ? "var(--bg-color)" : "var(--text-primary)",
                  padding: msg.role === "user" ? "1rem 1.5rem" : "0",
                  borderRadius: "24px",
                  maxWidth: "85%",
                  lineHeight: "1.6",
                  fontSize: "1.1rem"
                }}
              >
                {msg.role === "assistant" && <strong style={{display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem', color: 'var(--accent)', fontWeight: 600}}><Sparkles style={{width: '1rem', height: '1rem'}}/> AI Agent</strong>}
                <p style={{ whiteSpace: 'pre-wrap', fontWeight: 450 }}>
                  {msg.content.split(/(\*\*.*?\*\*)/).map((part, index) => {
                    if (part.startsWith('**') && part.endsWith('**')) {
                      return <span key={index} style={{ fontWeight: 700 }}>{part.slice(2, -2)}</span>;
                    }
                    return part;
                  })}
                </p>
              </motion.div>
            ))}
          </AnimatePresence>
        )}
        {loading && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 0.5 }} style={{ fontStyle: 'italic', paddingLeft: '1rem' }}>
            ✦ Generating response...
          </motion.div>
        )}
      </div>

      <div style={{ 
        padding: '0.75rem 1.5rem', 
        display: 'flex', 
        flexWrap: 'wrap', 
        gap: '0.5rem', 
        backgroundColor: 'var(--bg-color)', 
        borderTop: '1px solid var(--border-color)',
        borderBottom: '1px solid var(--border-color)'
      }}>
        {SUGGESTIONS.map((suggestion, idx) => (
          <button
            key={idx}
            onClick={() => executeSearch(suggestion.text)}
            disabled={loading}
            className="suggestion-chip"
            style={{
              padding: '0.6rem 1.2rem',
              borderRadius: '2rem',
              border: '1px solid transparent', 
              background: 'var(--suggestion-bg, ' + suggestion.color + ')',
              color: 'var(--suggestion-text, var(--text-primary))',
              fontSize: '0.9rem',
              fontWeight: 500,
              cursor: loading ? 'not-allowed' : 'pointer',
              transition: 'all 0.3s ease',
              opacity: loading ? 0.5 : 1,
              position: 'relative',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              whiteSpace: 'nowrap',
              overflow: 'hidden'
            }}
            onMouseEnter={(e) => {
              if (loading) return;
              e.currentTarget.style.backgroundColor = suggestion.hover;
              e.currentTarget.style.color = 'white';
              e.currentTarget.style.fontWeight = '700';
              e.currentTarget.style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={(e) => {
              if (loading) return;
              e.currentTarget.style.backgroundColor = 'var(--suggestion-bg, ' + suggestion.color + ')';
              e.currentTarget.style.color = 'var(--suggestion-text, var(--text-primary))';
              e.currentTarget.style.fontWeight = '500';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
          >
            {/* This hidden element reserves space for the bold text width */}
            <span style={{ 
              display: 'block', 
              fontWeight: 700, 
              height: 0, 
              visibility: 'hidden', 
              overflow: 'hidden', 
              pointerEvents: 'none' 
            }} aria-hidden="true">
              {suggestion.text}
            </span>
            {suggestion.text}
            <style jsx>{`
              .suggestion-chip {
                --suggestion-bg: ${suggestion.color};
                --suggestion-text: ${suggestion.textColor || 'var(--text-primary)'};
                --suggestion-border: transparent;
              }
              @media (prefers-color-scheme: dark) {
                .suggestion-chip {
                  --suggestion-bg: ${suggestion.darkColor};
                  --suggestion-border: ${suggestion.border};
                  --suggestion-text: ${suggestion.textColor || 'var(--text-primary)'};
                }
              }
            `}</style>
            <div style={{ position: 'absolute', inset: 0, border: '1px solid var(--suggestion-border)', borderRadius: '2rem', pointerEvents: 'none' }} />
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} style={{ 
        display: 'flex', 
        padding: '1.5rem', 
        alignItems: 'center',
        gap: '1rem',
        backgroundColor: 'var(--bg-color)'
      }}>
        <input 
          type="text" 
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Type your question..."
          style={{
            flex: 1,
            background: 'transparent',
            border: 'none',
            outline: 'none',
            color: 'var(--text-primary)',
            fontSize: '1.2rem',
            padding: '0.5rem',
            fontFamily: 'inherit'
          }}
        />
        <button type="submit" disabled={!query.trim() || loading} style={{
          background: 'var(--text-primary)',
          color: 'var(--bg-color)',
          border: 'none',
          borderRadius: '50%',
          width: '56px',
          height: '56px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: query.trim() && !loading ? 'pointer' : 'not-allowed',
          opacity: query.trim() && !loading ? 1 : 0.4,
          transition: 'all 0.2s ease',
          transform: query.trim() && !loading ? 'scale(1)' : 'scale(0.95)'
        }}>
          <Send style={{ width: '1.5rem', height: '1.5rem' }} />
        </button>
      </form>
    </div>
  );
}
