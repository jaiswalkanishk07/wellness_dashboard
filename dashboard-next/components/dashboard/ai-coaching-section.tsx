'use client';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, RefreshCw, AlertCircle } from 'lucide-react';
import { emilyData } from '@/lib/data';
import { CoachingCard } from './coaching-card';

type Insight = { message: string; based_on: string };

// Static fallback (original data)
const fallback: Insight[] = emilyData.coaching_messages.map(c => ({
  message: c.message,
  based_on: c.based_on,
}));

export function AiCoachingSection() {
  const [insights, setInsights] = useState<Insight[]>([]);
  const [status, setStatus] = useState<'loading' | 'done' | 'error' | 'no-key'>('loading');

  const generate = async () => {
    setStatus('loading');
    setInsights([]);
    try {
      const res = await fetch('/api/coaching', { method: 'POST' });
      if (res.status === 503) { setStatus('no-key'); setInsights(fallback); return; }
      if (!res.ok) throw new Error('API error');
      const { insights: data, error } = await res.json();
      if (error) throw new Error(error);
      setInsights(data);
      setStatus('done');
    } catch {
      setInsights(fallback);
      setStatus('error');
    }
  };

  useEffect(() => { generate(); }, []);

  return (
    <div>
      {/* Section header */}
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
            Coaching Insights
          </p>
          {status === 'done' && (
            <span className="flex items-center gap-1 rounded-full bg-teal-50 px-2 py-0.5 text-[10px] font-semibold text-teal-600">
              <Sparkles className="h-2.5 w-2.5" /> AI-generated
            </span>
          )}
          {status === 'no-key' && (
            <span className="flex items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-semibold text-amber-600">
              <AlertCircle className="h-2.5 w-2.5" /> No API key — showing static tips
            </span>
          )}
          {status === 'error' && (
            <span className="flex items-center gap-1 rounded-full bg-rose-50 px-2 py-0.5 text-[10px] font-semibold text-rose-500">
              <AlertCircle className="h-2.5 w-2.5" /> Gemini error — showing static tips
            </span>
          )}
        </div>
        {status !== 'loading' && (
          <button
            onClick={generate}
            className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-500 transition-colors hover:bg-slate-50 hover:text-teal-600 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-400 dark:hover:bg-slate-600 dark:hover:text-teal-400"
          >
            <RefreshCw className="h-3 w-3" /> Regenerate
          </button>
        )}
      </div>

      {/* Loading skeleton */}
      {status === 'loading' && (
        <div className="space-y-3">
          {[0, 1, 2].map(i => (
            <div key={i} className="flex flex-col gap-2.5 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm dark:border-slate-700/60 dark:bg-slate-800/80">
              <div className="space-y-2">
                <div className="h-3 w-3/4 animate-pulse rounded-full bg-slate-100 dark:bg-slate-700" style={{ animationDelay: `${i * 100}ms` }} />
                <div className="h-3 w-1/2 animate-pulse rounded-full bg-slate-100 dark:bg-slate-700" style={{ animationDelay: `${i * 150}ms` }} />
              </div>
              <div className="h-2.5 w-1/3 animate-pulse rounded-full bg-slate-50 dark:bg-slate-700/50" />
            </div>
          ))}
          <p className="mt-2 text-center text-xs text-slate-400 dark:text-slate-500">
            <Sparkles className="mr-1 inline h-3 w-3 text-teal-400" />
            Coach is reading your week…
          </p>
        </div>
      )}

      {/* Insights */}
      <AnimatePresence>
        {insights.length > 0 && (
          <div className="space-y-3">
            {insights.map((insight, i) => (
              <motion.div
                key={`${insight.message.slice(0, 20)}-${i}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <CoachingCard message={insight.message} basedOn={insight.based_on} index={i} />
              </motion.div>
            ))}
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
