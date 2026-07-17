'use client';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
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
  const level = d.stress_score >= 65 ? { label: 'High', color: 'text-rose-600' }
    : d.stress_score >= 45 ? { label: 'Moderate', color: 'text-amber-600' }
    : { label: 'Low', color: 'text-teal-600' };
  return (
    <div className="rounded-xl border border-slate-100 bg-white px-4 py-3 shadow-lg">
      <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide">{d.day}</p>
      <p className={`mt-1 text-2xl font-bold ${level.color}`}>{d.stress_score}</p>
      <p className={`text-xs font-medium ${level.color}`}>{level.label} stress</p>
    </div>
  );
}

function StressDot(props: { cx?: number; cy?: number; payload?: DailyEntry }) {
  const { cx, cy, payload } = props;
  if (!cx || !cy || !payload) return null;
  const isPeak = payload.stress_score >= 65;
  return (
    <Dot cx={cx} cy={cy} r={isPeak ? 6 : 4}
      fill={isPeak ? '#ef4444' : '#f97316'}
      stroke="#fff" strokeWidth={2}
    />
  );
}

export function StressChart({ data }: { data: DailyEntry[] }) {
  return (
    <SpotlightCard className="h-full" innerClassName="flex flex-col gap-4 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-semibold text-slate-800 dark:text-slate-200">Stress Levels</h3>
          <p className="text-xs text-slate-400 mt-0.5 dark:text-slate-500">Larger dot = high stress</p>
        </div>
        <span className="rounded-lg bg-rose-50 px-2.5 py-1 text-xs font-semibold text-rose-600 dark:bg-rose-900/40 dark:text-rose-400">
          Peak Tue · 72
        </span>
      </div>
      <ResponsiveContainer width="100%" height={200}>
        <LineChart data={data} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
          <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
          <YAxis domain={[20, 90]} tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
          <ReferenceLine y={65} stroke="#ef4444" strokeDasharray="4 3" strokeWidth={1.5} label={{ value: 'High', position: 'right', fontSize: 10, fill: '#ef4444' }} />
          <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#e2e8f0', strokeWidth: 1 }} />
          <Line
            type="monotone"
            dataKey="stress_score"
            stroke="#f97316"
            strokeWidth={2.5}
            dot={<StressDot />}
            activeDot={{ r: 7, fill: '#ef4444', stroke: '#fff', strokeWidth: 2 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </SpotlightCard>
  );
}
