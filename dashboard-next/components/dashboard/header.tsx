'use client';
import Link from 'next/link';
import { ArrowLeft, Activity, Moon, Sun } from 'lucide-react';

interface HeaderProps {
  name: string;
  weekLabel: string;
  isDark: boolean;
  onToggle: () => void;
}

export function DashboardHeader({ name, weekLabel, isDark, onToggle }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/60 backdrop-blur-xl dark:border-slate-700 dark:bg-slate-900/60">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-500/15">
            <Activity className="h-4 w-4 text-teal-500" />
          </div>
          <span className="font-bold tracking-tight text-slate-900 dark:text-white">ZenStats</span>
          <span className="hidden h-4 w-px bg-slate-200 dark:bg-slate-700 sm:block" />
          <span className="hidden text-sm text-slate-400 dark:text-slate-500 sm:block">{weekLabel}</span>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-sm text-slate-500 dark:text-slate-400">
            Hey, <span className="font-semibold text-slate-800 dark:text-slate-200">{name}</span> 👋
          </span>

          {/* Dark mode toggle */}
          <button
            id="dashboard-theme-toggle"
            onClick={onToggle}
            aria-label="Toggle dark mode"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 transition-all hover:scale-110 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400 dark:hover:bg-slate-700"
          >
            {isDark
              ? <Sun className="h-3.5 w-3.5" />
              : <Moon className="h-3.5 w-3.5" />}
          </button>

          <Link
            href="/"
            className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400 dark:hover:bg-slate-700 dark:hover:text-slate-200"
          >
            <ArrowLeft className="h-3 w-3" />
            Home
          </Link>
        </div>
      </div>
    </header>
  );
}
