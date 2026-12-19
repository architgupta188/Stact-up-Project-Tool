import { useState, useEffect, useRef } from 'react';
import { useParams, useLocation, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Send, ArrowLeft, Loader2, MessageSquare, Bot, User, Sparkles } from 'lucide-react';
import { fetchWithAuth, readSSEStream } from '../lib/sse';

export default function Chat() {
  const { reportId } = useParams();
  const location = useLocation();
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState(() => location.state?.prefill || '');
  const [isStreaming, setIsStreaming] = useState(false);
  const [turnCount, setTurnCount] = useState(0);
  const scrollRef = useRef(null);
  const inputRef = useRef(null);
  const MAX_TURNS = 10;

  useEffect(() => {
    if (location.state?.prefill) {
      setInput(location.state.prefill);
      inputRef.current?.focus();
    }
  }, [location.state]);

  // Load existing chat history
  useEffect(() => {
    const loadHistory = async () => {
      try {
        const res = await fetchWithAuth(`/api/report/${reportId}/chat`);
        if (res.ok) {
          const data = await res.json();
          setMessages(data.messages || []);
          setTurnCount(data.turnCount || 0);
        }
      } catch (err) {
        console.error('Failed to load chat history:', err);
      }
    };
    loadHistory();
  }, [reportId]);

  // Auto-scroll to bottom
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isStreaming || turnCount >= MAX_TURNS) return;

    const userMessage = {
      role: 'user',
      content: input.trim(),
      timestamp: new Date().toISOString(),
    };

    setMessages(prev => [...prev, userMessage, { role: 'assistant', content: '' }]);
    setInput('');
    setIsStreaming(true);

    try {
      const response = await fetchWithAuth(`/api/report/${reportId}/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMessage.content }),
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData.message || errData.error || 'Failed to send message.');
      }

      let fullText = '';

      await readSSEStream(response, (data) => {
        if (data.event === 'error') {
          throw new Error(data.message || 'Failed to generate response.');
        }
        if (data.content) {
          fullText += data.content;
          setMessages(prev => {
            const updated = [...prev];
            updated[updated.length - 1] = { role: 'assistant', content: fullText };
            return updated;
          });
        }
        if (data.turnCount !== undefined) {
          setTurnCount(data.turnCount);
        }
      });
    } catch (err) {
      console.error('Chat error:', err);
      setMessages(prev => {
        const updated = [...prev];
        updated[updated.length - 1] = {
          role: 'assistant',
          content: err.message || 'Sorry, I encountered an error. Please try again.',
        };
        return updated;
      });
    } finally {
      setIsStreaming(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col pt-16">
      {/* Sticky Sub-Header */}
      <div className="sticky top-16 z-20 border-b border-slate-200 bg-white/95 backdrop-blur-md px-4 py-3">
        <div className="max-w-3xl mx-auto flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <Link
              to={`/report/${reportId}`}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Back to Report</span>
            </Link>
            <div className="h-4 w-px bg-slate-200" />
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-lg bg-emerald-50 border border-emerald-200 flex items-center justify-center shrink-0">
                <MessageSquare className="w-4 h-4 text-emerald-600" />
              </div>
              <div className="min-w-0">
                <h1 className="font-syne font-bold text-sm text-slate-900 truncate">AI Analyst Chat</h1>
                <p className="text-xs text-slate-500 truncate">Deep-dive Q&amp;A grounded in your report</p>
              </div>
            </div>
          </div>

          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-slate-100 border border-slate-200 text-slate-700 tabular-nums shrink-0">
            {turnCount}/{MAX_TURNS} turns
          </span>
        </div>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-6">
        <div className="max-w-3xl mx-auto space-y-5">
          {messages.length === 0 && (
            <div className="bg-white border border-slate-200 rounded-2xl p-8 sm:p-10 text-center shadow-sm my-6">
              <div className="w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center mx-auto mb-4">
                <Bot className="w-7 h-7 text-emerald-600" />
              </div>
              <h2 className="font-syne font-bold text-xl text-slate-900 mb-2">
                Ask questions about your report
              </h2>
              <p className="text-sm text-slate-500 max-w-md mx-auto mb-6 leading-relaxed">
                I have full context of your validation report. Ask about specific scores, competitors, unit economics, or actionable next steps.
              </p>
              <div className="flex flex-wrap gap-2 justify-center">
                {[
                  'Why did I score low on market timing?',
                  'How can I improve my MVP?',
                  'Which competitor is the biggest threat?',
                  'What funding should I target first?',
                ].map(q => (
                  <button
                    key={q}
                    onClick={() => {
                      setInput(q);
                      inputRef.current?.focus();
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium bg-slate-50 border border-slate-200 text-slate-700 hover:bg-emerald-50 hover:border-emerald-200 hover:text-emerald-700 transition-all"
                  >
                    <Sparkles className="w-3 h-3 text-emerald-600" />
                    {q}
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : ''}`}
            >
              {msg.role === 'assistant' && (
                <div className="w-8 h-8 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center shrink-0 mt-0.5">
                  <Bot className="w-4 h-4 text-emerald-600" />
                </div>
              )}
              <div
                className={`max-w-[82%] rounded-2xl px-4 py-3 ${
                  msg.role === 'user'
                    ? 'bg-emerald-600 text-white rounded-br-md shadow-xs'
                    : 'bg-white border border-slate-200 text-slate-800 rounded-bl-md shadow-xs'
                }`}
              >
                {msg.role === 'assistant' ? (
                  msg.content ? (
                    <div className="text-sm leading-relaxed text-slate-700 space-y-2 [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5 [&_strong]:text-slate-900 [&_strong]:font-semibold [&_h1]:font-syne [&_h1]:font-bold [&_h1]:text-slate-900 [&_h2]:font-syne [&_h2]:font-bold [&_h2]:text-slate-900 [&_h3]:font-semibold [&_h3]:text-slate-900 [&_code]:bg-slate-100 [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:rounded [&_code]:text-xs [&_code]:font-mono">
                      <ReactMarkdown remarkPlugins={[remarkGfm]}>{msg.content}</ReactMarkdown>
                    </div>
                  ) : isStreaming ? (
                    <div className="flex items-center gap-2 text-slate-500">
                      <Loader2 className="w-3.5 h-3.5 animate-spin text-emerald-600" />
                      <span className="text-xs font-medium">Analysing report context...</span>
                    </div>
                  ) : null
                ) : (
                  <p className="text-sm whitespace-pre-wrap leading-relaxed">{msg.content}</p>
                )}
              </div>
              {msg.role === 'user' && (
                <div className="w-8 h-8 rounded-xl bg-slate-200 border border-slate-300/60 flex items-center justify-center shrink-0 mt-0.5">
                  <User className="w-4 h-4 text-slate-600" />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Bottom Input Bar */}
      <div className="border-t border-slate-200 bg-white px-4 py-3.5">
        <div className="max-w-3xl mx-auto">
          {turnCount >= MAX_TURNS ? (
            <p className="text-center text-sm text-slate-500 py-2">
              Maximum {MAX_TURNS} turns reached for this report.
            </p>
          ) : (
            <div className="flex items-center gap-2.5">
              <input
                ref={inputRef}
                className="flex-1 h-11 px-4 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                placeholder="Ask a follow-up question about your report..."
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && !e.shiftKey && handleSend()}
                disabled={isStreaming}
              />
              <button
                onClick={handleSend}
                disabled={!input.trim() || isStreaming}
                aria-label="Send message"
                className="w-11 h-11 rounded-xl bg-emerald-600 text-white flex items-center justify-center hover:bg-emerald-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shrink-0 shadow-xs"
              >
                {isStreaming ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
