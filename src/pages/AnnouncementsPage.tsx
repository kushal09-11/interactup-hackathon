import { useEffect, useState } from 'react';
import { Bell, Bookmark, ArrowRight } from 'lucide-react';
import { INITIAL_ANNOUNCEMENTS, type AnnouncementItem } from '../data/community';
import { Badge, Button, Card, Chip } from '../components/ui';

const ANNOUNCEMENTS_KEY = 'interactup_announcements_v1';
const BOOKMARKS_KEY = 'interactup_saved_announcements_v1';

function loadAnnouncements(): AnnouncementItem[] {
  try {
    const raw = localStorage.getItem(ANNOUNCEMENTS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as AnnouncementItem[];
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {
    // Ignore storage error
  }
  return INITIAL_ANNOUNCEMENTS;
}

export function AnnouncementsPage() {
  const [items] = useState<AnnouncementItem[]>(loadAnnouncements);
  const [catFilter, setCatFilter] = useState<'All' | AnnouncementItem['category'] | 'Saved'>('All');
  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(BOOKMARKS_KEY);
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(savedIds));
    } catch {
      // Ignore
    }
  }, [savedIds]);

  const toggleSave = (id: string) => {
    setSavedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const filtered = items.filter((item) => {
    if (catFilter === 'All') return true;
    if (catFilter === 'Saved') return savedIds.includes(item.id);
    return item.category === catFilter;
  });

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
      <div className="space-y-3 max-w-3xl">
        <Badge tone="amber">
          <Bell className="w-3.5 h-3.5" /> Announcements &amp; Bulletins
        </Badge>
        <h1 className="text-3xl sm:text-5xl font-black text-[var(--text-primary)]">
          Community Updates &amp; Batch Slots
        </h1>
        <p className="text-sm sm:text-base text-[var(--text-secondary)]">
          Track open fluency cohorts, city meetups, live project calls, and university immersion windows. Bookmark notices locally to revisit them later.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {(['All', 'Batch Slot', 'Live Project', 'City Meetup', 'Update', 'Saved'] as const).map((tab) => (
          <Chip key={tab} active={catFilter === tab} onClick={() => setCatFilter(tab)}>
            {tab === 'Saved' ? `Saved (${savedIds.length})` : tab}
          </Chip>
        ))}
      </div>

      {filtered.length === 0 ? (
        <Card className="p-10 text-center space-y-3">
          <p className="text-base font-bold text-[var(--text-primary)]">
            {catFilter === 'Saved' ? 'No bookmarked announcements yet.' : 'No announcements in this category.'}
          </p>
          <Button variant="outline" onClick={() => setCatFilter('All')}>
            Show All Updates
          </Button>
        </Card>
      ) : (
        <div className="space-y-4">
          {filtered.map((item) => {
            const isSaved = savedIds.includes(item.id);
            return (
              <Card key={item.id} hover className="p-6 space-y-3">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge tone={item.priority === 'high' ? 'amber' : 'cyan'}>{item.category}</Badge>
                    {item.priority === 'high' && <Badge tone="rose">Priority</Badge>}
                    <span className="text-xs font-medium text-[var(--text-muted)]">{item.date}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleSave(item.id)}
                    aria-pressed={isSaved}
                    aria-label={isSaved ? 'Remove bookmark' : 'Bookmark announcement'}
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                      isSaved
                        ? 'bg-violet-500/15 border-violet-500/40 text-violet-500 dark:text-violet-300'
                        : 'bg-[var(--bg-subtle)] border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <Bookmark className="w-3.5 h-3.5" fill={isSaved ? 'currentColor' : 'none'} />
                    {isSaved ? 'Saved' : 'Save'}
                  </button>
                </div>

                <h2 className="text-xl font-extrabold text-[var(--text-primary)]">{item.title}</h2>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{item.body}</p>

                {item.ctaTo && item.ctaLabel && (
                  <div className="pt-1">
                    <Button to={item.ctaTo} variant="outline" size="sm">
                      {item.ctaLabel} <ArrowRight className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                )}
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
