'use client';
import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis,
  ResponsiveContainer, Tooltip, PolarRadiusAxis,
} from 'recharts';
import type { DailyEntry } from '@/lib/data';
import { computeDayScore } from '@/lib/wellness-score';
import { SpotlightCard } from '@/components/ui/spotlight-card';

function CustomTooltip({ active, payload }: { active?: boolean; payload?: { payload: { metric: string; score: number } }[] }) {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
  return (
    <div className="rounded-xl border border-slate-100 bg-white px-3 py-2 shadow-lg text-xs">
      <p className="font-semibold text-slate-700">{d.metric}</p>
      <p className="text-teal-600 font-bold text-base">{d.score}</p>
      <p className="text-slate-400">/ 100</p>
    </div>
  );
}

export function WellnessRadar({ data }: { data: DailyEntry[] }) {
  // Average all scores across the week
  const scores = data.map(computeDayScore);
  const avg = (key: keyof Omit<ReturnType<typeof computeDayScore>, 'day' | 'total'>) =>
    Math.round(scores.reduce((s, d) => s + d[key], 0) / scores.length);

  const radarData = [
    { metric: 'Steps',      score: avg('steps') },
    { metric: 'Sleep',      score: avg('sleep') },
    { metric: 'Low Stress', score: avg('lowStress') },
    { metric: 'Activity',   score: avg('activity') },
    { metric: 'Resting HR', score: avg('heartRate') },
  ];

  const weeklyScore = Math.round(radarData.reduce((s, d) => s + d.score, 0) / radarData.length);

  return (
    <SpotlightCard className="h-full" innerClassName="flex flex-col gap-4 p-6">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="font-semibold text-slate-800 dark:text-slate-200">Wellness Fingerprint</h3>
          <p className="mt-0.5 text-xs text-slate-400 dark:text-slate-500">Weekly average across 5 health dimensions</p>
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold text-teal-600 dark:text-teal-400">{weeklyScore}</p>
          <p className="text-xs text-slate-400 dark:text-slate-500">weekly score</p>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={240}>
        <RadarChart data={radarData} margin={{ top: 10, right: 30, left: 30, bottom: 10 }}>
          <defs>
            <linearGradient id="radarFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0d9488" stopOpacity={0.35} />
              <stop offset="100%" stopColor="#6366f1" stopOpacity={0.1} />
            </linearGradient>
          </defs>
          <PolarGrid stroke="#f1f5f9" />
          <PolarAngleAxis
            dataKey="metric"
            tick={{ fontSize: 11, fill: '#64748b', fontWeight: 500 }}
          />
          <PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} />
          <Tooltip content={<CustomTooltip />} />
          <Radar
            dataKey="score"
            stroke="#0d9488"
            strokeWidth={2}
            fill="url(#radarFill)"
            dot={{ r: 4, fill: '#0d9488', stroke: '#fff', strokeWidth: 2 }}
            activeDot={{ r: 6 }}
          />
        </RadarChart>
      </ResponsiveContainer>
    </SpotlightCard>
  );
}
