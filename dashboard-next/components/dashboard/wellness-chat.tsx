'use client';
import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Sparkles, Bot } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Message {
  role: 'user' | 'model';
  text: string;
  streaming?: boolean;
}

const SUGGESTIONS = [
  'How was my sleep this week?',
  'Which day was I most active?',
  'Why was Tuesday stressful?',
  'Am I hitting my step goal?',
  'What should I improve next week?',
];

export function WellnessChat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [noKey, setNoKey] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const send = async (text: string) => {
    if (!text.trim() || loading) return;
    setInput('');

    const userMsg: Message = { role: 'user', text };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setLoading(true);

    // Placeholder for streaming model response
    const placeholderIdx = newMessages.length;
    setMessages(prev => [...prev, { role: 'model', text: '', streaming: true }]);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: newMessages }),
      });

      if (res.status === 503) { setNoKey(true); setLoading(false); return; }
      if (!res.ok) throw new Error('API error');

      const reader = res.body!.getReader();
      const decoder = new TextDecoder();
      let accumulated = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        accumulated += decoder.decode(value, { stream: true });
        setMessages(prev => {
          const updated = [...prev];
          updated[placeholderIdx] = { role: 'model', text: accumulated, streaming: true };
          return updated;
        });
      }

      setMessages(prev => {
        const updated = [...prev];
        updated[placeholderIdx] = { role: 'model', text: accumulated, streaming: false };
        return updated;
      });
    } catch {
      setMessages(prev => {
        const updated = [...prev];
        updated[placeholderIdx] = { role: 'model', text: "Sorry, I couldn't connect. Please check your API key.", streaming: false };
        return updated;
      });
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  };

  return (
    <div className="flex flex-col rounded-2xl border border-slate-100 bg-white shadow-sm overflow-hidden dark:border-slate-700/60 dark:bg-slate-800/80">
      {/* Header */}
      <div className="flex items-center gap-3 border-b border-slate-100 px-5 py-4 dark:border-slate-700/60">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-teal-400/20 to-indigo-400/20 dark:from-teal-400/10 dark:to-indigo-400/10">
          <Sparkles className="h-4 w-4 text-teal-600" />
        </div>
        <div>
          <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">Wellness Coach</p>
          <p className="text-xs text-slate-400 dark:text-slate-500">Ask anything about your week · powered by Groq</p>
        </div>
        {noKey && (
          <span className="ml-auto rounded-full bg-amber-50 px-2.5 py-1 text-[10px] font-semibold text-amber-600 dark:bg-amber-900/40 dark:text-amber-400">
            Add GROQ_API_KEY to .env.local
          </span>
        )}
      </div>

      {/* Message history */}
      <div className="flex max-h-80 min-h-[200px] flex-col gap-3 overflow-y-auto p-5 scrollbar-thin">
        {messages.length === 0 && (
          <div className="flex flex-1 flex-col items-center justify-center gap-2 py-8 text-center">
            <Bot className="h-8 w-8 text-slate-200 dark:text-slate-600" />
            <p className="text-sm text-slate-400 dark:text-slate-500">Ask me anything about Emily's health week</p>
          </div>
        )}
        <AnimatePresence initial={false}>
          {messages.map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className={cn('flex', msg.role === 'user' ? 'justify-end' : 'justify-start')}
            >
              <div
                className={cn(
                  'max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed',
                  msg.role === 'user'
                    ? 'rounded-br-sm bg-gradient-to-br from-teal-500 to-teal-600 text-white'
                    : 'rounded-bl-sm border border-slate-100 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300',
                )}
              >
                {msg.text || (msg.streaming && (
                  <span className="flex items-center gap-1.5 text-slate-400">
                    <span className="flex gap-1">
                      {[0, 1, 2].map(j => (
                        <span
                          key={j}
                          className="inline-block h-1.5 w-1.5 rounded-full bg-teal-400"
                          style={{ animation: `dotPulse 1.2s ease-in-out ${j * 0.15}s infinite` }}
                        />
                      ))}
                    </span>
                    thinking…
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        <div ref={bottomRef} />
      </div>

      {/* Suggestions */}
      {messages.length === 0 && (
        <div className="flex flex-wrap gap-2 border-t border-slate-50 px-5 py-3 dark:border-slate-700/60">
          {SUGGESTIONS.map(s => (
            <button
              key={s}
              onClick={() => send(s)}
              className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-500 transition-all hover:border-teal-300 hover:bg-teal-50 hover:text-teal-600 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-400 dark:hover:border-teal-500 dark:hover:bg-teal-900/30 dark:hover:text-teal-400"
            >
              {s}
            </button>
          ))}
        </div>
      )}

      {/* Input row */}
      <div className="flex items-center gap-3 border-t border-slate-100 px-4 py-3 dark:border-slate-700/60">
        <input
          ref={inputRef}
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && send(input)}
          placeholder="Ask your coach…"
          disabled={loading || noKey}
          className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-800 placeholder-slate-400 outline-none transition-all focus:border-teal-400 focus:bg-white focus:ring-2 focus:ring-teal-400/20 disabled:opacity-50 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200 dark:placeholder-slate-500 dark:focus:bg-slate-800"
        />
        <button
          onClick={() => send(input)}
          disabled={!input.trim() || loading || noKey}
          className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-500 text-white shadow-sm transition-all hover:bg-teal-600 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Send className="h-4 w-4" />
        </button>
      </div>

      <style jsx global>{`
        @keyframes dotPulse {
          0%, 60%, 100% { opacity: 0.25; transform: scale(0.85); }
          30% { opacity: 0.9; transform: scale(1.1); }
        }
        .scrollbar-thin { scrollbar-width: thin; scrollbar-color: #e2e8f0 transparent; }
        .scrollbar-thin::-webkit-scrollbar { width: 4px; }
        .scrollbar-thin::-webkit-scrollbar-thumb { background: #e2e8f0; border-radius: 4px; }
      `}</style>
    </div>
  );
}
