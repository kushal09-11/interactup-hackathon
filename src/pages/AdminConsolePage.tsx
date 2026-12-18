import React, { useState } from 'react';
import { ShieldCheck, Megaphone, Rocket, Users, Calendar } from 'lucide-react';
import { type AnnouncementItem, COMMUNITY_EVENTS, INITIAL_STARTUPS, type StartupListing } from '../data/community';
import { Badge, Button, Card } from '../components/ui';
import { useToast } from '../context/ToastContext';

const CUSTOM_ANN_KEY = 'interactup_custom_announcements';
const PITCH_KEY = 'interactup_startup_pitches';

export function AdminConsolePage() {
  const { pushToast } = useToast();
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [category, setCategory] = useState<AnnouncementItem['category']>('Batch Slot');

  const customPitches: StartupListing[] = (() => {
    try {
      return JSON.parse(localStorage.getItem(PITCH_KEY) || '[]');
    } catch {
      return [];
    }
  })();

  const publishAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !body.trim()) {
      pushToast('Title and body are required.', 'error');
      return;
    }
    const item: AnnouncementItem = {
      id: `ann-${Date.now()}`,
      title: title.trim(),
      body: body.trim(),
      category,
      date: 'Just now',
      pinned: true,
      actionLabel: 'Explore Events',
      actionUrl: '/events',
      accent: 'rose',
    };
    try {
      const existing = JSON.parse(localStorage.getItem(CUSTOM_ANN_KEY) || '[]') as AnnouncementItem[];
      localStorage.setItem(CUSTOM_ANN_KEY, JSON.stringify([item, ...existing]));
    } catch {
      // ignore
    }
    setTitle('');
    setBody('');
    pushToast('Published live to /announcements!', 'success');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <div className="space-y-3">
        <Badge tone="rose">
          <ShieldCheck className="w-3.5 h-3.5" /> Master Admin Console &bull; Local Preview
        </Badge>
        <h1 className="text-4xl sm:text-6xl font-extrabold uppercase tracking-[-0.04em] leading-[0.94] text-[var(--text-primary)]">
          Ecosystem command desk.
        </h1>
        <p className="text-sm font-medium text-[var(--text-secondary)]">
          Changes persist in browser localStorage so you can test publishing announcements and reviewing startup pitches without backend keys.
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Members', val: '6,000+', icon: Users, col: '#f6d400' },
          { label: 'Live Events', val: String(COMMUNITY_EVENTS.length), icon: Calendar, col: '#3fe0c5' },
          { label: 'Pitch Queue', val: String(customPitches.length + INITIAL_STARTUPS.length), icon: Rocket, col: '#9ff27a' },
          { label: 'Active Chapters', val: '45+', icon: Megaphone, col: '#c9a7ff' },
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label} className="p-5 flex items-center gap-3.5">
              <span
                className="p-3 rounded-2xl border-[1.5px] border-[#0d0d0d] text-[#0d0d0d]"
                style={{ backgroundColor: stat.col }}
              >
                <Icon className="w-5 h-5" />
              </span>
              <div>
                <p className="text-[10px] font-extrabold uppercase tracking-wider text-[var(--text-muted)]">{stat.label}</p>
                <p className="text-xl font-black text-[var(--text-primary)]">{stat.val}</p>
              </div>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <Card className="lg:col-span-6 p-6">
          <h2 className="text-xl font-extrabold uppercase tracking-tight text-[var(--text-primary)] mb-4">
            Publish Announcement
          </h2>
          <form onSubmit={publishAnnouncement} className="space-y-3.5">
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Headline (e.g. Batch #49 Now Open)"
              className="w-full px-4 py-2.5 rounded-xl border-[1.5px] border-[var(--ink-border)] bg-[var(--bg-elevated)] text-sm font-medium text-[var(--text-primary)] focus:outline-none"
            />
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as AnnouncementItem['category'])}
              className="w-full px-4 py-2.5 rounded-xl border-[1.5px] border-[var(--ink-border)] bg-[var(--bg-elevated)] text-sm font-semibold text-[var(--text-primary)] focus:outline-none"
            >
              <option value="Batch Slot">Batch Slot</option>
              <option value="City Meetup">City Meetup</option>
              <option value="Competition">Competition</option>
              <option value="Partnership">Partnership</option>
            </select>
            <textarea
              rows={3}
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Write the announcement details..."
              className="w-full px-4 py-2.5 rounded-xl border-[1.5px] border-[var(--ink-border)] bg-[var(--bg-elevated)] text-sm font-medium text-[var(--text-primary)] focus:outline-none resize-none"
            />
            <div className="flex gap-2">
              <Button type="submit" className="flex-1">Publish Live</Button>
              <Button to="/announcements" variant="outline">View Board</Button>
            </div>
          </form>
        </Card>

        <Card className="lg:col-span-6 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-extrabold uppercase tracking-tight text-[var(--text-primary)]">
              Startup Pitch Queue
            </h2>
            <Button to="/startup" size="sm" variant="outline">Open Lab</Button>
          </div>
          <div className="space-y-2.5">
            {[...customPitches, ...INITIAL_STARTUPS].slice(0, 5).map((p) => (
              <div
                key={p.id}
                className="p-3.5 rounded-2xl border-[1.5px] border-[var(--ink-border)]/40 bg-[var(--bg-subtle)] flex items-center justify-between gap-3"
              >
                <div>
                  <p className="text-sm font-extrabold text-[var(--text-primary)]">{p.name}</p>
                  <p className="text-xs text-[var(--text-muted)] line-clamp-1">{'pitch' in p ? p.pitch : 'tagline' in p ? p.tagline : ''}</p>
                </div>
                <Badge tone="emerald">{p.stage}</Badge>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
