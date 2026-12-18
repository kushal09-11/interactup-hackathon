import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Trophy,
  PauseCircle,
  RotateCcw,
  ShieldCheck,
  Download,
  ExternalLink,
  QrCode,
  CheckCircle2,
} from 'lucide-react';
import QRCode from 'qrcode';
import { STREAK_LEVELS } from '../data/tools';
import {
  INITIAL_STREAK_STATE,
  applyStreakAction,
  saveCertificate,
  type StreakState,
  type VerifiedCertificate,
} from '../utils/streak';
import { playChime } from '../utils/audio';
import { useToast } from '../context/ToastContext';
import { Badge, Button, Card, Input } from '../components/ui';

interface FeedLog {
  id: string;
  text: string;
  type: 'win' | 'pause' | 'reset';
}

export function StreakArenaPage() {
  const { showToast } = useToast();
  const [streak, setStreak] = useState<StreakState>(INITIAL_STREAK_STATE);
  const [feed, setFeed] = useState<FeedLog[]>([
    {
      id: 'init',
      text: 'Welcome to the InteractUp Streak Simulator! Win or lose matches to test our Pause-on-Loss progress ladder.',
      type: 'reset',
    },
  ]);

  const [recipientName, setRecipientName] = useState('InteractUp Builder');
  const [generatedCert, setGeneratedCert] = useState<VerifiedCertificate | null>(null);
  const [qrDataUrl, setQrDataUrl] = useState<string>('');

  const currentRank = streak.levelIndex >= 0 ? STREAK_LEVELS[streak.levelIndex] : null;

  const triggerAction = (action: 'win' | 'lose' | 'reset') => {
    const result = applyStreakAction(streak, action);
    setStreak(result.state);
    setFeed((prev) => [{ id: `${Date.now()}-${Math.random()}`, text: result.eventText, type: result.eventType }, ...prev].slice(0, 14));

    if (action === 'win') {
      playChime([523.25, 659.25, 783.99], 0.14);
    } else if (action === 'lose') {
      playChime([330, 293.66], 0.15);
    }
  };

  useEffect(() => {
    if (!generatedCert) return;
    const verifyUrl = `${window.location.origin}/verify/${generatedCert.id}`;
    QRCode.toDataURL(verifyUrl, { width: 180, margin: 1 })
      .then(setQrDataUrl)
      .catch(() => {});
  }, [generatedCert]);

  const handleGenerateCert = () => {
    const rank = currentRank || STREAK_LEVELS[0];
    const code = `IUP-2026-${rank.name.replace(/\s+/g, '').toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const cert: VerifiedCertificate = {
      id: code,
      recipientName: recipientName.trim() || 'InteractUp Builder',
      rankName: rank.name,
      badgeLabel: rank.badge,
      streakCount: Math.max(1, streak.streakCount),
      issuedAt: new Date().toISOString().slice(0, 10),
      track: 'Public Speaking & Fluency Streak Arena',
    };
    saveCertificate(cert);
    setGeneratedCert(cert);
    playChime([587.33, 739.99, 880], 0.18);
    showToast('Verified Certificate Generated', `Verification ID: ${cert.id}`, 'success');
  };

  const handleDownloadPdf = async () => {
    if (!generatedCert) return;
    const { jsPDF } = await import('jspdf');
    const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });
    doc.setFillColor(15, 23, 42);
    doc.rect(0, 0, 297, 210, 'F');

    doc.setDrawColor(34, 211, 238);
    doc.setLineWidth(1.5);
    doc.rect(12, 12, 273, 186);

    doc.setTextColor(34, 211, 238);
    doc.setFontSize(13);
    doc.text('INTERACTUP GLOBAL COMMUNITY • VERIFIED ACHIEVEMENT', 148.5, 34, { align: 'center' });

    doc.setTextColor(248, 250, 252);
    doc.setFontSize(30);
    doc.text('CERTIFICATE OF STREAK MASTERY', 148.5, 56, { align: 'center' });

    doc.setTextColor(203, 213, 225);
    doc.setFontSize(13);
    doc.text('This certifies that', 148.5, 78, { align: 'center' });

    doc.setTextColor(253, 224, 71);
    doc.setFontSize(26);
    doc.text(generatedCert.recipientName, 148.5, 96, { align: 'center' });

    doc.setTextColor(203, 213, 225);
    doc.setFontSize(13);
    doc.text(
      `has achieved ${generatedCert.badgeLabel} (${generatedCert.streakCount}-Win Streak) in ${generatedCert.track}.`,
      148.5,
      115,
      { align: 'center' }
    );

    doc.setTextColor(148, 163, 184);
    doc.setFontSize(11);
    doc.text(`Verification ID: ${generatedCert.id}  •  Issued: ${generatedCert.issuedAt}`, 148.5, 142, {
      align: 'center',
    });
    doc.text(`Verify online at: ${window.location.origin}/verify/${generatedCert.id}`, 148.5, 152, {
      align: 'center',
    });

    if (qrDataUrl) {
      doc.addImage(qrDataUrl, 'PNG', 240, 145, 34, 34);
    }

    doc.save(`${generatedCert.id}.pdf`);
    showToast('PDF Certificate Downloaded', `${generatedCert.id}.pdf saved.`, 'success');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
      <div className="space-y-3 max-w-3xl">
        <Badge tone="amber">Streak Rewards Ladder</Badge>
        <h1 className="text-3xl sm:text-5xl font-black text-[var(--text-primary)]">
          CERTIFICATE STREAK ARENA
        </h1>
        <p className="text-sm sm:text-base text-[var(--text-secondary)]">
          Win soft-skill competitions and fluency debates to climb from Newcomer to Gold 1. Losing a match pauses your streak without resetting your rank—and every unlocked certificate carries a QR Verification ID.
        </p>
      </div>

      {/* 3 Core Rules */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-5 space-y-1.5 border-l-4 border-l-amber-400">
          <h3 className="text-sm font-bold text-[var(--text-primary)]">Pauses on Loss</h3>
          <p className="text-xs text-[var(--text-secondary)]">
            Losing does NOT reset your rank! Your unlocked tier stays protected.
          </p>
        </Card>
        <Card className="p-5 space-y-1.5 border-l-4 border-l-emerald-400">
          <h3 className="text-sm font-bold text-[var(--text-primary)]">Resume Journey</h3>
          <p className="text-xs text-[var(--text-secondary)]">
            Your next victory picks up right where your streak paused.
          </p>
        </Card>
        <Card className="p-5 space-y-1.5 border-l-4 border-l-cyan-400">
          <h3 className="text-sm font-bold text-[var(--text-primary)]">QR &amp; ID Verification</h3>
          <p className="text-xs text-[var(--text-secondary)]">
            Every certificate generates a unique ID verifiable at <code className="text-cyan-400">/verify/:id</code>.
          </p>
        </Card>
      </div>

      {/* Simulator + Ladder */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Ladder Visualizer */}
        <Card className="lg:col-span-6 p-6 space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-extrabold text-[var(--text-primary)]">6-Tier Badge Ladder</h2>
            {streak.paused ? (
              <Badge tone="amber">
                <PauseCircle className="w-3.5 h-3.5" /> Streak Paused (Rank Safe)
              </Badge>
            ) : (
              <Badge tone="emerald">Active Climb</Badge>
            )}
          </div>

          <div className="space-y-2.5">
            {[...STREAK_LEVELS].reverse().map((lvl) => {
              const isCurrent = streak.levelIndex === lvl.index;
              const isUnlocked = streak.levelIndex >= lvl.index;
              return (
                <div
                  key={lvl.name}
                  className={`p-3.5 rounded-2xl border transition-all flex items-center justify-between gap-3 ${
                    isCurrent
                      ? 'bg-gradient-to-r from-violet-600/25 to-cyan-500/20 border-cyan-400 shadow-lg scale-[1.01]'
                      : isUnlocked
                      ? 'bg-emerald-500/10 border-emerald-500/30'
                      : 'bg-[var(--bg-subtle)]/60 border-[var(--border-subtle)] opacity-75'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className="w-3.5 h-3.5 rounded-full shrink-0"
                      style={{ backgroundColor: lvl.tierColor, boxShadow: isCurrent ? `0 0 12px ${lvl.tierColor}` : 'none' }}
                    />
                    <div>
                      <p className="text-sm font-extrabold text-[var(--text-primary)]">{lvl.name}</p>
                      <p className="text-[11px] text-[var(--text-muted)]">{lvl.badge}</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-[var(--text-secondary)]">
                    {isCurrent ? '★ Current Rank' : isUnlocked ? '✓ Unlocked' : lvl.winsRequiredLabel}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Controls */}
          <div className="grid grid-cols-3 gap-2.5 pt-2">
            <Button onClick={() => triggerAction('win')}>
              <Trophy className="w-4 h-4" /> Win Match
            </Button>
            <Button variant="outline" onClick={() => triggerAction('lose')}>
              <PauseCircle className="w-4 h-4 text-amber-400" /> Lose Match
            </Button>
            <Button variant="ghost" onClick={() => triggerAction('reset')}>
              <RotateCcw className="w-4 h-4" /> Reset
            </Button>
          </div>
        </Card>

        {/* Status + Feed + Certificate Generator */}
        <div className="lg:col-span-6 space-y-6">
          <Card className="p-6 space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="p-4 rounded-2xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)]">
                <p className="text-xs text-[var(--text-muted)]">Current Level</p>
                <p className="text-2xl font-black text-amber-400 mt-1">
                  {currentRank ? currentRank.name : 'Newcomer'}
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)]">
                <p className="text-xs text-[var(--text-muted)]">Win Streak</p>
                <p className="text-2xl font-black text-cyan-400 mt-1">{streak.streakCount}</p>
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">Simulation Feed</p>
              <div className="max-h-44 overflow-y-auto space-y-2 pr-1">
                {feed.map((item) => (
                  <div
                    key={item.id}
                    className={`p-2.5 rounded-xl text-xs border ${
                      item.type === 'win'
                        ? 'bg-emerald-500/10 border-emerald-500/25 text-emerald-300'
                        : item.type === 'pause'
                        ? 'bg-amber-500/10 border-amber-500/25 text-amber-300'
                        : 'bg-[var(--bg-subtle)] border-[var(--border-subtle)] text-[var(--text-secondary)]'
                    }`}
                  >
                    {item.text}
                  </div>
                ))}
              </div>
            </div>
          </Card>

          {/* Printable Certificate + QR Builder */}
          <Card className="p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Badge tone="cyan">Printable Certificate &amp; QR</Badge>
                <h2 className="text-lg font-extrabold text-[var(--text-primary)] mt-1">
                  Generate Verified Certificate
                </h2>
              </div>
              <QrCode className="w-5 h-5 text-cyan-400" />
            </div>

            <div className="flex flex-col sm:flex-row gap-3 items-end">
              <div className="flex-1 w-full">
                <Input
                  label="Recipient Full Name"
                  value={recipientName}
                  onChange={(e) => setRecipientName(e.target.value)}
                  placeholder="Your Name"
                />
              </div>
              <Button onClick={handleGenerateCert}>
                <ShieldCheck className="w-4 h-4" /> Issue Certificate
              </Button>
            </div>

            {generatedCert && (
              <div className="p-5 rounded-2xl bg-slate-950 border border-cyan-500/40 text-white space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-cyan-400">
                      InteractUp Verified Credential
                    </span>
                    <h3 className="text-xl font-black text-amber-300">{generatedCert.recipientName}</h3>
                    <p className="text-xs text-slate-300">
                      {generatedCert.badgeLabel} &bull; {generatedCert.streakCount} Win Streak
                    </p>
                    <p className="text-[11px] font-mono text-emerald-400 pt-1">ID: {generatedCert.id}</p>
                  </div>
                  {qrDataUrl && (
                    <img
                      src={qrDataUrl}
                      alt="Certificate Verification QR"
                      className="w-20 h-20 rounded-lg bg-white p-1 shrink-0"
                    />
                  )}
                </div>

                <div className="flex flex-wrap gap-2 pt-2 border-t border-white/10">
                  <Button size="sm" variant="neon" onClick={handleDownloadPdf}>
                    <Download className="w-3.5 h-3.5" /> Download A4 PDF
                  </Button>
                  <Button size="sm" variant="outline" to={`/verify/${generatedCert.id}`}>
                    <ExternalLink className="w-3.5 h-3.5" /> Open Verification Page
                  </Button>
                </div>
              </div>
            )}

            <div className="pt-2 border-t border-[var(--border-subtle)] flex items-center justify-between text-xs text-[var(--text-muted)]">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Sample verified ID:
              </span>
              <Link to="/verify/IUP-2026-GOLD1-8842" className="font-mono text-cyan-400 hover:underline">
                IUP-2026-GOLD1-8842 →
              </Link>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
