'use client';
import { motion } from 'framer-motion';
import { SpotlightCard } from '@/components/ui/spotlight-card';

interface BenchmarkBarProps {
  label: string;
  actual: number;
  target: number;
  unit: string;
  color: string;
  delay?: number;
}

const colorMap: Record<string, { bar: string; text: string; bg: string }> = {
  teal:   { bar: 'bg-teal-500',   text: 'text-teal-700',   bg: 'bg-teal-50' },
  indigo: { bar: 'bg-indigo-500', text: 'text-indigo-700', bg: 'bg-indigo-50' },
};

export function BenchmarkBar({ label, actual, target, unit, color, delay = 0 }: BenchmarkBarProps) {
  const pct = Math.min((actual / target) * 100, 100);
  const c = colorMap[color] ?? colorMap.teal;
  const met = pct >= 100;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay }}
      className="h-full"
    >
      <SpotlightCard className="h-full" innerClassName="flex flex-col gap-3 p-5">
      <div className="flex items-baseline justify-between">
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">{label}</span>
        <span className={`text-xs font-semibold ${met ? 'text-teal-600' : 'text-slate-400 dark:text-slate-500'}`}>
          {met ? '✓ Goal met' : `${Math.round(pct)}% of goal`}
        </span>
      </div>
      <div className="flex items-baseline gap-2">
        <span className={`text-3xl font-bold ${c.text}`}>{actual.toLocaleString()}</span>
        <span className="text-sm text-slate-400 dark:text-slate-500">/ {target.toLocaleString()} {unit}</span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-700">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 1, delay: delay + 0.3, ease: 'easeOut' }}
          className={`h-full rounded-full ${c.bar}`}
        />
      </div>
      </SpotlightCard>
    </motion.div>
  );
}
