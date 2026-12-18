import React from 'react';

export function Card({
  children,
  className = '',
  hover = false,
  onClick,
}: {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  onClick?: () => void;
}) {
  return (
    <div
      onClick={onClick}
      className={`glass-panel rounded-2xl p-5 sm:p-6 transition-all duration-300 ${
        hover ? 'hover:-translate-y-1 hover:border-violet-400/50 hover:shadow-xl' : ''
      } ${onClick ? 'cursor-pointer' : ''} ${className}`}
    >
      {children}
    </div>
  );
}
