import { lazy, useState } from 'react';
import { MapPin, CheckCircle2, ArrowRight, Globe } from 'lucide-react';
import { INDIA_CITY_NODES, LIVE_PROJECT_TRACKS } from '../data/partnerships';
import { Badge, Button, Card, Tilt3DCard } from '../components/ui';
import { Safe3DContainer } from '../components/three/Safe3DCanvas';
import { playClickTone } from '../utils/audio';

const IndiaCampusMap3D = lazy(() => import('../components/three/IndiaCampusMap3D'));

export function LiveProjectsPage() {
  const [selectedKey, setSelectedKey] = useState(LIVE_PROJECT_TRACKS[0].key);
  const activeTrack = LIVE_PROJECT_TRACKS.find((t) => t.key === selectedKey) || LIVE_PROJECT_TRACKS[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="space-y-3 max-w-3xl">
          <div className="flex flex-wrap gap-2">
            <Badge tone="emerald">Live Projects &amp; Real-World Execution • Module 3</Badge>
            <Badge tone="cyan">🇮🇳 Pan-India Reach (45+ Cities)</Badge>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-[var(--text-primary)]">
            HANDS-ON LIVE PROJECTS BEYOND TEXTBOOKS
          </h1>
          <p className="text-sm sm:text-base text-[var(--text-secondary)]">
            Our vetted Pan-India cohorts of multidisciplinary student leaders execute structured on-ground field audits, market research, campus activations, and corporate competitions across 45+ cities.
          </p>
        </div>

        <Button to="/partner?type=live-project" size="lg">
          Commission a Live Project <ArrowRight className="w-4 h-4" />
        </Button>
      </div>

      {/* Interactive 3D Map + Active Track Spotlight */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <Card className="lg:col-span-5 p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-400">
                Interactive 3D Execution Network
              </span>
              <h2 className="text-lg font-extrabold text-[var(--text-primary)]">Pan-India City Hubs</h2>
            </div>
            <Globe className="w-5 h-5 text-cyan-400" />
          </div>

          <Safe3DContainer
            fallback={
              <div className="h-[260px] rounded-2xl bg-slate-950/80 flex items-center justify-center text-xs text-slate-300">
                Pan-India Hub Network (45+ Campuses)
              </div>
            }
          >
            <IndiaCampusMap3D activeCities={activeTrack.activeCities} />
          </Safe3DContainer>

          <div className="flex flex-wrap gap-1.5">
            {INDIA_CITY_NODES.map((city) => {
              const isActive = activeTrack.activeCities.includes(city.id);
              return (
                <span
                  key={city.id}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold border transition-all ${
                    isActive
                      ? 'bg-emerald-500/15 border-emerald-400/45 text-emerald-300'
                      : 'bg-[var(--bg-subtle)] border-[var(--border-subtle)] text-[var(--text-muted)]'
                  }`}
                >
                  <MapPin className="w-3 h-3" />
                  {city.name}
                </span>
              );
            })}
          </div>
        </Card>

        {/* Track Spotlight */}
        <Card className="lg:col-span-7 p-6 sm:p-8 space-y-6 bg-gradient-to-br from-emerald-500/10 via-[var(--bg-glass)] to-violet-500/10">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Badge tone="emerald">{activeTrack.status}</Badge>
            <span className="text-xs font-semibold text-cyan-400">{activeTrack.cohort}</span>
          </div>

          <div className="flex items-start gap-4">
            <span className="w-14 h-14 rounded-2xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)] flex items-center justify-center text-3xl shrink-0">
              {activeTrack.icon}
            </span>
            <div>
              <h2 className="text-2xl sm:text-3xl font-black text-[var(--text-primary)]">{activeTrack.title}</h2>
              <p className="text-sm sm:text-base text-[var(--text-secondary)] mt-2 leading-relaxed">
                {activeTrack.desc}
              </p>
            </div>
          </div>

          <div className="space-y-2.5 pt-2 border-t border-[var(--border-subtle)]">
            <p className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
              Key Deliverables &amp; Execution Standard
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {activeTrack.deliverables.map((d) => (
                <div
                  key={d}
                  className="p-3 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)] flex items-start gap-2 text-xs text-[var(--text-primary)] font-medium"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{d}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <Button to={`/partner?type=live-project&track=${activeTrack.key}`}>
              Explore {activeTrack.title} Collaboration <ArrowRight className="w-4 h-4" />
            </Button>
            <Button to="/impact" variant="outline">
              View Impact &amp; Brand Report
            </Button>
          </div>
        </Card>
      </div>

      {/* 6 Clickable Tracks */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-extrabold text-[var(--text-primary)]">
            Past &amp; Active Live Project Tracks
          </h2>
          <span className="text-xs text-[var(--text-muted)]">Click any track to preview cities &amp; scope</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {LIVE_PROJECT_TRACKS.map((track) => {
            const selected = track.key === selectedKey;
            return (
              <Tilt3DCard
                key={track.key}
                onClick={() => {
                  setSelectedKey(track.key);
                  playClickTone();
                }}
                className={`p-5 transition-all ${
                  selected ? 'ring-2 ring-emerald-400 bg-emerald-500/10' : ''
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="text-3xl">{track.icon}</span>
                  <Badge tone={selected ? 'emerald' : 'neutral'}>
                    {track.status.includes('Past') ? 'Past Live Project' : 'Pan-India Track'}
                  </Badge>
                </div>
                <h3 className="text-lg font-bold text-[var(--text-primary)] mt-3">{track.title}</h3>
                <p className="text-xs text-[var(--text-secondary)] mt-1">{track.shortDesc}</p>
              </Tilt3DCard>
            );
          })}
        </div>
      </div>
    </div>
  );
}
