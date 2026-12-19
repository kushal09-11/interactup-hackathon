import React from 'react';

export type BadgeTone = 'violet' | 'cyan' | 'emerald' | 'amber' | 'rose' | 'neutral';

const TONE_MAP: Record<BadgeTone, string> = {
  violet: 'text-[var(--accent-lavender)]',
  cyan: 'text-[var(--accent-blue)]',
  emerald: 'text-[var(--accent-mint)]',
  amber: 'text-[var(--accent-hover)]',
  rose: 'text-[var(--accent-rose)]',
  neutral: 'text-[var(--text-muted)]',
};

export function Badge({
  children,
  tone = 'cyan',
  className = '',
}: {
  children: React.ReactNode;
  tone?: BadgeTone;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 text-[12px] font-semibold tracking-[0.01em] ${TONE_MAP[tone]} ${className}`}
      style={{ fontFamily: 'var(--font-body)' }}
    >
      {children}
    </span>
  );
}
