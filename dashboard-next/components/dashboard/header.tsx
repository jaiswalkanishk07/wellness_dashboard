'use client';
import Link from 'next/link';
import { ArrowLeft, Activity } from 'lucide-react';

interface HeaderProps {
  name: string;
  weekLabel: string;
}

export function DashboardHeader({ name, weekLabel }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-500/15">
            <Activity className="h-4 w-4 text-teal-600" />
          </div>
          <span className="font-bold text-slate-900 tracking-tight">ZenStats</span>
          <span className="hidden h-4 w-px bg-slate-200 sm:block" />
          <span className="hidden text-sm text-slate-400 sm:block">{weekLabel}</span>
        </div>

        <div className="flex items-center gap-4">
          <span className="text-sm text-slate-500">
            Hey, <span className="font-semibold text-slate-800">{name}</span> 👋
          </span>
          <Link
            href="/"
            className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-700"
          >
            <ArrowLeft className="h-3 w-3" />
            Home
          </Link>
        </div>
      </div>
    </header>
  );
}
