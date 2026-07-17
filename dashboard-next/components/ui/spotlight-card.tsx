'use client';
import React, { useRef, useState } from 'react';
import { cn } from '@/lib/utils';

interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
}

export function SpotlightCard({ 
  children, 
  className,
  innerClassName,
  ...props 
}: SpotlightCardProps) {
  const divRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!divRef.current) return;
    const rect = divRef.current.getBoundingClientRect();
    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div
      ref={divRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setOpacity(1)}
      onMouseLeave={() => setOpacity(0)}
      className={cn(
        "relative w-full overflow-hidden rounded-2xl bg-slate-200/50 p-[1px] shadow-sm transition-all dark:bg-slate-700/50",
        className
      )}
      {...props}
    >
      {/* Spotlight glow layer on the border */}
      <div
        className="pointer-events-none absolute -inset-px z-0 opacity-0 transition-opacity duration-300"
        style={{
          opacity,
          background: `radial-gradient(400px circle at ${position.x}px ${position.y}px, rgba(56, 189, 248, 0.8), transparent 40%)`,
        }}
      />
      {/* Inner glassmorphic card */}
      <div className={cn("relative z-10 h-full w-full rounded-[15px] bg-white/70 backdrop-blur-xl dark:bg-slate-900/50 dark:backdrop-blur-xl", innerClassName)}>
        {children}
      </div>
    </div>
  );
}
