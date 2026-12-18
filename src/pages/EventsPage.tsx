import { useEffect, useMemo, useState } from 'react';
import { CalendarPlus, Clock, MapPin, Users, CheckCircle2, ArrowUpRight } from 'lucide-react';
import { COMMUNITY_EVENTS, type CommunityEvent } from '../data/community';
import { Badge, Button, Card, Chip, Tilt3DCard } from '../components/ui';
import { useToast } from '../context/ToastContext';

const RSVP_KEY = 'interactup_event_rsvps';
const CATEGORIES = ['All', 'Competition', 'Speaking Jam', 'Immersion', 'Startup'] as const;

function downloadIcs(evt: CommunityEvent) {
  const start = new Date(evt.isoDate);
  const end = new Date(start.getTime() + 90 * 60 * 1000);
  const fmt = (d: Date) => d.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//InteractUp//Events//EN',
    'BEGIN:VEVENT',
    `UID:${evt.id}@interactup.in`,
    `DTSTART:${fmt(start)}`,
    `DTEND:${fmt(end)}`,
    `SUMMARY:${evt.title}`,
    `DESCRIPTION:${evt.description}`,
    `LOCATION:${evt.mode}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${evt.id}.ics`;
  a.click();
  URL.revokeObjectURL(url);
}

export function EventsPage() {
  const { pushToast } = useToast();
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>('All');
  const [now, setNow] = useState(Date.now());
  const [rsvps, setRsvps] = useState<string[]>(() => {
    try {
      return JSON.parse(localStorage.getItem(RSVP_KEY) || '[]');
    } catch {
      return [];
    }
  });

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 60000);
    return () => window.clearInterval(id);
  }, []);

  const filtered = useMemo(
    () => (filter === 'All' ? COMMUNITY_EVENTS : COMMUNITY_EVENTS.filter((e) => e.category === filter)),
    [filter]
  );

  const toggleRsvp = (evt: CommunityEvent) => {
    setRsvps((prev) => {
      const exists = prev.includes(evt.id);
      const next = exists ? prev.filter((id) => id !== evt.id) : [...prev, evt.id];
      try {
        localStorage.setItem(RSVP_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      pushToast(exists ? `RSVP removed for ${evt.title}` : `Spot reserved for ${evt.title}!`, 'success');
      return next;
    });
  };

  const getCountdown = (iso: string) => {
    const diff = new Date(iso).getTime() - now;
    if (diff <= 0) return 'Ended';
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hrs = Math.floor((diff / (1000 * 60 * 60)) % 24);
    return days > 0 ? `${days}d ${hrs}h left` : `${hrs}h left`;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <div className="space-y-3 max-w-3xl">
        <Badge tone="rose">Events &amp; Showcases &bull; www.interactup.in</Badge>
        <h1 className="text-4xl sm:text-6xl font-extrabold uppercase tracking-[-0.04em] leading-[0.94] text-[var(--text-primary)]">
          Live stages, battles &amp; national sprints.
        </h1>
        <p className="text-sm sm:text-base font-medium text-[var(--text-secondary)]">
          RSVP locally, export any event straight to your calendar (`.ics`), or jump into live rooms across time zones.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((c) => (
          <Chip key={c} active={filter === c} onClick={() => setFilter(c)}>
            {c}
          </Chip>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((evt) => {
          const isGoing = rsvps.includes(evt.id);
          const isDone = evt.status === 'Completed';
          const isExternal = evt.ctaUrl.startsWith('http');
          return (
            <Tilt3DCard key={evt.id} glowColor={`${evt.tile}77`} className="p-6 flex flex-col justify-between space-y-5">
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-2">
                  <span
                    className="w-12 h-12 rounded-2xl border-[1.5px] border-[#0d0d0d] flex items-center justify-center text-2xl shadow-[4px_4px_0px_#0d0d0d]"
                    style={{ backgroundColor: evt.tile }}
                  >
                    {evt.icon}
                  </span>
                  <div className="flex flex-col items-end gap-1">
                    <Badge tone={evt.status === 'Filling Fast' ? 'rose' : isDone ? 'neutral' : 'emerald'}>
                      {evt.status}
                    </Badge>
                    {!isDone && (
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-[var(--text-muted)] inline-flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {getCountdown(evt.isoDate)}
                      </span>
                    )}
                  </div>
                </div>

                <div>
                  <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-[var(--text-muted)]">
                    {evt.category}
                  </p>
                  <h2 className="text-xl font-extrabold text-[var(--text-primary)] leading-snug mt-0.5">
                    {evt.title}
                  </h2>
                  <p className="text-xs font-bold text-[var(--text-primary)]/80 mt-1">{evt.tagline}</p>
                </div>

                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">{evt.description}</p>

                <div className="space-y-1.5 text-xs font-semibold text-[var(--text-muted)] pt-2 border-t-[1.5px] border-[var(--border-subtle)]">
                  <div className="flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5" /> {evt.date}
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5" /> {evt.mode}
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="w-3.5 h-3.5" /> {evt.spots}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 pt-2">
                {!isDone && (
                  <Button
                    size="sm"
                    variant={isGoing ? 'secondary' : 'primary'}
                    onClick={() => toggleRsvp(evt)}
                    className="flex-1"
                  >
                    {isGoing ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" /> Reserved
                      </>
                    ) : (
                      'RSVP Now'
                    )}
                  </Button>
                )}
                {!isDone && (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      downloadIcs(evt);
                      pushToast('Calendar (.ics) file downloaded', 'info');
                    }}
                    title="Add to Calendar (.ics)"
                  >
                    <CalendarPlus className="w-3.5 h-3.5" /> .ics
                  </Button>
                )}
                {isExternal ? (
                  <Button size="sm" variant="outline" href={evt.ctaUrl} target="_blank" rel="noopener noreferrer">
                    Join <ArrowUpRight className="w-3.5 h-3.5" />
                  </Button>
                ) : (
                  <Button size="sm" variant="outline" to={evt.ctaUrl}>
                    Open <ArrowUpRight className="w-3.5 h-3.5" />
                  </Button>
                )}
              </div>
            </Tilt3DCard>
          );
        })}
      </div>

      <Card className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <p className="text-sm font-extrabold text-[var(--text-primary)]">Want to host an InteractUp event on your campus?</p>
          <p className="text-xs text-[var(--text-muted)]">Collaborate on competitions, mock presses, or New Delhi Immersion cohorts.</p>
        </div>
        <Button to="/partner">Start Partnership Wizard</Button>
      </Card>
    </div>
  );
}
