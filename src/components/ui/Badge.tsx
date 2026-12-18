import React from 'react';

export type BadgeTone = 'violet' | 'cyan' | 'emerald' | 'amber' | 'rose' | 'neutral';

const TONE_MAP: Record<BadgeTone, string> = {
  violet: 'bg-[#c9a7ff] text-[#0d0d0d] border-[#0d0d0d]',
  cyan: 'bg-[#3fe0c5] text-[#0d0d0d] border-[#0d0d0d]',
  emerald: 'bg-[#9ff27a] text-[#0d0d0d] border-[#0d0d0d]',
  amber: 'bg-[#ffb000] text-[#0d0d0d] border-[#0d0d0d]',
  rose: 'bg-[#ff4b3a] text-white border-[#0d0d0d]',
  neutral: 'bg-[var(--bg-subtle)] text-[var(--text-primary)] border-[var(--border-strong)]',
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
