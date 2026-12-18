import { useEffect, useMemo, useState } from 'react';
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
}: {
  focusedId?: string | null;
  compactHeader?: boolean;
}) {
  const [activeFilter, setActiveFilter] = useState<'all' | InitiativeCategory>('all');
  const [expandedId, setExpandedId] = useState<string | null>(focusedId || null);

  useEffect(() => {
    if (focusedId) {
      setExpandedId(focusedId);
      setActiveFilter('all');
    }
  }, [focusedId]);

  const filtered = useMemo(
    () => (activeFilter === 'all' ? INITIATIVES : INITIATIVES.filter((i) => i.category === activeFilter)),
    [activeFilter]
  );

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
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        <AnimatePresence mode="popLayout">
          {filtered.map((item) => {
            const isExpanded = expandedId === item.id;
            const isInternal = item.applyUrl.startsWith('/');
            return (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 12 }}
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
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[var(--accent-bg)] text-[var(--accent-fg)] border-[1.5px] border-[var(--ink-border)] text-[11px] font-bold uppercase tracking-wider hover:-translate-y-0.5 transition-all"
                      >
                        Explore <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    ) : (
                      <a
                        href={item.applyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#9ff27a] text-[#0d0d0d] border-[1.5px] border-[#0d0d0d] text-[11px] font-bold uppercase tracking-wider hover:-translate-y-0.5 transition-all"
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
    </section>
  );
}
