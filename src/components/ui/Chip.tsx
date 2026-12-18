import React from 'react';

export function Chip({
  children,
  active = false,
  onClick,
  className = '',
}: {
  children: React.ReactNode;
  active?: boolean;
  onClick?: () => void;
  className?: string;
}) {
  const Tag = onClick ? 'button' : 'span';
  return (
    <Tag
      {...(onClick ? { type: 'button' as const, onClick } : {})}
      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-[0.09em] transition-all border-[1.5px] ${
        active
          ? 'bg-[var(--accent-bg)] text-[var(--accent-fg)] border-[var(--ink-border)] shadow-[2px_2px_0px_var(--ink-shadow)]'
          : 'bg-transparent text-[var(--text-primary)] border-[var(--ink-border)]/70 hover:bg-[var(--accent-bg)] hover:text-[var(--accent-fg)] hover:border-[var(--ink-border)]'
      } ${onClick ? 'cursor-pointer' : ''} ${className}`}
    >
      {children}
    </Tag>
  );
}
