import React from 'react';

export type BadgeTone = 'violet' | 'cyan' | 'emerald' | 'amber' | 'rose' | 'neutral';

const TONE_MAP: Record<BadgeTone, string> = {
  violet: 'bg-violet-500/15 text-violet-600 dark:text-violet-300 border-violet-500/30',
  cyan: 'bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 border-cyan-500/30',
  emerald: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30',
  amber: 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30',
  rose: 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30',
  neutral: 'bg-[var(--bg-subtle)] text-[var(--text-secondary)] border-[var(--border-subtle)]',
};

export function Badge({
  children,
  tone = 'violet',
  className = '',
}: {
  children: React.ReactNode;
  tone?: BadgeTone;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider border ${TONE_MAP[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
