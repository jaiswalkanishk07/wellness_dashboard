'use client';
import { motion } from 'framer-motion';
import { SpotlightCard } from '@/components/ui/spotlight-card';

interface StatCardProps {
  iconNode: React.ReactNode;
  label: string;
  value: string;
  sub: string;
  color: string;
  delay?: number;
}

const colorMap: Record<string, { text: string; bg: string; border: string; value: string }> = {
  teal:   { text: 'text-teal-600',   bg: 'bg-teal-50',   border: 'border-teal-100',   value: 'text-teal-700' },
  indigo: { text: 'text-indigo-600', bg: 'bg-indigo-50', border: 'border-indigo-100', value: 'text-indigo-700' },
  rose:   { text: 'text-rose-600',   bg: 'bg-rose-50',   border: 'border-rose-100',   value: 'text-rose-700' },
  amber:  { text: 'text-amber-600',  bg: 'bg-amber-50',  border: 'border-amber-100',  value: 'text-amber-700' },
  violet: { text: 'text-violet-600', bg: 'bg-violet-50', border: 'border-violet-100', value: 'text-violet-700' },
};

export function StatCard({ iconNode, label, value, sub, color, delay = 0 }: StatCardProps) {
  const c = colorMap[color] ?? colorMap.teal;
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay }}
      className={`group h-full transition-all duration-200 hover:-translate-y-0.5`}
    >
      <SpotlightCard className="h-full" innerClassName="flex flex-col gap-3 p-5">
      <div className={`flex h-9 w-9 items-center justify-center rounded-xl ${c.bg} dark:bg-slate-700/50`}>
        {iconNode}
      </div>
      <div>
        <p className={`text-2xl font-bold ${c.value}`}>{value}</p>
        <p className="text-xs text-slate-400 mt-0.5 dark:text-slate-500">{sub}</p>
      </div>
      <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider dark:text-slate-500">{label}</p>
      </SpotlightCard>
    </motion.div>
  );
}
