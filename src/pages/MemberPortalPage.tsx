import { useState } from 'react';
import { Award, Bookmark, Flame, ShieldCheck, Star } from 'lucide-react';
import { CAREER_VAULT_RESOURCES, LEADERBOARD_ENTRIES } from '../data/community';
import { Badge, Button, Card } from '../components/ui';
import { useToast } from '../context/ToastContext';

const VAULT_KEY = 'interactup_career_vault_saved';

export function MemberPortalPage() {
  const { pushToast } = useToast();
  const [savedVault, setSavedVault] = useState<string[]>(() => {
    try {
      return JSON.parse(localStorage.getItem(VAULT_KEY) || '["cv-1"]');
    } catch {
      return ['cv-1'];
    }
  });
  const [xp, setXp] = useState(1450);

  const toggleVault = (id: string) => {
    setSavedVault((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try {
        localStorage.setItem(VAULT_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-3">
          <Badge tone="amber">Member Portal &bull; Local Interactive Preview</Badge>
          <h1 className="text-4xl sm:text-6xl font-extrabold uppercase tracking-[-0.04em] leading-[0.94] text-[var(--text-primary)]">
            Your growth dashboard.
          </h1>
        </div>
        <Button to="/admin" variant="outline">
          <ShieldCheck className="w-4 h-4" /> Open Admin Console
        </Button>
      </div>

      {/* Member KPI strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Active Tier', val: 'Silver 2', icon: Award, col: '#c9a7ff' },
          { label: 'Current Streak', val: '7 Weeks', icon: Flame, col: '#ff4b3a' },
          { label: 'Community XP', val: `${xp.toLocaleString()} XP`, icon: Star, col: '#f6d400' },
          { label: 'Saved Guides', val: `${savedVault.length} Items`, icon: Bookmark, col: '#3fe0c5' },
        ].map((k) => {
          const Icon = k.icon;
          return (
            <Card key={k.label} className="p-5 flex items-center gap-3.5">
              <span
                className="p-3 rounded-2xl border-[1.5px] border-[#0d0d0d] text-[#0d0d0d] shadow-[2px_2px_0px_#0d0d0d]"
                style={{ backgroundColor: k.col }}
              >
                <Icon className="w-5 h-5" />
              </span>
              <div>
                <p className="text-[10px] font-extrabold uppercase tracking-wider text-[var(--text-muted)]">
                  {k.label}
                </p>
                <p className="text-xl font-black text-[var(--text-primary)]">{k.val}</p>
              </div>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Leaderboard */}
        <Card className="lg:col-span-7 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-extrabold uppercase tracking-tight text-[var(--text-primary)]">
              National Speaker Leaderboard
            </h2>
            <Button
              size="sm"
              variant="secondary"
              onClick={() => {
                setXp((v) => v + 50);
                pushToast('+50 XP logged for today’s check-in!', 'success');
              }}
            >
              +50 Daily Check-In
            </Button>
          </div>

          <div className="space-y-2.5">
            {LEADERBOARD_ENTRIES.map((row) => (
              <div
                key={row.rank}
                className="p-3.5 rounded-2xl border-[1.5px] border-[var(--ink-border)]/40 bg-[var(--bg-subtle)] flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-[var(--accent-bg)] text-[var(--accent-fg)] font-black text-xs flex items-center justify-center">
                    #{row.rank}
                  </span>
                  <div>
                    <p className="text-sm font-extrabold text-[var(--text-primary)]">{row.name}</p>
                    <p className="text-[11px] font-semibold text-[var(--text-muted)]">{row.campus}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-right">
                  <Badge tone="cyan">{row.tier}</Badge>
                  <div>
                    <p className="text-sm font-black text-[var(--text-primary)]">{row.xp} XP</p>
                    <p className="text-[10px] font-bold text-[var(--text-muted)]">{row.streak}w streak</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Career Vault */}
        <Card className="lg:col-span-5 p-6 space-y-4">
          <h2 className="text-xl font-extrabold uppercase tracking-tight text-[var(--text-primary)]">
            Career &amp; Speaking Vault
          </h2>
          <div className="space-y-3">
            {CAREER_VAULT_RESOURCES.map((res) => {
              const isSaved = savedVault.includes(res.id);
              return (
                <div
                  key={res.id}
                  className="p-4 rounded-2xl border-[1.5px] border-[var(--ink-border)]/40 bg-[var(--bg-subtle)] flex items-start justify-between gap-3"
                >
                  <div className="space-y-1">
                    <Badge tone="neutral">{res.category} &bull; {res.readTime}</Badge>
                    <p className="text-xs font-bold text-[var(--text-primary)] leading-snug">{res.title}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleVault(res.id)}
                    className={`p-2 rounded-full border-[1.5px] border-[var(--ink-border)] cursor-pointer shrink-0 ${
                      isSaved ? 'bg-[var(--accent-bg)] text-[var(--accent-fg)]' : ''
                    }`}
                    aria-label="Save resource"
                  >
                    <Bookmark className="w-3.5 h-3.5" fill={isSaved ? 'currentColor' : 'none'} />
                  </button>
                </div>
              );
            })}
          </div>
        </Card>
      </div>
    </div>
  );
}
