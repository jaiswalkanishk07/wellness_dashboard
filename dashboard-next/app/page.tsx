'use client';

import { DottedSurface } from '@/components/ui/dotted-surface';
import { cn } from '@/lib/utils';
import { useTheme } from 'next-themes';
import { Moon, Sun, ArrowRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { RunningLoader } from '@/components/running-loader';

export default function LandingPage() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [showLoader, setShowLoader] = useState(false);
  const router = useRouter();

  useEffect(() => { setMounted(true); }, []);

  const isDark = resolvedTheme === 'dark';

  const handleStartTransition = (e: React.MouseEvent) => {
    e.preventDefault();
    setShowLoader(true);
  };

  const handleLoaderDone = () => {
    router.push('/dashboard');
  };

  return (
    <main className="relative flex h-screen w-full items-center justify-center overflow-hidden">
      <DottedSurface />

      {/* Running Loader overlay */}
      {showLoader && <RunningLoader onDone={handleLoaderDone} />}

      {/* Theme toggle */}
      {mounted && (
        <button
          id="theme-toggle"
          onClick={() => setTheme(isDark ? 'light' : 'dark')}
          aria-label="Toggle theme"
          className={cn(
            'fixed right-6 top-6 z-50 flex h-9 w-9 items-center justify-center rounded-full',
            'border border-foreground/10 bg-background/40 shadow-sm backdrop-blur-md',
            'transition-all duration-200 hover:scale-110 hover:bg-background/70',
          )}
        >
          {isDark ? <Sun className="h-3.5 w-3.5 text-foreground/70" /> : <Moon className="h-3.5 w-3.5 text-foreground/70" />}
        </button>
      )}

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center gap-7 px-6 text-center">
        {/* Week badge */}
        <div className="inline-flex items-center gap-2 rounded-full border border-foreground/10 bg-background/50 px-3.5 py-1 text-xs font-medium text-muted-foreground backdrop-blur-sm">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal-400 opacity-75" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-teal-500" />
          </span>
          Week of Jul 8 – Jul 14, 2024
        </div>

        {/* Greeting */}
        <div className="flex flex-col items-center gap-3">
          <h1 className="text-5xl font-bold tracking-tight text-foreground sm:text-6xl lg:text-7xl">
            Hello, Emily
            <span className="ml-3 inline-block" style={{ animation: 'wave 2.5s ease-in-out infinite', transformOrigin: '70% 70%' }}>
              👋
            </span>
          </h1>
          <p className="max-w-sm text-base text-muted-foreground">
            Your weekly wellness report is ready to explore.
          </p>
        </div>

        {/* CTA */}
        <button
          id="open-dashboard"
          onClick={handleStartTransition}
          className={cn(
            'group inline-flex items-center gap-2.5 rounded-2xl px-8 py-4',
            'bg-foreground text-background font-semibold text-sm',
            'shadow-lg transition-all duration-300 hover:shadow-xl hover:scale-[1.03]',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/50',
          )}
        >
          <span>View Dashboard</span>
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </button>

        <p className="text-xs text-muted-foreground/50">Powered by AI · ZenStats</p>
      </div>

      <style jsx global>{`
        @keyframes wave {
          0%,100%{transform:rotate(0deg)}
          20%{transform:rotate(-10deg)}
          40%{transform:rotate(12deg)}
          60%{transform:rotate(-8deg)}
          80%{transform:rotate(8deg)}
        }
      `}</style>
    </main>
  );
}
