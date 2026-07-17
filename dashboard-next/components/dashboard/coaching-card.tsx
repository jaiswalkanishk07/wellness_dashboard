'use client';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { SpotlightCard } from '@/components/ui/spotlight-card';

interface CoachingCardProps {
  message: string;
  basedOn: string;
  index: number;
}

const accents = [
  'border-l-4 border-l-teal-400',
  'border-l-4 border-l-rose-400',
  'border-l-4 border-l-indigo-400',
];

export function CoachingCard({ message, basedOn, index }: CoachingCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -12 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.45, delay: 0.1 * index }}
      className="h-full"
    >
      <SpotlightCard className="h-full" innerClassName="flex flex-col gap-2.5 p-5">
      <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">{message}</p>
      <div className="flex items-center gap-1.5">
        <Sparkles className="h-3 w-3 text-slate-300 dark:text-slate-600" />
        <p className="text-xs text-slate-400 italic dark:text-slate-500">{basedOn}</p>
      </div>
      </SpotlightCard>
    </motion.div>
  );
}
