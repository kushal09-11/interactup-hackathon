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
      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all border ${
        active
          ? 'bg-gradient-to-r from-violet-600 to-cyan-500 text-white border-transparent shadow-md shadow-violet-500/25'
          : 'bg-[var(--bg-glass)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-violet-400/50 hover:text-[var(--text-primary)]'
      } ${onClick ? 'cursor-pointer' : ''} ${className}`}
    >
      {children}
    </Tag>
  );
}
