'use client';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Cell, ReferenceLine,
} from 'recharts';
import type { DailyEntry } from '@/lib/data';
import { SpotlightCard } from '@/components/ui/spotlight-card';

interface TooltipPayload {
  value: number;
  payload: DailyEntry;
}

function CustomTooltip({ active, payload }: { active?: boolean; payload?: TooltipPayload[] }) {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
  return (
    <div className="rounded-xl border border-slate-100 bg-white px-4 py-3 shadow-lg">
      <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide">{d.day}</p>
      <p className="mt-1 text-2xl font-bold text-teal-600">{d.steps.toLocaleString()}</p>
      <p className="text-xs text-slate-400">steps</p>
      <p className="mt-1.5 text-xs text-slate-500">
        {d.steps >= 10000 ? '🎯 Goal reached!' : `${(10000 - d.steps).toLocaleString()} to goal`}
      </p>
    </div>
  );
}

export function StepsBarChart({ data }: { data: DailyEntry[] }) {
  const maxSteps = Math.max(...data.map(d => d.steps));
  return (
    <SpotlightCard className="h-full" innerClassName="flex flex-col gap-4 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-semibold text-slate-800 dark:text-slate-200">Daily Steps</h3>
          <p className="text-xs text-slate-400 mt-0.5 dark:text-slate-500">Hover bars for details</p>
        </div>
        <span className="rounded-lg bg-teal-50 px-2.5 py-1 text-xs font-semibold text-teal-600 dark:bg-teal-900/40 dark:text-teal-400">
          Peak Sat · 10,234
        </span>
      </div>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={data} barSize={32} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
          <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `${(v/1000).toFixed(0)}k`} />
          <ReferenceLine y={10000} stroke="#2ec4b6" strokeDasharray="4 3" strokeWidth={1.5} label={{ value: '10k goal', position: 'right', fontSize: 10, fill: '#2ec4b6' }} />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: '#f8fafc', radius: 8 }} />
          <Bar dataKey="steps" radius={[6, 6, 0, 0]}>
            {data.map((d) => (
              <Cell key={d.day} fill={d.steps === maxSteps ? '#0d9488' : '#5eead4'} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </SpotlightCard>
  );
}
