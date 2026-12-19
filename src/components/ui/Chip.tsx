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
      className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium tracking-normal transition-all duration-200 border ${
        active
          ? 'bg-[var(--accent-primary)] text-[var(--on-accent)] border-[var(--accent-primary)] shadow-sm'
          : 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] border-[var(--border-hairline)] hover:border-[var(--accent-primary)]/60 hover:text-[var(--accent-primary)] hover:bg-[var(--accent-soft)]'
      } ${onClick ? 'cursor-pointer' : ''} ${className}`}
      style={{ fontFamily: 'var(--font-body)' }}
    >
      {children}
    </Tag>
  );
}
