import { useState } from 'react';
import { Users, MapPin, ArrowRight, Info } from 'lucide-react';
import { COMMITTEE_MEMBERS, type CommitteeMember } from '../data/community';
import { Badge, Button, Card, Chip, Tabs, Tilt3DCard } from '../components/ui';

const WINGS: ('All' | CommitteeMember['wing'])[] = [
  'All',
  'National Core',
  'Speaking & Fluency',
  'Live Projects',
  'International',
  'Tech & Growth',
];

export function CommitteePage() {
  const [term, setTerm] = useState<'2026–27' | '2025–26'>('2026–27');
  const [wing, setWing] = useState<'All' | CommitteeMember['wing']>('All');

  const visible = COMMITTEE_MEMBERS.filter((m) => {
    const matchTerm = m.term === term;
    const matchWing = wing === 'All' || m.wing === wing;
    return matchTerm && matchWing;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="space-y-3 max-w-3xl">
          <Badge tone="violet">
            <Users className="w-3.5 h-3.5" /> Core Committee &amp; Leadership
          </Badge>
          <h1 className="text-3xl sm:text-5xl font-black text-[var(--text-primary)]">
            Tenure Rosters &amp; Wing Leads
          </h1>
          <p className="text-sm sm:text-base text-[var(--text-secondary)]">
            Organizing teams across Speaking &amp; Fluency, Pan-India Live Projects, International Delegations, and Chapter Partnerships.
          </p>
        </div>

        <Tabs
          tabs={[
            { id: '2026–27', label: '2026–27 Term' },
            { id: '2025–26', label: '2025–26 Alumni' },
          ]}
          activeId={term}
          onChange={setTerm}
        />
      </div>

      <div className="p-3.5 rounded-2xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)] flex items-start gap-2.5 text-xs text-[var(--text-muted)]">
        <Info className="w-4 h-4 text-violet-400 shrink-0 mt-0.5" />
        <span>
          Role placeholders are shown as clearly labeled <strong className="text-[var(--text-primary)]">Sample</strong> cards until verified committee names and opt-in photos are connected.
        </span>
      </div>

      <div className="flex flex-wrap gap-2">
        {WINGS.map((w) => (
          <Chip key={w} active={wing === w} onClick={() => setWing(w)}>
            {w}
          </Chip>
        ))}
      </div>

      {visible.length === 0 ? (
        <Card className="p-10 text-center space-y-3">
          <p className="text-base font-bold text-[var(--text-primary)]">No committee cards for that wing in {term}.</p>
          <Button variant="outline" onClick={() => setWing('All')}>
            Show All Wings
          </Button>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {visible.map((m) => (
            <Tilt3DCard key={m.id} maxTiltDeg={5} className="p-6 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="w-12 h-12 rounded-2xl bg-gradient-to-br from-violet-600 to-cyan-500 text-white font-black text-sm flex items-center justify-center shrink-0">
                      {m.initials}
                    </span>
                    <div>
                      <h2 className="text-base font-bold text-[var(--text-primary)]">{m.name}</h2>
                      <p className="text-xs font-semibold text-cyan-600 dark:text-cyan-400">{m.role}</p>
                    </div>
                  </div>
                  <Badge tone="neutral">Sample</Badge>
                </div>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">{m.bio}</p>
              </div>
              <div className="pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between text-xs text-[var(--text-muted)]">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5" /> {m.campus}
                </span>
                <span className="font-semibold text-[var(--text-secondary)]">{m.wing}</span>
              </div>
            </Tilt3DCard>
          ))}
        </div>
      )}

      <Card className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-extrabold text-[var(--text-primary)]">Want to lead a campus chapter or wing?</h2>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-1">
            Apply via the Blueprint Syndicate or launch an official InteractUp chapter on your campus.
          </p>
        </div>
        <Button to="/partner?type=college" className="shrink-0">
          Get Involved <ArrowRight className="w-4 h-4" />
        </Button>
      </Card>
    </div>
  );
}
