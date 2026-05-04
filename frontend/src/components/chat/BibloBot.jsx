import React, { useState, useEffect, useRef } from 'react';
import { FiMessageSquare, FiX, FiSend } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import api from '../../utils/api';

const TypingIndicator = () => (
  <div className="flex items-end gap-2 mb-3">
    <div className="w-6 h-6 rounded-full bg-[#660810]/40 border border-[#660810]/30 flex items-center justify-center flex-shrink-0 text-[10px] font-bold text-white">B</div>
    <div className="bg-white/10 border border-white/10 rounded-2xl rounded-bl-sm px-4 py-3 flex gap-1 items-center">
      <span className="w-1.5 h-1.5 rounded-full bg-brand-stone/50 animate-bounce [animation-delay:0ms]" />
      <span className="w-1.5 h-1.5 rounded-full bg-brand-stone/50 animate-bounce [animation-delay:150ms]" />
      <span className="w-1.5 h-1.5 rounded-full bg-brand-stone/50 animate-bounce [animation-delay:300ms]" />
    </div>
  </div>
);

const BibloBot = () => {
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, role: 'bot', text: 'Hi! I\'m BibloBot 📚 Ask me anything about books in the library.' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 100);
  }, [open]);

  // Only show for logged-in USERs
  if (!user || user.role !== 'USER') return null;

  const sendMessage = async () => {
    const text = input.trim();
    if (!text || loading) return;

    const userMsg = { id: Date.now(), role: 'user', text };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const res = await api.post('/ai/chat', { message: text });
      const reply = res.data?.reply || res.data?.message || String(res.data);
      setMessages(prev => [...prev, { id: Date.now() + 1, role: 'bot', text: reply }]);
    } catch (err) {
      const status = err.response?.status;
      const serverMsg = err.response?.data?.message || err.response?.data?.error || err.response?.data;
      let errorText;
      if (status === 503) {
        errorText = 'Désolé, je suis un peu surchargé en ce moment. Attends une petite minute ! 📚☕';
      } else if (typeof serverMsg === 'string' && serverMsg) {
        errorText = serverMsg;
      } else {
        errorText = "Sorry, I couldn't reach the AI service. Please try again.";
      }
      setMessages(prev => [...prev, { id: Date.now() + 1, role: 'bot', text: errorText }]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); }
  };

  return (
    <>
      {/* Chat window */}
      {open && (
        <div className="fixed bottom-24 right-6 z-50 w-[360px] max-w-[calc(100vw-24px)] flex flex-col rounded-3xl overflow-hidden shadow-[0_24px_64px_rgba(0,0,0,0.7)] border border-white/10 bg-[#0d0000]/80 backdrop-blur-2xl">

          {/* Header */}
          <div className="flex items-center justify-between px-5 py-4 bg-[#660810]/90 backdrop-blur">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center text-xs font-bold text-white">B</div>
              <div>
                <p className="text-sm font-semibold text-white leading-none">BibloBot</p>
                <p className="text-[10px] text-white/60 mt-0.5">Powered by Gemini</p>
              </div>
            </div>
            <button onClick={() => setOpen(false)} className="p-1.5 hover:bg-white/10 rounded-lg transition-colors">
              <FiX size={16} className="text-white/70" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-1 min-h-[320px] max-h-[420px]">
            {messages.map(msg => (
              <div key={msg.id} className={`flex items-end gap-2 mb-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                {msg.role === 'bot' && (
                  <div className="w-6 h-6 rounded-full bg-[#660810]/40 border border-[#660810]/30 flex items-center justify-center flex-shrink-0 text-[10px] font-bold text-white">B</div>
                )}
                <div className={`max-w-[78%] px-4 py-2.5 text-sm leading-relaxed whitespace-pre-wrap break-words ${
                  msg.role === 'user'
                    ? 'bg-[#660810] text-white rounded-2xl rounded-br-sm'
                    : 'bg-white/10 border border-white/10 text-brand-stone rounded-2xl rounded-bl-sm'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {loading && <TypingIndicator />}
            <div ref={bottomRef} />
          </div>

          {/* Input */}
          <div className="px-4 py-3 border-t border-white/10 flex gap-2 items-end">
            <textarea
              ref={inputRef}
              rows={1}
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask about a book..."
              className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-brand-stone/30 focus:outline-none focus:border-[#660810] focus:ring-1 focus:ring-[#660810] resize-none max-h-28 leading-relaxed"
              style={{ height: 'auto' }}
              onInput={e => { e.target.style.height = 'auto'; e.target.style.height = `${e.target.scrollHeight}px`; }}
            />
            <button
              onClick={sendMessage}
              disabled={!input.trim() || loading}
              className="p-2.5 bg-[#660810] hover:bg-[#7a0a13] disabled:opacity-40 disabled:cursor-not-allowed text-white rounded-xl transition-all active:scale-95 flex-shrink-0"
            >
              <FiSend size={16} />
            </button>
          </div>
        </div>
      )}

      {/* Toggle button */}
      <button
        onClick={() => setOpen(prev => !prev)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-[#660810] hover:bg-[#7a0a13] text-white shadow-[0_0_30px_rgba(102,8,16,0.6)] hover:shadow-[0_0_40px_rgba(102,8,16,0.8)] transition-all active:scale-95 flex items-center justify-center"
      >
        {open ? <FiX size={22} /> : <FiMessageSquare size={22} />}
      </button>
    </>
  );
};

export default BibloBot;
