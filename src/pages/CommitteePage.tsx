import { useMemo, useState } from 'react';
import { MapPin } from 'lucide-react';
import { COMMITTEE_MEMBERS } from '../data/community';
import { Badge, Button, Chip, Tilt3DCard } from '../components/ui';
import { EXTERNAL_LINKS } from '../data/home';

const TENURES = ['All', '2025–26', '2024–25'] as const;
const DEPTS = ['All', 'Core Leadership', 'Programs & Speaking', 'Corporate & Projects', 'Tech & Growth'] as const;

export function CommitteePage() {
  const [tenure, setTenure] = useState<(typeof TENURES)[number]>('2025–26');
  const [dept, setDept] = useState<(typeof DEPTS)[number]>('All');

  const members = useMemo(
    () =>
      COMMITTEE_MEMBERS.filter(
        (m) => (tenure === 'All' || m.tenure === tenure) && (dept === 'All' || m.department === dept)
      ),
    [tenure, dept]
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <div className="space-y-3 max-w-3xl">
        <Badge tone="violet">Core Committee &amp; Tenure Rosters</Badge>
        <h1 className="text-4xl sm:text-6xl font-extrabold uppercase tracking-[-0.04em] leading-[0.94] text-[var(--text-primary)]">
          The builders behind the stage.
        </h1>
        <p className="text-sm sm:text-base font-medium text-[var(--text-secondary)]">
          Student leaders, engineers, speakers, and project directors running 45+ campus chapters and global meets.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 sm:items-center justify-between">
        <div className="flex flex-wrap gap-2">
          {TENURES.map((t) => (
            <Chip key={t} active={tenure === t} onClick={() => setTenure(t)}>
              Tenure {t}
            </Chip>
          ))}
        </div>
        <div className="flex flex-wrap gap-1.5">
          {DEPTS.map((d) => (
            <Chip key={d} active={dept === d} onClick={() => setDept(d)}>
              {d}
            </Chip>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {members.map((m) => (
          <Tilt3DCard key={m.id} glowColor={`${m.tile}80`} className="p-6 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div
                className="w-16 h-16 rounded-2xl border-[1.5px] border-[#0d0d0d] flex items-center justify-center font-heading font-black text-2xl text-[#0d0d0d] shadow-[4px_4px_0px_#0d0d0d]"
                style={{
                  background: `radial-gradient(circle at 28% 25%, rgba(255,255,255,0.6), ${m.tile} 72%)`,
                }}
              >
                {m.initials}
              </div>
              <Badge tone="neutral">{m.tenure}</Badge>
            </div>
            <div>
              <h2 className="text-xl font-extrabold text-[var(--text-primary)]">{m.name}</h2>
              <p className="text-xs font-extrabold uppercase tracking-wider text-[var(--text-muted)] mt-0.5">
                {m.role}
              </p>
            </div>
            <p className="text-xs font-medium text-[var(--text-secondary)] leading-relaxed">{m.highlight}</p>
            <div className="flex items-center justify-between pt-3 border-t-[1.5px] border-[var(--border-subtle)] text-[11px] font-bold text-[var(--text-muted)]">
              <span className="inline-flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" /> {m.city}
              </span>
              <span>{m.department}</span>
            </div>
          </Tilt3DCard>
        ))}
      </div>

      <div className="rounded-3xl p-6 sm:p-8 border-[1.5px] border-[var(--ink-border)] bg-[#0d0d0d] text-[#f6d400] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-[8px_8px_0px_var(--ink-shadow)]">
        <div>
          <h3 className="text-xl font-extrabold uppercase tracking-tight">Lead a Chapter or Core Pod</h3>
          <p className="text-xs text-[#f1ecd0]/80 mt-1">Applications for Campus Leads &amp; Mentors open every quarter.</p>
        </div>
        <Button
          href={EXTERNAL_LINKS.whatsappCommunity}
          target="_blank"
          rel="noopener noreferrer"
          className="!bg-[#f6d400] !text-[#0d0d0d] !border-[#f6d400]"
        >
          Apply via Community
        </Button>
      </div>
    </div>
  );
}
