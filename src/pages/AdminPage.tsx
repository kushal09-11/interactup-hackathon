import { useState } from 'react';
import { ShieldCheck, Trash2, Plus, Info, Lock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import {
  INITIAL_ANNOUNCEMENTS,
  INITIAL_EVENTS,
  type AnnouncementItem,
  type CommunityEvent,
  type EventCategory,
} from '../data/community';
import { useToast } from '../context/ToastContext';
import { Badge, Button, Card, Input, Table, Tabs, Textarea } from '../components/ui';

const EVENTS_KEY = 'interactup_events_v1';
const ANNOUNCEMENTS_KEY = 'interactup_announcements_v1';
const INQUIRIES_KEY = 'interactup_inquiries_v1';

interface StoredInquiry {
  id: string;
  type: string;
  organisation: string;
  contactName: string;
  phone: string;
  cohortSize: string;
  createdAt: string;
}

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function AdminPage() {
  const { isAdmin } = useAuth();
  const { showToast } = useToast();
  const [tab, setTab] = useState<'inquiries' | 'events' | 'announcements'>('inquiries');

  const [inquiries, setInquiries] = useState<StoredInquiry[]>(() => readJson<StoredInquiry[]>(INQUIRIES_KEY, []));
  const [events, setEvents] = useState<CommunityEvent[]>(() => readJson<CommunityEvent[]>(EVENTS_KEY, INITIAL_EVENTS));
  const [announcements, setAnnouncements] = useState<AnnouncementItem[]>(() =>
    readJson<AnnouncementItem[]>(ANNOUNCEMENTS_KEY, INITIAL_ANNOUNCEMENTS)
  );

  // Quick Add Event state
  const [evTitle, setEvTitle] = useState('');
  const [evDate, setEvDate] = useState('2027-02-01');
  const [evCat, setEvCat] = useState<EventCategory>('speaking');
  const [evSummary, setEvSummary] = useState('');

  // Quick Add Announcement state
  const [annTitle, setAnnTitle] = useState('');
  const [annBody, setAnnBody] = useState('');

  const persist = (key: string, value: unknown) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore
    }
  };

  if (!isAdmin) {
    return (
      <div className="max-w-xl mx-auto px-4 sm:px-6 py-16">
        <Card className="p-8 text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/15 border border-amber-500/35 flex items-center justify-center mx-auto">
            <Lock className="w-6 h-6 text-amber-500" />
          </div>
          <Badge tone="amber">Admin Demo Session Required</Badge>
          <h1 className="text-2xl font-black text-[var(--text-primary)]">Master Admin Console</h1>
          <p className="text-sm text-[var(--text-secondary)]">
            Switch into the local Admin Demo session to preview Inquiry review, Event CRUD, and Announcement management.
          </p>
          <div className="flex justify-center gap-3 pt-2">
            <Button to="/login">Open Demo Sign-In</Button>
            <Button to="/" variant="outline">Back Home</Button>
          </div>
        </Card>
      </div>
    );
  }

  const addEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!evTitle.trim()) return;
    const item: CommunityEvent = {
      id: `evt-${Date.now()}`,
      title: evTitle.trim(),
      category: evCat,
      format: 'Online',
      dateIso: evDate,
      startTime: '18:00',
      durationMin: 60,
      audience: 'Community Members',
      summary: evSummary.trim() || 'Added via local Admin Console preview.',
      status: 'Upcoming',
      registerUrl: 'https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0',
    };
    const next = [item, ...events];
    setEvents(next);
    persist(EVENTS_KEY, next);
    setEvTitle('');
    setEvSummary('');
    showToast('Event added locally', 'Visible immediately on /events.', 'success');
  };

  const deleteEvent = (id: string) => {
    const next = events.filter((e) => e.id !== id);
    setEvents(next);
    persist(EVENTS_KEY, next);
  };

  const addAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!annTitle.trim() || !annBody.trim()) return;
    const item: AnnouncementItem = {
      id: `ann-${Date.now()}`,
      title: annTitle.trim(),
      category: 'Update',
      priority: 'normal',
      date: new Date().toLocaleDateString('en-IN', { month: 'short', year: 'numeric' }),
      body: annBody.trim(),
    };
    const next = [item, ...announcements];
    setAnnouncements(next);
    persist(ANNOUNCEMENTS_KEY, next);
    setAnnTitle('');
    setAnnBody('');
    showToast('Announcement posted locally', 'Visible immediately on /announcements.', 'success');
  };

  const deleteAnnouncement = (id: string) => {
    const next = announcements.filter((a) => a.id !== id);
    setAnnouncements(next);
    persist(ANNOUNCEMENTS_KEY, next);
  };

  const deleteInquiry = (id: string) => {
    const next = inquiries.filter((i) => i.id !== id);
    setInquiries(next);
    persist(INQUIRIES_KEY, next);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-2">
          <Badge tone="amber">
            <ShieldCheck className="w-3.5 h-3.5" /> Master Admin Console • Local Demo
          </Badge>
          <h1 className="text-3xl sm:text-4xl font-black text-[var(--text-primary)]">
            Operations &amp; Content Desk
          </h1>
        </div>
        <Button to="/portal" variant="outline" size="sm">Open Member Portal</Button>
      </div>

      <div className="p-3.5 rounded-2xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)] flex items-start gap-2.5 text-xs text-[var(--text-muted)]">
        <Info className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
        <span>
          All changes persist only in this browser&apos;s <code className="text-[var(--text-primary)]">localStorage</code>. Connect Firebase / Supabase later for multi-user cloud storage and real role-based access control.
        </span>
      </div>

      <Tabs
        tabs={[
          { id: 'inquiries', label: 'Partner Inquiries', badge: inquiries.length },
          { id: 'events', label: 'Manage Events', badge: events.length },
          { id: 'announcements', label: 'Announcements', badge: announcements.length },
        ]}
        activeId={tab}
        onChange={setTab}
      />

      {tab === 'inquiries' && (
        <Table
          emptyText="No partnership inquiries saved yet. Submit one in the /partner wizard to see it here."
          columns={[
            { key: 'id', header: 'ID', render: (r) => <span className="font-mono text-xs">{r.id}</span> },
            { key: 'org', header: 'Organisation', render: (r) => <span className="font-semibold text-[var(--text-primary)]">{r.organisation}</span> },
            { key: 'type', header: 'Path', render: (r) => r.type },
            { key: 'contact', header: 'Contact', render: (r) => `${r.contactName} (${r.phone})` },
            { key: 'scale', header: 'Scale', render: (r) => r.cohortSize },
            {
              key: 'actions',
              header: 'Action',
              render: (r) => (
                <button
                  type="button"
                  onClick={() => deleteInquiry(r.id)}
                  aria-label={`Delete inquiry ${r.id}`}
                  className="p-1.5 rounded-lg text-[var(--text-muted)] hover:text-rose-500 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              ),
            },
          ]}
          rows={inquiries}
        />
      )}

      {tab === 'events' && (
        <div className="space-y-6">
          <Card className="p-6">
            <form onSubmit={addEvent} className="grid grid-cols-1 md:grid-cols-12 gap-3.5 items-end">
              <div className="md:col-span-4">
                <Input id="ev-title" label="Event Title *" required value={evTitle} onChange={(e) => setEvTitle(e.target.value)} placeholder="e.g., Campus Debate Open" />
              </div>
              <div className="md:col-span-2">
                <Input id="ev-date" label="Date" type="date" value={evDate} onChange={(e) => setEvDate(e.target.value)} />
              </div>
              <div className="md:col-span-2 space-y-1.5">
                <label htmlFor="ev-cat" className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">Category</label>
                <select
                  id="ev-cat"
                  value={evCat}
                  onChange={(e) => setEvCat(e.target.value as EventCategory)}
                  className="w-full px-3 py-2.5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)]"
                >
                  <option value="speaking">Speaking</option>
                  <option value="debate">Debate</option>
                  <option value="global">Global</option>
                  <option value="workshop">Workshop</option>
                  <option value="startup">Startup</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <Input id="ev-summary" label="Summary" value={evSummary} onChange={(e) => setEvSummary(e.target.value)} placeholder="Short description" />
              </div>
              <div className="md:col-span-2">
                <Button type="submit" className="w-full">
                  <Plus className="w-4 h-4" /> Add Event
                </Button>
              </div>
            </form>
          </Card>

          <Table
            columns={[
              { key: 'title', header: 'Title', render: (r) => <span className="font-semibold text-[var(--text-primary)]">{r.title}</span> },
              { key: 'cat', header: 'Category', render: (r) => <Badge tone="cyan">{r.category}</Badge> },
              { key: 'date', header: 'Date', render: (r) => r.dateIso },
              { key: 'format', header: 'Format', render: (r) => r.format },
              {
                key: 'del',
                header: 'Delete',
                render: (r) => (
                  <button type="button" onClick={() => deleteEvent(r.id)} aria-label={`Delete ${r.title}`} className="p-1.5 text-[var(--text-muted)] hover:text-rose-500 cursor-pointer">
                    <Trash2 className="w-4 h-4" />
                  </button>
                ),
              },
            ]}
            rows={events}
          />
        </div>
      )}

      {tab === 'announcements' && (
        <div className="space-y-6">
          <Card className="p-6">
            <form onSubmit={addAnnouncement} className="space-y-4">
              <Input id="ann-title" label="Headline *" required value={annTitle} onChange={(e) => setAnnTitle(e.target.value)} placeholder="e.g., Spring Fluency Cohort Open" />
              <Textarea id="ann-body" label="Details *" rows={2} required value={annBody} onChange={(e) => setAnnBody(e.target.value)} placeholder="Share dates, eligibility or next step..." />
              <Button type="submit">
                <Plus className="w-4 h-4" /> Publish Locally
              </Button>
            </form>
          </Card>

          <div className="space-y-3">
            {announcements.map((a) => (
              <Card key={a.id} className="p-5 flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <Badge tone={a.priority === 'high' ? 'amber' : 'cyan'}>{a.category}</Badge>
                    <span className="text-xs text-[var(--text-muted)]">{a.date}</span>
                  </div>
                  <h3 className="text-base font-bold text-[var(--text-primary)]">{a.title}</h3>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)]">{a.body}</p>
                </div>
                <button type="button" onClick={() => deleteAnnouncement(a.id)} aria-label={`Delete ${a.title}`} className="p-2 text-[var(--text-muted)] hover:text-rose-500 cursor-pointer shrink-0">
                  <Trash2 className="w-4 h-4" />
                </button>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
