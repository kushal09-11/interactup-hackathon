import React, { useState } from 'react';
import { Rocket, Users, Send, Sparkles } from 'lucide-react';
import { INITIAL_STARTUPS, type StartupListing } from '../data/community';
import { Badge, Button, Card, Tilt3DCard } from '../components/ui';
import { MOLTEN_TILES } from '../components/motion/MoltenInk';
import { useToast } from '../context/ToastContext';
import { EXTERNAL_LINKS } from '../data/home';

const PITCH_KEY = 'interactup_startup_pitches';

export function StartupLabPage() {
  const { pushToast } = useToast();
  const [startups, setStartups] = useState<StartupListing[]>(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(PITCH_KEY) || '[]') as StartupListing[];
      return [...saved, ...INITIAL_STARTUPS];
    } catch {
      return INITIAL_STARTUPS;
    }
  });
  const [name, setName] = useState('');
  const [domain, setDomain] = useState('');
  const [founder, setFounder] = useState('');
  const [seeking, setSeeking] = useState('');
  const [pitch, setPitch] = useState('');
  const [stage, setStage] = useState<StartupListing['stage']>('Idea');

  const submitPitch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !pitch.trim()) {
      pushToast('Please enter a startup name and short pitch.', 'error');
      return;
    }
    const entry: StartupListing = {
      id: `st-${Date.now()}`,
      name: name.trim(),
      domain: domain.trim() || 'General',
      founder: founder.trim() || 'Community Builder',
      seeking: seeking.trim() || 'Co-founder / Beta Testers',
      pitch: pitch.trim(),
      stage,
      tile: MOLTEN_TILES[startups.length % MOLTEN_TILES.length],
    };
    const next = [entry, ...startups];
    setStartups(next);
    try {
      const customOnly = next.filter((s) => !INITIAL_STARTUPS.some((i) => i.id === s.id));
      localStorage.setItem(PITCH_KEY, JSON.stringify(customOnly));
    } catch {
      // ignore
    }
    setName('');
    setDomain('');
    setFounder('');
    setSeeking('');
    setPitch('');
    pushToast(`${entry.name} added to the Blueprint Syndicate board!`, 'success');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-3 max-w-3xl">
          <Badge tone="emerald">Startup Lab &amp; Blueprint Syndicate</Badge>
          <h1 className="text-4xl sm:text-6xl font-extrabold uppercase tracking-[-0.04em] leading-[0.94] text-[var(--text-primary)]">
            Test MVPs globally. Find co-founders.
          </h1>
          <p className="text-sm sm:text-base font-medium text-[var(--text-secondary)]">
            A live testing ground where student builders pitch raw ideas, recruit execution squads, and validate products across 45+ campuses.
          </p>
        </div>
        <Button href={EXTERNAL_LINKS.blueprintForm} target="_blank" rel="noopener noreferrer" variant="secondary">
          <Sparkles className="w-4 h-4" /> Official Syndicate Form
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
          {startups.map((s) => (
            <Tilt3DCard key={s.id} glowColor={`${s.tile}77`} className="p-6 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="w-10 h-10 rounded-xl border-[1.5px] border-[#0d0d0d] flex items-center justify-center text-[#0d0d0d] shadow-[2px_2px_0px_#0d0d0d]"
                    style={{ backgroundColor: s.tile }}
                  >
                    <Rocket className="w-5 h-5" />
                  </span>
                  <Badge tone={s.stage === 'Early Traction' ? 'emerald' : s.stage === 'MVP' ? 'cyan' : 'amber'}>
                    {s.stage}
                  </Badge>
                </div>
                <div>
                  <p className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                    {s.domain}
                  </p>
                  <h2 className="text-xl font-extrabold text-[var(--text-primary)]">{s.name}</h2>
                </div>
                <p className="text-xs font-medium text-[var(--text-secondary)] leading-relaxed">{s.pitch}</p>
              </div>
              <div className="pt-3 border-t-[1.5px] border-[var(--border-subtle)] space-y-1 text-[11px] font-bold">
                <p className="text-[var(--text-primary)] inline-flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5" /> Seeking: {s.seeking}
                </p>
                <p className="text-[var(--text-muted)]">By {s.founder}</p>
              </div>
            </Tilt3DCard>
          ))}
        </div>

        <Card className="lg:col-span-5 p-6 h-fit">
          <h2 className="text-xl font-extrabold uppercase tracking-tight text-[var(--text-primary)]">
            Submit a Pitch Card
          </h2>
          <p className="text-xs text-[var(--text-muted)] mt-1 mb-5">
            Posts live to your local Blueprint Syndicate board (and viewable inside Admin Console).
          </p>
          <form onSubmit={submitPitch} className="space-y-3.5">
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Startup / Project Name *"
              className="w-full px-4 py-2.5 rounded-xl border-[1.5px] border-[var(--ink-border)] bg-[var(--bg-elevated)] text-sm font-medium text-[var(--text-primary)] focus:outline-none"
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                value={domain}
                onChange={(e) => setDomain(e.target.value)}
                placeholder="Domain (e.g. FinTech)"
                className="w-full px-3.5 py-2.5 rounded-xl border-[1.5px] border-[var(--ink-border)] bg-[var(--bg-elevated)] text-sm font-medium text-[var(--text-primary)] focus:outline-none"
              />
              <select
                value={stage}
                onChange={(e) => setStage(e.target.value as StartupListing['stage'])}
                className="w-full px-3.5 py-2.5 rounded-xl border-[1.5px] border-[var(--ink-border)] bg-[var(--bg-elevated)] text-sm font-semibold text-[var(--text-primary)] focus:outline-none"
              >
                <option value="Idea">Idea</option>
                <option value="MVP">MVP</option>
                <option value="Early Traction">Early Traction</option>
              </select>
            </div>
            <input
              type="text"
              value={founder}
              onChange={(e) => setFounder(e.target.value)}
              placeholder="Your Name / Campus"
              className="w-full px-4 py-2.5 rounded-xl border-[1.5px] border-[var(--ink-border)] bg-[var(--bg-elevated)] text-sm font-medium text-[var(--text-primary)] focus:outline-none"
            />
            <input
              type="text"
              value={seeking}
              onChange={(e) => setSeeking(e.target.value)}
              placeholder="Looking for (e.g. Designer, GTM, Testers)"
              className="w-full px-4 py-2.5 rounded-xl border-[1.5px] border-[var(--ink-border)] bg-[var(--bg-elevated)] text-sm font-medium text-[var(--text-primary)] focus:outline-none"
            />
            <textarea
              rows={3}
              value={pitch}
              onChange={(e) => setPitch(e.target.value)}
              placeholder="One-line problem & solution pitch *"
              className="w-full px-4 py-2.5 rounded-xl border-[1.5px] border-[var(--ink-border)] bg-[var(--bg-elevated)] text-sm font-medium text-[var(--text-primary)] focus:outline-none resize-none"
            />
            <Button type="submit" className="w-full">
              <Send className="w-4 h-4" /> Publish Pitch Card
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
}
