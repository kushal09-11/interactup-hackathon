import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, ArrowRight, Sparkles, Command, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { INITIATIVES } from '../../data/initiatives';
import { MEMBER1_NAV_GROUPS, MEMBER2_STUB_ROUTES } from '../../data/navigation';

interface SearchEntry {
  id: string;
  title: string;
  subtitle: string;
  group: string;
  to: string;
  external?: boolean;
}

export function CommandPalette({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (!open) {
      setQuery('');
      return;
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const entries = useMemo<SearchEntry[]>(() => {
    const pages = MEMBER1_NAV_GROUPS.flatMap((g) =>
      g.items.map((item) => ({
        id: `page-${item.to}`,
        title: item.label,
        subtitle: item.description,
        group: `${g.title} (${item.module})`,
        to: item.to,
      }))
    );

    const initiatives = INITIATIVES.map((init) => ({
      id: `init-${init.id}`,
      title: init.name,
      subtitle: `${init.subtitle} — ${init.description}`,
      group: `Initiative (${init.categoryLabel})`,
      to: `/initiatives?focus=${init.id}`,
    }));

    const member2 = MEMBER2_STUB_ROUTES.map((item) => ({
      id: `m2-${item.to}`,
      title: item.label,
      subtitle: item.description,
      group: `Teammate Scope (${item.module})`,
      to: item.to,
    }));

    return [...pages, ...initiatives, ...member2];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return entries.slice(0, 12);
    return entries
      .filter(
        (e) =>
          e.title.toLowerCase().includes(q) ||
          e.subtitle.toLowerCase().includes(q) ||
          e.group.toLowerCase().includes(q)
      )
      .slice(0, 14);
  }, [entries, query]);

  const handleSelect = (entry: SearchEntry) => {
    onClose();
    if (entry.external) {
      window.open(entry.to, '_blank', 'noopener,noreferrer');
    } else {
      navigate(entry.to);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[110] flex items-start justify-center pt-[12vh] px-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/75 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.97 }}
            transition={{ duration: 0.18 }}
            className="relative z-10 w-full max-w-2xl glass-panel rounded-2xl overflow-hidden shadow-2xl"
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[var(--border-subtle)]">
              <Search className="w-5 h-5 text-cyan-400 shrink-0" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search initiatives, 30s Speaker Booth, Immersion, Live Projects..."
                className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                className="p-1 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
                aria-label="Close search"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-[58vh] overflow-y-auto p-2 space-y-1">
              {filtered.length === 0 ? (
                <div className="py-10 text-center text-sm text-[var(--text-muted)]">
                  No matches found for &ldquo;{query}&rdquo;.
                </div>
              ) : (
                filtered.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelect(item)}
                    className="w-full text-left px-3.5 py-2.5 rounded-xl hover:bg-violet-500/15 transition-colors flex items-center justify-between gap-3 group cursor-pointer"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <Sparkles className="w-3.5 h-3.5 text-violet-400 shrink-0" />
                        <span className="text-sm font-semibold text-[var(--text-primary)] truncate">{item.title}</span>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-[var(--bg-subtle)] text-[var(--text-muted)] shrink-0">
                          {item.group}
                        </span>
                      </div>
                      <p className="text-xs text-[var(--text-muted)] truncate mt-0.5 pl-5">{item.subtitle}</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[var(--text-muted)] group-hover:text-cyan-400 shrink-0 transition-transform group-hover:translate-x-0.5" />
                  </button>
                ))
              )}
            </div>

            <div className="px-4 py-2.5 border-t border-[var(--border-subtle)] bg-[var(--bg-subtle)]/60 flex items-center justify-between text-[11px] text-[var(--text-muted)]">
              <span className="inline-flex items-center gap-1.5">
                <Command className="w-3.5 h-3.5" /> Quick jump across InteractUp
              </span>
              <span>ESC to close</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
