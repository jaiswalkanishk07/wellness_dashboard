'use client';
import { useState } from 'react';
import { DashboardHeader } from '@/components/dashboard/header';
import { StatCard } from '@/components/dashboard/stat-card';
import { BenchmarkBar } from '@/components/dashboard/benchmark-bar';
import { AiCoachingSection } from '@/components/dashboard/ai-coaching-section';
import { WellnessChat } from '@/components/dashboard/wellness-chat';
import { DayFlowTimeline } from '@/components/dashboard/day-flow-timeline';
import { StepsBarChart } from '@/components/charts/steps-bar-chart';
import { SleepChart } from '@/components/charts/sleep-chart';
import { StressChart } from '@/components/charts/stress-chart';
import { ActiveMinutesChart } from '@/components/charts/active-minutes-chart';
import { WellnessRadar } from '@/components/charts/wellness-radar';
import { emilyData } from '@/lib/data';
import { Footprints, BedDouble, Heart, Activity, Brain } from 'lucide-react';

const { user, weekly_summary: ws, benchmarks, daily_data } = emilyData;

export default function DashboardPage() {
  const [isDark, setIsDark] = useState(false);

  return (
    <div className={isDark ? 'dark' : ''}>
      <div className="relative min-h-screen bg-slate-50 pb-20 transition-colors duration-300 dark:bg-slate-950">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:24px_24px] opacity-60 dark:bg-[radial-gradient(#334155_1px,transparent_1px)]"></div>
        
        <div className="relative z-10">
          <DashboardHeader
          name={user.name.split(' ')[0]}
          weekLabel="Jul 8 – 14, 2024"
          isDark={isDark}
          onToggle={() => setIsDark(d => !d)}
        />

        <div className="mx-auto max-w-7xl space-y-10 px-6 pt-10">

          {/* ── Stat Cards ─────────────────────────────────── */}
          <section>
            <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-500">Weekly Summary</p>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
              <StatCard iconNode={<Footprints className="h-4 w-4 text-teal-500" />}   label="Avg Steps"      value={ws.avg_steps.toLocaleString()}             sub={`/ ${benchmarks.recommended_steps.toLocaleString()} goal`} color="teal"   delay={0} />
              <StatCard iconNode={<BedDouble  className="h-4 w-4 text-indigo-500" />} label="Avg Sleep"      value={`${ws.avg_sleep_hours.toFixed(1)} hrs`}    sub={`/ ${benchmarks.recommended_sleep_hours} hrs goal`}         color="indigo" delay={0.08} />
              <StatCard iconNode={<Heart      className="h-4 w-4 text-rose-500" />}   label="Resting HR"     value={`${ws.avg_resting_heart_rate.toFixed(0)}`} sub="bpm · weekly avg"                                           color="rose"   delay={0.16} />
              <StatCard iconNode={<Activity   className="h-4 w-4 text-amber-500" />}  label="Active Minutes" value={`${ws.total_active_minutes}`}              sub="total this week"                                            color="amber"  delay={0.24} />
              <StatCard iconNode={<Brain      className="h-4 w-4 text-violet-500" />} label="Peak Stress"    value="72"                                        sub={`${ws.highest_stress_day} · highest day`}                   color="violet" delay={0.32} />
            </div>
          </section>

          {/* ── Wellness DNA ────────────────────────────────── */}
          <section>
            <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-500">Wellness DNA</p>
            <div className="grid gap-4 lg:grid-cols-3">
              <div className="lg:col-span-2">
                <DayFlowTimeline data={daily_data} />
              </div>
              <WellnessRadar data={daily_data} />
            </div>
          </section>

          {/* ── Charts ─────────────────────────────────────── */}
          <section>
            <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-500">Daily Trends</p>
            <div className="grid gap-4 lg:grid-cols-3">
              <div className="lg:col-span-3">
                <StepsBarChart data={daily_data} />
              </div>
              <SleepChart data={daily_data} />
              <StressChart data={daily_data} />
              <ActiveMinutesChart data={daily_data} />
            </div>
          </section>

          {/* ── Benchmarks + AI Coaching ───────────────────── */}
          <section className="grid gap-8 lg:grid-cols-2">
            <div>
              <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-500">vs WHO / CDC Targets</p>
              <div className="space-y-3">
                <BenchmarkBar label="Daily Steps"  actual={ws.avg_steps}        target={benchmarks.recommended_steps}       unit="steps" color="teal"   delay={0} />
                <BenchmarkBar label="Sleep Hours"  actual={ws.avg_sleep_hours}  target={benchmarks.recommended_sleep_hours} unit="hrs"   color="indigo" delay={0.15} />
              </div>
            </div>
            <AiCoachingSection />
          </section>

          {/* ── Wellness Chat ──────────────────────────────── */}
          <section>
            <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-500">Ask Your Coach</p>
            <WellnessChat />
          </section>

          {/* Footer */}
          <footer className="border-t border-slate-100 pt-6 text-center text-xs text-slate-300 dark:border-slate-800 dark:text-slate-600">
            ZenStats · Powered by Groq AI · {benchmarks.source}
          </footer>
        </div>
        </div>
      </div>
    </div>
  );
}
