'use client';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, ReferenceLine, Dot,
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
  const isLow = d.sleep_hours < 6.5;
  return (
    <div className="rounded-xl border border-slate-100 bg-white px-4 py-3 shadow-lg">
      <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide">{d.day}</p>
      <p className={`mt-1 text-2xl font-bold ${isLow ? 'text-rose-500' : 'text-indigo-600'}`}>{d.sleep_hours}h</p>
      <p className="text-xs text-slate-400">sleep</p>
      {isLow && <p className="mt-1.5 text-xs text-rose-400">⚠ Below recommended</p>}
      {!isLow && d.sleep_hours >= 8 && <p className="mt-1.5 text-xs text-teal-500">🎯 Hit the 8h target!</p>}
    </div>
  );
}

export function SleepChart({ data }: { data: DailyEntry[] }) {
  return (
    <SpotlightCard className="h-full" innerClassName="flex flex-col gap-4 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-semibold text-slate-800 dark:text-slate-200">Sleep Pattern</h3>
          <p className="text-xs text-slate-400 mt-0.5 dark:text-slate-500">Hover for night details</p>
        </div>
        <span className="rounded-lg bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-600 dark:bg-indigo-900/40 dark:text-indigo-400">
          Avg 7.2 hrs
        </span>
      </div>
      <ResponsiveContainer width="100%" height={200}>
        <AreaChart data={data} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
          <defs>
            <linearGradient id="sleepGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#6366f1" stopOpacity={0.15} />
              <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
          <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
          <YAxis domain={[4, 10]} tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `${v}h`} />
          <ReferenceLine y={8} stroke="#6366f1" strokeDasharray="4 3" strokeWidth={1.5} label={{ value: '8h', position: 'right', fontSize: 10, fill: '#6366f1' }} />
          <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#e2e8f0', strokeWidth: 1 }} />
          <Area
            type="monotone"
            dataKey="sleep_hours"
            stroke="#6366f1"
            strokeWidth={2.5}
            fill="url(#sleepGrad)"
            dot={<Dot r={4} fill="#6366f1" stroke="#fff" strokeWidth={2} />}
            activeDot={{ r: 6, fill: '#6366f1', stroke: '#fff', strokeWidth: 2 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </SpotlightCard>
  );
}
