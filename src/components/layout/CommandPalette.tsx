import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, ArrowRight, Sparkles, Command, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { INITIATIVES } from '../../data/initiatives';
import { NAV_GROUPS, PORTAL_NAV_ITEMS } from '../../data/navigation';

interface SearchEntry {
  id: string;
  title: string;
  subtitle: string;
  group: string;
  to: string;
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
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setQuery('');
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const entries = useMemo<SearchEntry[]>(() => {
    const pages = NAV_GROUPS.flatMap((g) =>
      g.items.map((item) => ({
        id: `page-${item.to}`,
        title: item.label,
        subtitle: item.description,
        group: g.title,
        to: item.to,
      }))
    );

    const portal = PORTAL_NAV_ITEMS.map((item) => ({
      id: `portal-${item.to}`,
      title: item.label,
      subtitle: item.description,
      group: 'Workspace',
      to: item.to,
    }));

    const initiatives = INITIATIVES.map((init) => ({
      id: `init-${init.id}`,
      title: init.name,
      subtitle: `${init.subtitle} — ${init.description}`,
      group: `Initiative (${init.categoryLabel})`,
      to: `/initiatives?focus=${init.id}`,
    }));

    return [...pages, ...portal, ...initiatives];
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

  const handleClose = () => {
    setQuery('');
    onClose();
  };

  const handleSelect = (entry: SearchEntry) => {
    handleClose();
    navigate(entry.to);
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[110] flex items-start justify-center pt-[12vh] px-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 backdrop-blur-[2px]"
            style={{ backgroundColor: 'var(--scrim)' }}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Quick search"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-2xl bg-[var(--bg-elevated)] border border-[var(--border-hairline)] rounded-2xl shadow-2xl overflow-hidden"
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[var(--border-hairline)]">
              <Search className="w-4 h-4 text-[var(--accent-primary)] shrink-0" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search pages, events, Speaker Booth, Live Projects, 13 initiatives..."
                className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
              />
              <button
                type="button"
                onClick={handleClose}
                className="p-1.5 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] cursor-pointer transition-colors"
                aria-label="Close search"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-[58vh] overflow-y-auto divide-y divide-[var(--border-hairline)]">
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
                    className="w-full text-left px-4 py-3 hover:bg-[var(--accent-soft)] transition-colors flex items-center justify-between gap-3 group cursor-pointer"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <Sparkles className="w-3.5 h-3.5 text-[var(--accent-primary)] shrink-0" />
                        <span className="text-sm font-medium text-[var(--text-primary)] truncate">
                          {item.title}
                        </span>
                        <span
                          className="text-[11px] text-[var(--text-muted)] shrink-0 font-medium"
                          style={{ fontFamily: 'var(--font-mono)' }}
                        >
                          {item.group}
                        </span>
                      </div>
                      <p className="text-xs text-[var(--text-muted)] truncate mt-0.5 pl-5">
                        {item.subtitle}
                      </p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[var(--accent-primary)] shrink-0 transition-transform group-hover:translate-x-0.5" />
                  </button>
                ))
              )}
            </div>

            <div className="px-4 py-2.5 border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] flex items-center justify-between font-mono-label text-[var(--text-muted)]">
              <span className="inline-flex items-center gap-1.5">
                <Command className="w-3 h-3" /> Quick jump across InteractUp
              </span>
              <span>ESC to close</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
