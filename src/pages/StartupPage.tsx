import { useState } from 'react';
import { Rocket, Plus, MessageCircle, Info } from 'lucide-react';
import { INITIAL_STARTUPS, type StartupPitch } from '../data/community';
import { useToast } from '../context/ToastContext';
import { Badge, Button, Card, Chip, Input, Modal, Textarea } from '../components/ui';

const STARTUPS_KEY = 'interactup_startups_v1';

function loadStartups(): StartupPitch[] {
  try {
    const raw = localStorage.getItem(STARTUPS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as StartupPitch[];
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {
    // Ignore
  }
  return INITIAL_STARTUPS;
}

export function StartupPage() {
  const { showToast } = useToast();
  const [startups, setStartups] = useState<StartupPitch[]>(loadStartups);
  const [stageFilter, setStageFilter] = useState<'All' | StartupPitch['stage']>('All');
  const [modalOpen, setModalOpen] = useState(false);

  const [name, setName] = useState('');
  const [domain, setDomain] = useState('');
  const [stage, setStage] = useState<StartupPitch['stage']>('Idea');
  const [campus, setCampus] = useState('');
  const [founder, setFounder] = useState('');
  const [lookingFor, setLookingFor] = useState('');
  const [tagline, setTagline] = useState('');
  const [error, setError] = useState('');

  const filtered = stageFilter === 'All' ? startups : startups.filter((s) => s.stage === stageFilter);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !tagline.trim() || !founder.trim()) {
      setError('Please enter startup name, founder name, and a short pitch.');
      return;
    }
    const next: StartupPitch = {
      id: `stp-${Date.now()}`,
      name: name.trim(),
      domain: domain.trim() || 'General',
      stage,
      campus: campus.trim() || 'Online / Pan-India',
      founder: founder.trim(),
      tagline: tagline.trim(),
      lookingFor: lookingFor
        .split(',')
        .map((x) => x.trim())
        .filter(Boolean),
      createdAt: new Date().toISOString().slice(0, 10),
    };
    const updated = [next, ...startups];
    setStartups(updated);
    try {
      localStorage.setItem(STARTUPS_KEY, JSON.stringify(updated));
    } catch {
      // Ignore
    }
    setModalOpen(false);
    setName(''); setDomain(''); setCampus(''); setFounder(''); setLookingFor(''); setTagline(''); setError('');
    showToast('Pitch saved locally', 'Your startup card is now visible in this browser.', 'success');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="space-y-3 max-w-3xl">
          <Badge tone="emerald">
            <Rocket className="w-3.5 h-3.5" /> Startup Launchpad
          </Badge>
          <h1 className="text-3xl sm:text-5xl font-black text-[var(--text-primary)]">
            Co-Founder Board &amp; MVP Testing Ground
          </h1>
          <p className="text-sm sm:text-base text-[var(--text-secondary)]">
            Share early-stage ideas, find complementary student builders, and test MVPs with zero-ego feedback across campuses.
          </p>
        </div>

        <Button size="lg" onClick={() => setModalOpen(true)}>
          <Plus className="w-4 h-4" /> Submit Pitch Card
        </Button>
      </div>

      <div className="p-3.5 rounded-2xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)] flex items-start gap-2.5 text-xs text-[var(--text-muted)]">
        <Info className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
        <span>
          Sample pitches are labeled below. New submissions are stored locally in your browser (<code className="text-[var(--text-primary)]">localStorage</code>) until a shared backend database is connected.
        </span>
      </div>

      <div className="flex flex-wrap gap-2">
        {(['All', 'Idea', 'MVP', 'Early Traction'] as const).map((s) => (
          <Chip key={s} active={stageFilter === s} onClick={() => setStageFilter(s)}>
            {s}
          </Chip>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((s) => {
          const waMsg = encodeURIComponent(`Hi InteractUp team! I'd love to connect with the founder of ${s.name} on Startup Launchpad.`);
          return (
            <Card key={s.id} hover className="flex flex-col justify-between space-y-5">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge tone={s.stage === 'Early Traction' ? 'emerald' : s.stage === 'MVP' ? 'cyan' : 'violet'}>
                    {s.stage}
                  </Badge>
                  <span className="text-[11px] font-semibold text-[var(--text-muted)]">{s.domain}</span>
                </div>
                <h2 className="text-xl font-extrabold text-[var(--text-primary)]">{s.name}</h2>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">{s.tagline}</p>

                {s.lookingFor.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {s.lookingFor.map((role) => (
                      <span
                        key={role}
                        className="px-2.5 py-1 rounded-lg bg-[var(--bg-subtle)] text-[11px] font-semibold text-[var(--text-secondary)]"
                      >
                        Needs: {role}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between gap-3">
                <div className="text-xs text-[var(--text-muted)]">
                  <p className="font-semibold text-[var(--text-primary)]">{s.founder}</p>
                  <p>{s.campus}</p>
                </div>
                <Button
                  variant="secondary"
                  size="sm"
                  href={`https://wa.me/918383848516?text=${waMsg}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="w-3.5 h-3.5" /> Connect
                </Button>
              </div>
            </Card>
          );
        })}
      </div>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Post a Startup Pitch Card"
        subtitle="Saved locally in your browser preview. Avoid entering confidential IP."
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <Input id="stp-name" label="Startup / Idea Name *" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g., StudySync" />
            <Input id="stp-domain" label="Domain" value={domain} onChange={(e) => setDomain(e.target.value)} placeholder="e.g., EdTech, FinTech" />
            <Input id="stp-founder" label="Founder Name *" value={founder} onChange={(e) => setFounder(e.target.value)} placeholder="Your name" />
            <Input id="stp-campus" label="City / Campus" value={campus} onChange={(e) => setCampus(e.target.value)} placeholder="e.g., Delhi NCR" />
          </div>
          <div className="space-y-1.5">
            <span className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">Stage</span>
            <div className="flex flex-wrap gap-2">
              {(['Idea', 'MVP', 'Early Traction'] as const).map((st) => (
                <Chip key={st} active={stage === st} onClick={() => setStage(st)}>
                  {st}
                </Chip>
              ))}
            </div>
          </div>
          <Textarea id="stp-tagline" label="One-Sentence Pitch *" rows={3} value={tagline} onChange={(e) => setTagline(e.target.value)} placeholder="What problem do you solve and for whom?" />
          <Input id="stp-looking" label="Looking For (comma-separated)" value={lookingFor} onChange={(e) => setLookingFor(e.target.value)} placeholder="e.g., Designer, React Dev, Growth" />
          {error && <p className="text-xs font-semibold text-rose-500">{error}</p>}
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="ghost" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button type="submit">Save Pitch Card</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
