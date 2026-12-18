import { useMemo, useState } from 'react';
import { Calendar, Clock, Globe2, Share2, Download, ArrowUpRight, Search, Info } from 'lucide-react';
import { INITIAL_EVENTS, type CommunityEvent, type EventCategory } from '../data/community';
import { downloadEventIcs } from '../utils/ics';
import { useToast } from '../context/ToastContext';
import { Badge, Button, Card, Chip } from '../components/ui';

const EVENTS_STORAGE_KEY = 'interactup_events_v1';

const CATEGORY_FILTERS: { id: 'all' | EventCategory; label: string }[] = [
  { id: 'all', label: 'All Events' },
  { id: 'speaking', label: 'Speaking' },
  { id: 'debate', label: 'Debates' },
  { id: 'global', label: 'Global' },
  { id: 'workshop', label: 'Workshops' },
  { id: 'startup', label: 'Startups' },
];

const CATEGORY_TONE: Record<EventCategory, 'violet' | 'cyan' | 'emerald' | 'amber' | 'rose'> = {
  speaking: 'violet',
  debate: 'rose',
  global: 'cyan',
  workshop: 'amber',
  startup: 'emerald',
};

function loadEvents(): CommunityEvent[] {
  try {
    const raw = localStorage.getItem(EVENTS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as CommunityEvent[];
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {
    // Ignore storage error
  }
  return INITIAL_EVENTS;
}

export function EventsPage() {
  const { showToast } = useToast();
  const [events] = useState<CommunityEvent[]>(loadEvents);
  const [category, setCategory] = useState<'all' | EventCategory>('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return events.filter((e) => {
      const matchCat = category === 'all' || e.category === category;
      const matchQ =
        !q ||
        e.title.toLowerCase().includes(q) ||
        e.summary.toLowerCase().includes(q) ||
        e.audience.toLowerCase().includes(q) ||
        e.format.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [events, category, query]);

  const handleShare = async (ev: CommunityEvent) => {
    const text = `${ev.title} (${ev.dateIso} • ${ev.startTime} IST, ${ev.format}) — InteractUp Community`;
    try {
      if (navigator.share) {
        await navigator.share({ title: ev.title, text });
      } else {
        await navigator.clipboard.writeText(text);
        showToast('Event details copied', 'Share link text copied to clipboard.', 'success');
      }
    } catch {
      // User dismissed share sheet
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="space-y-3 max-w-3xl">
          <Badge tone="cyan">Events &amp; Showcases</Badge>
          <h1 className="text-3xl sm:text-5xl font-black text-[var(--text-primary)]">
            Upcoming Sessions &amp; Showcases
          </h1>
          <p className="text-sm sm:text-base text-[var(--text-secondary)]">
            Explore weekly Fluency Micro-Batches, Turncoat debates, global monthly meets, Mind Nutrients sprints, and university immersion windows. Add any session straight to your calendar.
          </p>
        </div>

        <div className="relative w-full lg:w-80">
          <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            aria-label="Search events"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search events, formats, audiences..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[var(--bg-glass)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:ring-2 focus:ring-cyan-400/50"
          />
        </div>
      </div>

      <div className="p-3.5 rounded-2xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)] flex items-start gap-2.5 text-xs text-[var(--text-muted)]">
        <Info className="w-4 h-4 text-cyan-500 shrink-0 mt-0.5" />
        <span>
          Displayed timings represent sample recurring schedules for preview (admins can edit events locally in <strong className="text-[var(--text-primary)]">/admin</strong>). Confirm final live room links inside the official WhatsApp community.
        </span>
      </div>

      <div className="flex flex-wrap gap-2">
        {CATEGORY_FILTERS.map((f) => (
          <Chip key={f.id} active={category === f.id} onClick={() => setCategory(f.id)}>
            {f.label}
          </Chip>
        ))}
      </div>

      {filtered.length === 0 ? (
        <Card className="p-10 text-center space-y-3">
          <p className="text-base font-bold text-[var(--text-primary)]">No events matched your filters.</p>
          <Button variant="outline" onClick={() => { setCategory('all'); setQuery(''); }}>
            Reset Filters
          </Button>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((ev) => {
            const isInternal = ev.registerUrl.startsWith('/');
            return (
              <Card key={ev.id} hover className="flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Badge tone={CATEGORY_TONE[ev.category]}>{ev.category}</Badge>
                    <span className="text-[11px] font-semibold text-[var(--text-muted)]">{ev.status}</span>
                  </div>
                  <h2 className="text-lg font-extrabold text-[var(--text-primary)] leading-snug">{ev.title}</h2>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">{ev.summary}</p>
                  <div className="space-y-1.5 pt-1 text-xs text-[var(--text-muted)]">
                    <p className="inline-flex items-center gap-2 mr-4">
                      <Calendar className="w-3.5 h-3.5 text-cyan-500" />
                      {ev.dateIso}
                    </p>
                    <p className="inline-flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 text-violet-500" />
                      {ev.startTime} IST ({ev.durationMin}m)
                    </p>
                    <p className="flex items-center gap-2">
                      <Globe2 className="w-3.5 h-3.5 text-emerald-500" />
                      {ev.format} • {ev.audience}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-4 border-t border-[var(--border-subtle)]">
                  <div className="flex gap-1.5">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        downloadEventIcs(ev);
                        showToast('Calendar file ready', `Downloaded ${ev.id}.ics`, 'success');
                      }}
                    >
                      <Download className="w-3.5 h-3.5" /> .ics
                    </Button>
                    <Button variant="ghost" size="sm" aria-label={`Share ${ev.title}`} onClick={() => handleShare(ev)}>
                      <Share2 className="w-3.5 h-3.5" />
                    </Button>
                  </div>

                  {isInternal ? (
                    <Button to={ev.registerUrl} size="sm">
                      Details <ArrowUpRight className="w-3.5 h-3.5" />
                    </Button>
                  ) : (
                    <Button href={ev.registerUrl} target="_blank" rel="noopener noreferrer" size="sm">
                      Join / RSVP <ArrowUpRight className="w-3.5 h-3.5" />
                    </Button>
                  )}
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
