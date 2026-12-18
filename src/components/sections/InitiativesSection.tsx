import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, Users, CheckCircle2, ArrowUpRight, ChevronDown, ChevronUp } from 'lucide-react';
import {
  INITIATIVES,
  INITIATIVE_FILTERS,
  type Initiative,
  type InitiativeCategory,
} from '../../data/initiatives';
import { Badge, Chip, Tilt3DCard } from '../ui';

const ACCENT_GLOW: Record<Initiative['accent'], string> = {
  violet: 'rgba(139, 92, 246, 0.28)',
  cyan: 'rgba(34, 211, 238, 0.26)',
  emerald: 'rgba(52, 211, 153, 0.25)',
  amber: 'rgba(251, 191, 36, 0.25)',
  rose: 'rgba(251, 113, 133, 0.25)',
};

export function InitiativesSection({
  focusedId,
  compactHeader = false,
  searchQuery = '',
  onClearSearch,
}: {
  focusedId?: string | null;
  compactHeader?: boolean;
  searchQuery?: string;
  onClearSearch?: () => void;
}) {
  const [activeFilter, setActiveFilter] = useState<'all' | InitiativeCategory>('all');
  const [expandedId, setExpandedId] = useState<string | null>(focusedId || null);
  const [prevFocusedId, setPrevFocusedId] = useState(focusedId);

  if (focusedId !== prevFocusedId) {
    setPrevFocusedId(focusedId);
    if (focusedId) {
      setExpandedId(focusedId);
      setActiveFilter('all');
    }
  }

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return INITIATIVES.filter((item) => {
      const matchCat = activeFilter === 'all' || item.category === activeFilter;
      const matchQ =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.audience.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [activeFilter, searchQuery]);

  return (
    <section className="space-y-8" id="initiatives">
      {!compactHeader && (
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <Badge tone="cyan">13+ Specialized Ecosystems</Badge>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[var(--text-primary)]">
            EVERYTHING UNDER ONE ROOF
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)]">
            From conquering stage fear and financial valuation to live industry projects and global exchanges—click any initiative card to inspect audience, commitment &amp; join pathways.
          </p>
        </div>
      )}

      {/* 4 Category Filters */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {INITIATIVE_FILTERS.map((f) => (
          <Chip key={f.id} active={activeFilter === f.id} onClick={() => setActiveFilter(f.id)}>
            <span>{f.emoji}</span>
            <span>{f.label}</span>
          </Chip>
        ))}
      </div>

      {/* 3D Interactive Initiative Grid */}
      {filtered.length === 0 ? (
        <div className="glass-panel rounded-2xl p-10 text-center space-y-3">
          <p className="text-base font-bold text-[var(--text-primary)]">
            No initiatives matched &ldquo;{searchQuery}&rdquo;
          </p>
          <button
            type="button"
            onClick={() => {
              setActiveFilter('all');
              onClearSearch?.();
            }}
            className="px-4 py-2 rounded-xl border border-[var(--border-strong)] text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] cursor-pointer"
          >
            Clear Filters
          </button>
        </div>
      ) : (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        <AnimatePresence mode="popLayout">
          {filtered.map((item) => {
            const isExpanded = expandedId === item.id;
            const isInternal = item.applyUrl.startsWith('/');
            return (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0.96, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.22 }}
              >
                <Tilt3DCard
                  glowColor={ACCENT_GLOW[item.accent]}
                  className={`h-full p-5 sm:p-6 flex flex-col justify-between transition-colors ${
                    isExpanded ? 'ring-2 ring-[var(--ink-border)]' : ''
                  }`}
                >
                  <div className="space-y-3.5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className="w-11 h-11 rounded-2xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)] flex items-center justify-center text-2xl shrink-0">
                          {item.icon}
                        </span>
                        <div>
                          <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-400">
                            {item.subtitle}
                          </span>
                          <h3 className="text-lg font-bold text-[var(--text-primary)] leading-snug">
                            {item.name}
                          </h3>
                        </div>
                      </div>
                      <Badge tone={item.accent}>{item.cost}</Badge>
                    </div>

                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{item.description}</p>

                    <div className="flex flex-wrap gap-3 text-xs text-[var(--text-muted)] pt-1">
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-violet-400" />
                        {item.duration}
                      </span>
                    </div>

                    {/* Expanded Detail Drawer */}
                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden border-t border-[var(--border-subtle)] pt-3.5 mt-3 space-y-3"
                        >
                          <div className="flex items-start gap-2 text-xs text-[var(--text-secondary)]">
                            <Users className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                            <span>
                              <strong className="text-[var(--text-primary)]">Who it&apos;s for:</strong> {item.audience}
                            </span>
                          </div>
                          <p className="text-xs text-[var(--text-muted)] leading-relaxed">{item.details}</p>
                          <ul className="space-y-1.5">
                            {item.benefits.map((b, i) => (
                              <li key={i} className="flex items-start gap-2 text-xs text-[var(--text-secondary)]">
                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                                <span>{b}</span>
                              </li>
                            ))}
                          </ul>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Card Footer */}
                  <div className="flex items-center justify-between gap-3 pt-5 mt-4 border-t border-[var(--border-subtle)]">
                    <button
                      type="button"
                      onClick={() => setExpandedId(isExpanded ? null : item.id)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
                    >
                      {isExpanded ? (
                        <>
                          Less details <ChevronUp className="w-3.5 h-3.5" />
                        </>
                      ) : (
                        <>
                          Who &amp; benefits <ChevronDown className="w-3.5 h-3.5" />
                        </>
                      )}
                    </button>

                    {isInternal ? (
                      <Link
                        to={item.applyUrl}
                        className="inline-flex items-center gap-1 whitespace-nowrap px-3 py-1.5 rounded-xl bg-violet-500/15 border border-violet-500/35 text-xs font-bold text-violet-700 dark:text-violet-300 hover:bg-violet-500/25 transition-colors"
                      >
                        Explore <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    ) : (
                      <a
                        href={item.applyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 whitespace-nowrap px-3 py-1.5 rounded-xl bg-emerald-500/15 border border-emerald-600/35 dark:border-emerald-500/35 text-xs font-bold text-emerald-800 dark:text-emerald-300 hover:bg-emerald-500/25 transition-colors"
                      >
                        Join / Apply <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </Tilt3DCard>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
      )}
    </section>
  );
}
