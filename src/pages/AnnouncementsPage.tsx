import { useMemo, useState } from 'react';
import { Bell, Pin, Bookmark, Search, ArrowUpRight } from 'lucide-react';
import { INITIAL_ANNOUNCEMENTS, type AnnouncementItem } from '../data/community';
import { Badge, Button, Card, Chip } from '../components/ui';

const CUSTOM_ANN_KEY = 'interactup_custom_announcements';
const SAVED_ANN_KEY = 'interactup_saved_announcements';
const CATS = ['All', 'Batch Slot', 'City Meetup', 'Competition', 'Partnership'] as const;

export function AnnouncementsPage() {
  const [query, setQuery] = useState('');
  const [cat, setCat] = useState<(typeof CATS)[number]>('All');
  const [saved, setSaved] = useState<string[]>(() => {
    try {
      return JSON.parse(localStorage.getItem(SAVED_ANN_KEY) || '[]');
    } catch {
      return [];
    }
  });

  const allAnnouncements = useMemo<AnnouncementItem[]>(() => {
    try {
      const custom = JSON.parse(localStorage.getItem(CUSTOM_ANN_KEY) || '[]') as AnnouncementItem[];
      return [...custom, ...INITIAL_ANNOUNCEMENTS];
    } catch {
      return INITIAL_ANNOUNCEMENTS;
    }
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allAnnouncements.filter((a) => {
      const matchCat = cat === 'All' || a.category === cat;
      const matchQ = !q || a.title.toLowerCase().includes(q) || a.body.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [allAnnouncements, cat, query]);

  const toggleSave = (id: string) => {
    setSaved((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try {
        localStorage.setItem(SAVED_ANN_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="space-y-3">
        <Badge tone="amber">Announcements &amp; Batch Board</Badge>
        <h1 className="text-4xl sm:text-6xl font-extrabold uppercase tracking-[-0.04em] leading-[0.94] text-[var(--text-primary)]">
          Live community pulse.
        </h1>
        <p className="text-sm sm:text-base font-medium text-[var(--text-secondary)]">
          Fluency micro-batch slots, Pan-India audit openings, city meetups, and national competition deadlines.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search announcements..."
            className="w-full pl-10 pr-4 py-2.5 rounded-full border-[1.5px] border-[var(--ink-border)] bg-[var(--bg-elevated)] text-sm font-medium text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {CATS.map((c) => (
            <Chip key={c} active={cat === c} onClick={() => setCat(c)}>
              {c}
            </Chip>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        {filtered.map((item) => {
          const isSaved = saved.includes(item.id);
          const isExternal = item.actionUrl.startsWith('http');
          return (
            <Card key={item.id} hover className="p-6 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge tone={item.accent}>{item.category}</Badge>
                  {item.pinned && (
                    <span className="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider text-[var(--text-primary)]">
                      <Pin className="w-3 h-3" /> Pinned
                    </span>
                  )}
                  <span className="text-[11px] font-bold text-[var(--text-muted)]">{item.date}</span>
                </div>
                <button
                  type="button"
                  onClick={() => toggleSave(item.id)}
                  className={`p-2 rounded-full border-[1.5px] border-[var(--ink-border)] transition-colors cursor-pointer ${
                    isSaved
                      ? 'bg-[var(--accent-bg)] text-[var(--accent-fg)]'
                      : 'text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]'
                  }`}
                  aria-label="Bookmark announcement"
                >
                  <Bookmark className="w-3.5 h-3.5" fill={isSaved ? 'currentColor' : 'none'} />
                </button>
              </div>
              <h2 className="text-xl font-extrabold text-[var(--text-primary)]">{item.title}</h2>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{item.body}</p>
              <div className="pt-1">
                {isExternal ? (
                  <Button size="sm" href={item.actionUrl} target="_blank" rel="noopener noreferrer">
                    {item.actionLabel} <ArrowUpRight className="w-3.5 h-3.5" />
                  </Button>
                ) : (
                  <Button size="sm" to={item.actionUrl}>
                    {item.actionLabel} <ArrowUpRight className="w-3.5 h-3.5" />
                  </Button>
                )}
              </div>
            </Card>
          );
        })}
        {filtered.length === 0 && (
          <Card className="p-10 text-center space-y-2">
            <Bell className="w-8 h-8 mx-auto text-[var(--text-muted)]" />
            <p className="text-sm font-bold text-[var(--text-primary)]">No matching announcements</p>
          </Card>
        )}
      </div>
    </div>
  );
}
