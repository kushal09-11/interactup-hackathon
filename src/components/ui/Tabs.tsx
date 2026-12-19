import { useId } from 'react';
import { motion } from 'framer-motion';

export interface TabOption<T extends string> {
  id: T;
  label: string;
  badge?: string | number;
}

export function Tabs<T extends string>({
  tabs,
  activeId,
  onChange,
  className = '',
}: {
  tabs: TabOption<T>[];
  activeId: T;
  onChange: (id: T) => void;
  className?: string;
}) {
  const layoutGroupId = useId();

  return (
    <div
      role="tablist"
      className={`inline-flex flex-wrap items-center gap-6 border-b border-[var(--border-hairline)] ${className}`}
    >
      {tabs.map((tab) => {
        const isActive = tab.id === activeId;
        return (
          <button
            key={tab.id}
            role="tab"
            type="button"
            aria-selected={isActive}
            onClick={() => onChange(tab.id)}
            className={`relative pb-3 text-xs sm:text-sm font-medium tracking-tight transition-colors cursor-pointer inline-flex items-center gap-2 ${
              isActive
                ? 'text-[var(--accent-primary)]'
                : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
            }`}
          >
            <span>{tab.label}</span>
            {tab.badge !== undefined && (
              <span
                className={`text-[12px] font-medium tabular-nums ${
                  isActive
                    ? 'text-[var(--accent-primary)]'
                    : 'text-[var(--text-muted)]'
                }`}
                style={{ fontFamily: 'var(--font-body)' }}
              >
                {tab.badge}
              </span>
            )}
            {isActive && (
              <motion.span
                layoutId={`tab-indicator-${layoutGroupId}`}
                transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                className="absolute left-0 right-0 -bottom-[1px] h-[2px] bg-[var(--accent-primary)]"
              />
            )}
          </button>
        );
      })}
    </div>
  );
}
