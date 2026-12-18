import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { RotateCcw, MessageCircle, ArrowRight, CheckCircle2, Users } from 'lucide-react';
import { INITIATIVES, type Initiative } from '../data/initiatives';
import { MATCHMAKER_QUESTIONS, SAMPLE_PEERS, type SamplePeer } from '../data/tools';
import { Badge, Button, Card, Tilt3DCard } from '../components/ui';
import { playClickTone } from '../utils/audio';

function scoreInitiatives(answers: Record<string, string>): Initiative[] {
  const { profile, priority, commitment } = answers;

  const scores = new Map<string, number>();
  INITIATIVES.forEach((i) => scores.set(i.id, 1));

  const boost = (id: string, pts: number) => scores.set(id, (scores.get(id) || 0) + pts);

  // Profile weights
  if (profile === 'ug' || profile === 'pg') {
    boost('core-student-community', 5);
    boost('fluency-weekend-sessions', 4);
    boost('live-projects', 3);
  }
  if (profile === 'founder') {
    boost('startup-group', 6);
    boost('blueprint-syndicate', 5);
    boost('inspire-talk', 3);
  }
  if (profile === 'pro') {
    boost('interactup-professionals', 7);
    boost('linkedin-personal-branding', 4);
    boost('mind-nutrients', 3);
  }
  if (profile === 'creative') {
    boost('theatre-group', 7);
    boost('connect-circle', 4);
    boost('fluency-weekend-sessions', 3);
  }

  // Priority weights
  if (priority === 'speaking') {
    boost('fluency-weekend-sessions', 7);
    boost('core-student-community', 5);
    boost('theatre-group', 4);
  }
  if (priority === 'branding') {
    boost('linkedin-personal-branding', 7);
    boost('interactup-professionals', 5);
    boost('inspire-talk', 3);
  }
  if (priority === 'wellness') {
    boost('connect-circle', 8);
    boost('interactup-social', 5);
    boost('theatre-group', 3);
  }
  if (priority === 'analytics') {
    boost('mind-nutrients', 7);
    boost('live-projects', 7);
    boost('blueprint-syndicate', 4);
  }
  if (priority === 'startup') {
    boost('startup-group', 8);
    boost('blueprint-syndicate', 6);
    boost('interactup-international', 3);
  }

  // Commitment weights
  if (commitment === 'high') {
    boost('live-projects', 3);
    boost('blueprint-syndicate', 3);
    boost('mind-nutrients', 3);
  } else if (commitment === 'medium') {
    boost('inspire-talk', 3);
    boost('interactup-international', 3);
  } else {
    boost('connect-circle', 3);
    boost('fluency-weekend-sessions', 3);
  }

  return [...INITIATIVES]
    .sort((a, b) => (scores.get(b.id) || 0) - (scores.get(a.id) || 0))
    .slice(0, 3);
}

export function FindYourCirclePage() {
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [visiblePeers, setVisiblePeers] = useState<SamplePeer[]>(() => SAMPLE_PEERS.slice(0, 3));

  const isFinished = stepIndex >= MATCHMAKER_QUESTIONS.length;
  const currentQuestion = MATCHMAKER_QUESTIONS[stepIndex];

  const recommendations = useMemo(() => scoreInitiatives(answers), [answers]);

  // Smooth rotating sample peers directory
  useEffect(() => {
    const id = window.setInterval(() => {
      setVisiblePeers((prev) => {
        const remaining = SAMPLE_PEERS.filter((p) => !prev.some((x) => x.id === p.id));
        if (remaining.length === 0) return prev;
        const replaceAt = Math.floor(Math.random() * prev.length);
        const next = [...prev];
        next[replaceAt] = remaining[Math.floor(Math.random() * remaining.length)];
        return next;
      });
    }, 7000);
    return () => window.clearInterval(id);
  }, []);

  const chooseOption = (qId: string, optId: string) => {
    playClickTone();
    setAnswers((prev) => ({ ...prev, [qId]: optId }));
    setStepIndex((i) => i + 1);
  };

  const restart = () => {
    setAnswers({});
    setStepIndex(0);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-12">
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <Badge tone="emerald">Smart Matchmaker • Module 2</Badge>
        <h1 className="text-3xl sm:text-5xl font-black text-[var(--text-primary)]">
          FIND YOUR PERFECT CIRCLE
        </h1>
        <p className="text-sm sm:text-base text-[var(--text-secondary)]">
          Answer 3 brief questions to match with the InteractUp initiatives and active peers tailored to your goals.
        </p>
      </div>

      {/* Quiz Card */}
      <Card className="max-w-3xl mx-auto p-6 sm:p-8 space-y-6">
        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-[var(--text-muted)]">
            <span>{isFinished ? 'Match Complete' : `Question ${stepIndex + 1} of ${MATCHMAKER_QUESTIONS.length}`}</span>
            <span>{Math.round((Math.min(stepIndex, 3) / 3) * 100)}%</span>
          </div>
          <div className="h-2 rounded-full bg-[var(--bg-subtle)] overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-violet-500 via-cyan-400 to-emerald-400 transition-all duration-300"
              style={{ width: `${(Math.min(stepIndex, 3) / 3) * 100}%` }}
            />
          </div>
        </div>

        <AnimatePresence mode="wait">
          {!isFinished && currentQuestion ? (
            <motion.div
              key={currentQuestion.id}
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.2 }}
              className="space-y-4"
            >
              <h2 className="text-xl sm:text-2xl font-extrabold text-[var(--text-primary)]">
                {currentQuestion.question}
              </h2>
              <div className="space-y-2.5">
                {currentQuestion.options.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => chooseOption(currentQuestion.id, opt.id)}
                    className="w-full text-left p-4 rounded-2xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)] hover:border-cyan-400 hover:bg-cyan-500/10 transition-all flex items-center justify-between gap-4 group cursor-pointer"
                  >
                    <div>
                      <p className="text-sm font-bold text-[var(--text-primary)]">{opt.label}</p>
                      <p className="text-xs text-[var(--text-muted)] mt-0.5">{opt.hint}</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[var(--text-muted)] group-hover:text-cyan-400 shrink-0 transition-transform group-hover:translate-x-1" />
                  </button>
                ))}
              </div>
              {stepIndex > 0 && (
                <Button variant="ghost" size="sm" onClick={() => setStepIndex((i) => i - 1)}>
                  ← Back
                </Button>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="results"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <Badge tone="emerald">Top 3 Curated Matches</Badge>
                  <h2 className="text-2xl font-black text-[var(--text-primary)] mt-1">
                    Your Curated Initiatives Match
                  </h2>
                </div>
                <Button variant="outline" size="sm" onClick={restart}>
                  <RotateCcw className="w-3.5 h-3.5" /> Restart Quiz
                </Button>
              </div>

              <div className="grid grid-cols-1 gap-3.5">
                {recommendations.map((rec, idx) => (
                  <div
                    key={rec.id}
                    className="p-4 sm:p-5 rounded-2xl bg-[var(--bg-subtle)] border border-cyan-500/35 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xl">{rec.icon}</span>
                        <span className="text-xs font-bold text-cyan-400">#{idx + 1} Best Fit</span>
                        <Badge tone={rec.accent}>{rec.cost}</Badge>
                      </div>
                      <h3 className="text-lg font-bold text-[var(--text-primary)]">{rec.name}</h3>
                      <p className="text-xs sm:text-sm text-[var(--text-secondary)]">{rec.description}</p>
                    </div>
                    {rec.applyUrl.startsWith('/') ? (
                      <Button to={rec.applyUrl} size="sm" className="shrink-0">
                        Open Page <ArrowRight className="w-3.5 h-3.5" />
                      </Button>
                    ) : (
                      <Button href={rec.applyUrl} target="_blank" rel="noopener noreferrer" size="sm" className="shrink-0">
                        Join Now <ArrowRight className="w-3.5 h-3.5" />
                      </Button>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </Card>

      {/* Active Peers Sample Directory */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <Badge tone="neutral">
                <Users className="w-3 h-3" /> Sample Community Profiles
              </Badge>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)] mt-2">
              ACTIVE PEERS MATCHING YOUR ENERGY
            </h2>
            <p className="text-xs sm:text-sm text-[var(--text-muted)]">
              Sample builder archetypes across campuses—send a wave on WhatsApp to join a weekend table together.
            </p>
          </div>
          <Link to="/initiatives" className="text-xs font-bold text-cyan-400 hover:underline">
            Browse all 13 initiatives →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {visiblePeers.map((peer) => {
            const waMsg = encodeURIComponent(
              `Hey InteractUp team! I saw ${peer.name}'s builder profile on Find Your Circle and would love to join an active weekend table!`
            );
            return (
              <Tilt3DCard key={peer.id} className="p-5 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="w-11 h-11 rounded-2xl bg-gradient-to-br from-violet-600 to-cyan-500 text-white font-black text-sm flex items-center justify-center">
                        {peer.avatar}
                      </span>
                      <div>
                        <h3 className="text-base font-bold text-[var(--text-primary)]">{peer.name}</h3>
                        <p className="text-xs text-[var(--text-muted)]">{peer.role}</p>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-400 bg-emerald-500/15 px-2 py-0.5 rounded-full">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      Sample
                    </span>
                  </div>

                  <p className="text-xs text-[var(--text-secondary)] italic">&ldquo;{peer.desc}&rdquo;</p>

                  <div className="flex flex-wrap gap-1.5">
                    {peer.tags.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 rounded-md bg-[var(--bg-subtle)] text-[10px] font-semibold text-cyan-400"
                      >
                        #{t}
                      </span>
                    ))}
                  </div>
                </div>

                <Button
                  variant="secondary"
                  size="sm"
                  href={`https://wa.me/918383848516?text=${waMsg}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playClickTone()}
                >
                  <MessageCircle className="w-3.5 h-3.5" /> Send Wave &amp; Connect
                </Button>
              </Tilt3DCard>
            );
          })}
        </div>
        <p className="text-[11px] text-[var(--text-muted)] flex items-center gap-1.5">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
          Note: Displayed peer cards are clearly labeled sample profiles for privacy; real opt-in member directory connects in Module 5.
        </p>
      </section>
    </div>
  );
}
