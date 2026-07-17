'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { DailyEntry } from '@/lib/data';
import { computeDayScore, scoreColor, scoreBg, scoreLabel } from '@/lib/wellness-score';
import { Footprints, BedDouble, Brain, Activity, Heart, X } from 'lucide-react';

function MetricRow({ icon, label, score }: { icon: React.ReactNode; label: string; score: number }) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex w-28 items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
        {icon}{label}
      </div>
      <div className="flex-1 h-1.5 rounded-full bg-slate-100 dark:bg-slate-700 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${score}%` }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="h-full rounded-full bg-gradient-to-r from-teal-400 to-teal-600"
        />
      </div>
      <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 w-8 text-right">{Math.round(score)}</span>
    </div>
  );
}

export function DayFlowTimeline({ data }: { data: DailyEntry[] }) {
  const [selected, setSelected] = useState<number | null>(null);
  const scores = data.map(computeDayScore);
  const maxTotal = Math.max(...scores.map(s => s.total));

  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm dark:border-slate-700/60 dark:bg-slate-800/80">
      <div className="mb-5 flex items-start justify-between">
        <div>
          <h3 className="font-semibold text-slate-800 dark:text-slate-200">Wellness DNA</h3>
          <p className="mt-0.5 text-xs text-slate-400 dark:text-slate-500">Daily composite score across all metrics · click a day to explore</p>
        </div>
        <span className="rounded-lg bg-teal-50 px-2.5 py-1 text-xs font-semibold text-teal-600 dark:bg-teal-900/40 dark:text-teal-400">
          Best: {scores.find(s => s.total === maxTotal)?.day} · {maxTotal}
        </span>
      </div>

      {/* Day Bubbles */}
      <div className="flex items-end justify-between gap-2">
        {scores.map((s, i) => {
          const size = 40 + (s.total / 100) * 28; // 40–68px
          const color = scoreColor(s.total);
          const isSelected = selected === i;
          return (
            <button
              key={s.day}
              onClick={() => setSelected(isSelected ? null : i)}
              className="flex flex-1 flex-col items-center gap-2 focus:outline-none"
            >
              <motion.div
                animate={{ scale: isSelected ? 1.15 : 1 }}
                whileHover={{ scale: 1.1 }}
                transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                style={{
                  width: size, height: size,
                  background: `radial-gradient(circle at 35% 35%, ${color}cc, ${color})`,
                  boxShadow: isSelected ? `0 0 0 3px white, 0 0 0 5px ${color}` : 'none',
                }}
                className="flex items-center justify-center rounded-full text-white text-xs font-bold cursor-pointer"
              >
                {s.total}
              </motion.div>
              <span className={`text-xs font-semibold ${isSelected ? 'text-slate-800 dark:text-slate-100' : 'text-slate-400 dark:text-slate-500'}`}>
                {s.day.slice(0, 3)}
              </span>
            </button>
          );
        })}
      </div>

      {/* Expanded Day Card */}
      <AnimatePresence>
        {selected !== null && (
          <motion.div
            initial={{ opacity: 0, height: 0, marginTop: 0 }}
            animate={{ opacity: 1, height: 'auto', marginTop: 20 }}
            exit={{ opacity: 0, height: 0, marginTop: 0 }}
            transition={{ duration: 0.25 }}
            style={{ background: scoreBg(scores[selected].total) }}
            className="rounded-xl overflow-hidden"
          >
            <div className="p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-slate-800 dark:text-slate-200">{scores[selected].day}</span>
                  <span
                    className="rounded-full px-2 py-0.5 text-xs font-semibold"
                    style={{ color: scoreColor(scores[selected].total), background: `${scoreColor(scores[selected].total)}20` }}
                  >
                    {scoreLabel(scores[selected].total)}
                  </span>
                </div>
                <button onClick={() => setSelected(null)} className="rounded-full p-1 hover:bg-black/5">
                  <X className="h-3.5 w-3.5 text-slate-400" />
                </button>
              </div>
              <div className="space-y-2.5">
                <MetricRow icon={<Footprints className="h-3 w-3" />} label="Steps" score={scores[selected].steps} />
                <MetricRow icon={<BedDouble className="h-3 w-3" />} label="Sleep" score={scores[selected].sleep} />
                <MetricRow icon={<Brain className="h-3 w-3" />} label="Low Stress" score={scores[selected].lowStress} />
                <MetricRow icon={<Activity className="h-3 w-3" />} label="Activity" score={scores[selected].activity} />
                <MetricRow icon={<Heart className="h-3 w-3" />} label="Resting HR" score={scores[selected].heartRate} />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
