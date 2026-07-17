'use client';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Cell,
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
      <p className="mt-1 text-2xl font-bold text-amber-600">{d.active_minutes}</p>
      <p className="text-xs text-slate-400">active minutes</p>
      {d.active_minutes >= 40 && <p className="mt-1.5 text-xs text-teal-500">🔥 Great effort!</p>}
    </div>
  );
}

export function ActiveMinutesChart({ data }: { data: DailyEntry[] }) {
  const maxMins = Math.max(...data.map(d => d.active_minutes));
  return (
    <SpotlightCard className="h-full" innerClassName="flex flex-col gap-4 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-semibold text-slate-800 dark:text-slate-200">Active Minutes</h3>
          <p className="text-xs text-slate-400 mt-0.5 dark:text-slate-500">Hover for daily total</p>
        </div>
        <span className="rounded-lg bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-600 dark:bg-amber-900/40 dark:text-amber-400">
          Total 245 min
        </span>
      </div>
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={data} barSize={28} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
          <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: '#fffbeb', radius: 8 }} />
          <Bar dataKey="active_minutes" radius={[6, 6, 0, 0]}>
            {data.map((d) => (
              <Cell key={d.day} fill={d.active_minutes === maxMins ? '#d97706' : '#fcd34d'} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </SpotlightCard>
  );
}
