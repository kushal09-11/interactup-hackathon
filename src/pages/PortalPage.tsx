import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Trophy, Award, Star, LogOut, Mic, ShieldCheck, Info } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { SAMPLE_LEADERBOARD } from '../data/community';
import { getSavedCertificates } from '../utils/streak';
import { useToast } from '../context/ToastContext';
import { Badge, Button, Card, Table, Tabs, Textarea } from '../components/ui';

const BOOTH_ATTEMPTS_KEY = 'interactup_booth_attempts_v1';
const RATINGS_KEY = 'interactup_peer_ratings_v1';

interface BoothAttemptSummary {
  id: string;
  mode: string;
  topic: string;
  timestamp: string;
  metrics: { fluency: number; relevance: number; wpm: number; fillers: number };
}

interface PeerFeedback {
  id: string;
  peerName: string;
  rating: number;
  note: string;
  date: string;
}

export function PortalPage() {
  const { user, isAdmin, signOutDemo } = useAuth();
  const { showToast } = useToast();
  const [tab, setTab] = useState<'vault' | 'leaderboard' | 'feedback'>('vault');

  const certs = useMemo(() => getSavedCertificates(), []);
  const boothAttempts = useMemo<BoothAttemptSummary[]>(() => {
    try {
      const raw = localStorage.getItem(BOOTH_ATTEMPTS_KEY);
      return raw ? (JSON.parse(raw) as BoothAttemptSummary[]) : [];
    } catch {
      return [];
    }
  }, []);

  const [ratings, setRatings] = useState<PeerFeedback[]>(() => {
    try {
      const raw = localStorage.getItem(RATINGS_KEY);
      return raw ? (JSON.parse(raw) as PeerFeedback[]) : [];
    } catch {
      return [];
    }
  });
  const [peerName, setPeerName] = useState('');
  const [ratingScore, setRatingScore] = useState(5);
  const [feedbackNote, setFeedbackNote] = useState('');

  const handleSaveRating = (e: React.FormEvent) => {
    e.preventDefault();
    if (!peerName.trim() || !feedbackNote.trim()) return;
    const entry: PeerFeedback = {
      id: `fb-${Date.now()}`,
      peerName: peerName.trim(),
      rating: ratingScore,
      note: feedbackNote.trim(),
      date: new Date().toISOString().slice(0, 10),
    };
    const next = [entry, ...ratings].slice(0, 20);
    setRatings(next);
    try {
      localStorage.setItem(RATINGS_KEY, JSON.stringify(next));
    } catch {
      // Ignore
    }
    setPeerName('');
    setFeedbackNote('');
    showToast('Peer reflection saved', 'Stored locally in your Career Vault.', 'success');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-2">
          <Badge tone="emerald">Member Portal • Local Preview</Badge>
          <h1 className="text-3xl sm:text-4xl font-black text-[var(--text-primary)]">
            {user ? `Welcome, ${user.name}` : 'Member Growth Workspace'}
          </h1>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
            {user ? `${user.campus} • ${user.role.toUpperCase()} demo session` : 'Browse your locally saved certificates, speaking attempts, sample leaderboard, and peer feedback log.'}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {!user ? (
            <Button to="/login" variant="outline" size="sm">Switch / Sign In</Button>
          ) : (
            <Button variant="ghost" size="sm" onClick={signOutDemo}>
              <LogOut className="w-4 h-4" /> Sign Out
            </Button>
          )}
          {isAdmin && (
            <Button to="/admin" variant="neon" size="sm">
              <ShieldCheck className="w-4 h-4" /> Admin Console
            </Button>
          )}
        </div>
      </div>

      <div className="p-3.5 rounded-2xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)] flex items-start gap-2.5 text-xs text-[var(--text-muted)]">
        <Info className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
        <span>
          Career Vault certificates and Speaker Booth attempts read from your real browser <code className="text-[var(--text-primary)]">localStorage</code>. Leaderboard rows are clearly marked <strong className="text-[var(--text-primary)]">Sample</strong> until backend sync is connected.
        </span>
      </div>

      <Tabs
        tabs={[
          { id: 'vault', label: 'Career Vault', badge: certs.length + boothAttempts.length },
          { id: 'leaderboard', label: 'Leaderboard (Sample)', badge: SAMPLE_LEADERBOARD.length },
          { id: 'feedback', label: 'Peer Ratings', badge: ratings.length },
        ]}
        activeId={tab}
        onChange={setTab}
      />

      {tab === 'vault' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-extrabold text-[var(--text-primary)] inline-flex items-center gap-2">
                <Award className="w-5 h-5 text-amber-500" /> Saved Certificates
              </h2>
              <Button to="/streak-arena" variant="outline" size="sm">Issue New</Button>
            </div>
            <div className="space-y-2.5">
              {certs.map((c) => (
                <div key={c.id} className="p-3.5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)] flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-[var(--text-primary)] truncate">{c.recipientName} — {c.rankName}</p>
                    <p className="text-[11px] font-mono text-[var(--text-muted)]">{c.id} • {c.issuedAt}</p>
                  </div>
                  <Link to={`/verify/${c.id}`} className="text-xs font-bold text-cyan-600 dark:text-cyan-400 hover:underline shrink-0">
                    Verify →
                  </Link>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-extrabold text-[var(--text-primary)] inline-flex items-center gap-2">
                <Mic className="w-5 h-5 text-cyan-500" /> Speaker Booth Attempts
              </h2>
              <Button to="/speak-booth" variant="outline" size="sm">Practice</Button>
            </div>
            {boothAttempts.length === 0 ? (
              <p className="text-sm text-[var(--text-muted)] py-6 text-center">
                No speaking rounds recorded yet in this browser.
              </p>
            ) : (
              <div className="space-y-2.5">
                {boothAttempts.map((a) => (
                  <div key={a.id} className="p-3.5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)] flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-[var(--text-primary)] truncate">{a.topic}</p>
                      <p className="text-[11px] text-[var(--text-muted)]">{a.mode} • {a.timestamp} • {a.metrics.wpm} WPM</p>
                    </div>
                    <Badge tone="cyan">{a.metrics.fluency}%</Badge>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>
      )}

      {tab === 'leaderboard' && (
        <Table
          columns={[
            { key: 'rank', header: '#', render: (r) => <span className="font-black text-amber-500">{SAMPLE_LEADERBOARD.indexOf(r) + 1}</span> },
            { key: 'name', header: 'Member', render: (r) => <span className="font-semibold text-[var(--text-primary)]">{r.name}</span> },
            { key: 'campus', header: 'Hub', render: (r) => r.campus },
            { key: 'streak', header: 'Streak Tier', render: (r) => <Badge tone="amber">{r.streakRank}</Badge> },
            { key: 'sessions', header: 'Sessions', render: (r) => r.sessions },
            { key: 'pts', header: 'Points', render: (r) => <span className="font-mono font-bold text-cyan-600 dark:text-cyan-400 inline-flex items-center gap-1"><Trophy className="w-3.5 h-3.5" /> {r.points}</span> },
          ]}
          rows={SAMPLE_LEADERBOARD}
        />
      )}

      {tab === 'feedback' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <Card className="lg:col-span-5 p-6">
            <form onSubmit={handleSaveRating} className="space-y-4">
              <h2 className="text-lg font-extrabold text-[var(--text-primary)]">Log Peer Speaking Feedback</h2>
              <div className="space-y-1.5">
                <label htmlFor="peer-name" className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">Peer Name</label>
                <input
                  id="peer-name"
                  required
                  value={peerName}
                  onChange={(e) => setPeerName(e.target.value)}
                  placeholder="e.g., Batch Partner"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-violet-500/50"
                />
              </div>
              <div className="space-y-1.5">
                <span className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">Clarity Rating</span>
                <div className="flex gap-1.5">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setRatingScore(n)}
                      aria-label={`Rate ${n} out of 5`}
                      className={`p-2 rounded-xl border cursor-pointer transition-colors ${
                        n <= ratingScore ? 'bg-amber-500/15 border-amber-400/50 text-amber-500' : 'bg-[var(--bg-subtle)] border-[var(--border-subtle)] text-[var(--text-muted)]'
                      }`}
                    >
                      <Star className="w-4 h-4" fill={n <= ratingScore ? 'currentColor' : 'none'} />
                    </button>
                  ))}
                </div>
              </div>
              <Textarea id="fb-note" label="Specific Takeaway" rows={3} required value={feedbackNote} onChange={(e) => setFeedbackNote(e.target.value)} placeholder="Strong opening hook, pause before closing..." />
              <Button type="submit">Save Feedback Locally</Button>
            </form>
          </Card>

          <Card className="lg:col-span-7 p-6 space-y-4">
            <h2 className="text-lg font-extrabold text-[var(--text-primary)]">Saved Peer Notes</h2>
            {ratings.length === 0 ? (
              <p className="text-sm text-[var(--text-muted)] py-6 text-center">No peer ratings logged yet.</p>
            ) : (
              <div className="space-y-3">
                {ratings.map((r) => (
                  <div key={r.id} className="p-4 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)] space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold text-[var(--text-primary)]">{r.peerName}</span>
                      <Badge tone="amber">{r.rating} / 5</Badge>
                    </div>
                    <p className="text-xs sm:text-sm text-[var(--text-secondary)]">{r.note}</p>
                    <p className="text-[10px] text-[var(--text-muted)]">{r.date}</p>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>
      )}
    </div>
  );
}
