import React, { lazy, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mic,
  Award,
  Share2,
  Compass,
  Briefcase,
  Building2,
  Sparkles,
  ArrowRight,
  MessageCircle,
  Globe2,
  CheckCircle2,
  BarChart3,
} from 'lucide-react';
import { LinkedInIcon } from '../components/ui/BrandIcons';
import {
  EXTERNAL_LINKS,
  HERO_STORY_STAGES,
  HOLOGRAM_PROMPTS,
  PERSONAS,
  STATS_GRID,
  WORK_PROMISE_TRACKS,
} from '../data/home';
import { usePersona } from '../context/PersonaContext';
import { Badge, Button, Card, Chip, Tilt3DCard } from '../components/ui';
import { Safe3DContainer } from '../components/three/Safe3DCanvas';
import { InitiativesSection } from '../components/sections/InitiativesSection';
import { FaqSection } from '../components/sections/FaqSection';
import { AnimatedCounter } from '../components/sections/AnimatedCounter';

const HeroGlobe3D = lazy(() => import('../components/three/HeroGlobe3D'));

function GlobeFallback() {
  return (
    <div className="w-full h-[360px] rounded-3xl glass-panel flex flex-col items-center justify-center p-6 text-center gap-3">
      <Globe2 className="w-16 h-16 text-cyan-400 animate-pulse" />
      <p className="text-sm font-bold text-[var(--text-primary)]">45+ Campuses • Global Delegate Network</p>
      <p className="text-xs text-[var(--text-muted)] max-w-xs">
        Pan-India &amp; international speaking chapters connected live across time zones.
      </p>
    </div>
  );
}

export function HomePage() {
  const { personaId, persona, setPersonaId } = usePersona();
  const [stageIdx, setStageIdx] = useState(0);
  const [holoIdx, setHoloIdx] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setHoloIdx((p) => (p + 1) % HOLOGRAM_PROMPTS.length);
    }, 4800);
    return () => window.clearInterval(timer);
  }, []);

  const activeStage = HERO_STORY_STAGES[stageIdx];
  const activeHolo = HOLOGRAM_PROMPTS[holoIdx];

  const sectionBlocks: Record<string, React.ReactNode> = {
    tools: (
      <section key="tools" className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <Badge tone="cyan">Interactive Skill Studio</Badge>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)] mt-2">
              DON&apos;T JUST WATCH. TRY THE STUDIO!
            </h2>
          </div>
          <Link to="/speak-booth" className="text-xs font-bold text-cyan-400 hover:underline inline-flex items-center gap-1">
            Open 30s Speaker Booth <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              title: '30s Speaker Booth',
              desc: 'Reactive 3D voice orb, live speech transcript & 4-metric radar scorecard.',
              to: '/speak-booth',
              icon: Mic,
              tone: 'rgba(34, 211, 238, 0.28)',
              badge: 'Voice AI + WebAudio',
            },
            {
              title: 'Streak Arena',
              desc: 'Climb Bronze to Gold 1. Losses pause your streak—never reset your rank.',
              to: '/streak-arena',
              icon: Award,
              tone: 'rgba(251, 191, 36, 0.28)',
              badge: 'QR Certificates',
            },
            {
              title: 'LinkedIn Builder',
              desc: 'Turn weekly speaking or casing wins into formatted LinkedIn cards instantly.',
              to: '/linkedin-builder',
              icon: Share2,
              tone: 'rgba(139, 92, 246, 0.28)',
              badge: 'Personal Brand',
            },
            {
              title: 'Find Your Circle',
              desc: '3-question matchmaker mapping you to our 13 initiatives & active peers.',
              to: '/find-your-circle',
              icon: Compass,
              tone: 'rgba(52, 211, 153, 0.28)',
              badge: 'Smart Quiz',
            },
          ].map((tool) => {
            const Icon = tool.icon;
            return (
              <Link key={tool.to} to={tool.to} className="block h-full">
                <Tilt3DCard glowColor={tool.tone} className="h-full p-5 flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="p-2.5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-cyan-400">
                        <Icon className="w-5 h-5" />
                      </span>
                      <Badge tone="neutral">{tool.badge}</Badge>
                    </div>
                    <h3 className="text-lg font-bold text-[var(--text-primary)]">{tool.title}</h3>
                    <p className="text-xs text-[var(--text-secondary)] leading-relaxed">{tool.desc}</p>
                  </div>
                  <div className="pt-4 mt-4 border-t border-[var(--border-subtle)] flex items-center justify-between text-xs font-bold text-cyan-400">
                    <span>Launch Tool</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </Tilt3DCard>
              </Link>
            );
          })}
        </div>
      </section>
    ),

    promise: (
      <section key="promise" className="space-y-8">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <Badge tone="emerald">Our Work Promise</Badge>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[var(--text-primary)]">
            DEVELOPMENT &amp; HAPPINESS
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)]">
            Dedicated pathways built to accelerate career readiness, real-world execution, and authentic growth for every member.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {WORK_PROMISE_TRACKS.map((track) => (
            <Tilt3DCard key={track.id} className="p-6 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-3xl">{track.icon}</span>
                  <Badge tone={track.accent as 'violet' | 'cyan' | 'emerald'}>{track.title}</Badge>
                </div>
                <h3 className="text-xl font-extrabold text-[var(--text-primary)]">{track.subtitle}</h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{track.description}</p>
              </div>
              <ul className="space-y-1.5 pt-3 border-t border-[var(--border-subtle)]">
                {track.highlights.map((h) => (
                  <li key={h} className="flex items-center gap-2 text-xs font-medium text-[var(--text-primary)]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </Tilt3DCard>
          ))}
        </div>

        {/* 8-Card Animated Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
          {STATS_GRID.map((stat) => (
            <Card key={stat.id} hover className="p-4 text-center space-y-1">
              <div className="text-xl sm:text-2xl font-black font-display bg-gradient-to-r from-violet-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent">
                {stat.numeric ? <AnimatedCounter target={stat.numeric} suffix={stat.suffix} /> : stat.value}
              </div>
              <p className="text-xs text-[var(--text-muted)] font-medium">{stat.label}</p>
            </Card>
          ))}
        </div>
      </section>
    ),

    projects: (
      <section key="projects" className="space-y-6">
        <Card className="p-6 sm:p-8 bg-gradient-to-br from-emerald-500/10 via-[var(--bg-glass)] to-cyan-500/10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 space-y-3">
              <div className="flex flex-wrap gap-2">
                <Badge tone="emerald">Live Projects &amp; Real-World Execution</Badge>
                <Badge tone="cyan">🇮🇳 Pan-India Reach (45+ Cities)</Badge>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)]">
                Hands-On Live Projects Beyond Textbooks
              </h2>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                Bridging academics and the real corporate world—our vetted Pan-India cohorts execute Mystery Audits, Fixed Asset Audits, Stock Audits, Youth Market Research, Campus Activations, and Managed Corporate Competitions.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Button to="/live-projects" size="md">
                  <Briefcase className="w-4 h-4" /> Explore 6 Live Project Tracks
                </Button>
                <Button to="/impact" variant="outline" size="md">
                  <BarChart3 className="w-4 h-4" /> Impact &amp; Brand Report
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-2.5">
              {[
                { label: 'Mystery Audit', icon: '🕵️' },
                { label: 'Fixed Asset Audit', icon: '🏢' },
                { label: 'Stock Audit', icon: '📦' },
                { label: 'Youth Research', icon: '📊' },
                { label: 'Campus Activation', icon: '📣' },
                { label: 'Case Competitions', icon: '🤝' },
              ].map((t) => (
                <Link
                  key={t.label}
                  to="/live-projects"
                  className="p-3 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)] hover:border-emerald-400/50 transition-colors flex items-center gap-2 text-xs font-bold text-[var(--text-primary)]"
                >
                  <span>{t.icon}</span>
                  <span className="truncate">{t.label}</span>
                </Link>
              ))}
            </div>
          </div>
        </Card>
      </section>
    ),

    colleges: (
      <section key="colleges" className="space-y-6">
        <Card className="p-6 sm:p-8 bg-gradient-to-br from-violet-600/15 via-[var(--bg-glass)] to-amber-500/10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 space-y-3">
              <Badge tone="amber">College Chapters &amp; New Delhi Immersion</Badge>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)]">
                Launch an Official College Chapter or New Delhi Immersion Cohort
              </h2>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                Partner with InteractUp for campus competitions, student-support R&amp;D, live industry projects, curated internships, international delegations, and customizable 2–7 day University Immersion Programs in New Delhi (from ₹3,000/student/day).
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Button to="/colleges" size="md">
                  <Building2 className="w-4 h-4" /> 7 College Chapter Benefits
                </Button>
                <Button to="/immersion" variant="neon" size="md">
                  <Sparkles className="w-4 h-4" /> Immersion &amp; Budget Estimator
                </Button>
                <Button to="/partner" variant="outline" size="md">
                  Partner Wizard
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-3">
              <div className="p-4 rounded-2xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)]">
                <p className="text-xs text-[var(--text-muted)]">Starting Rate</p>
                <p className="text-xl font-black text-amber-400 mt-1">₹3,000</p>
                <p className="text-[11px] text-[var(--text-secondary)]">per student / day</p>
              </div>
              <div className="p-4 rounded-2xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)]">
                <p className="text-xs text-[var(--text-muted)]">Flexible Cohort</p>
                <p className="text-xl font-black text-cyan-400 mt-1">2–7 Days</p>
                <p className="text-[11px] text-[var(--text-secondary)]">20+ Students • New Delhi</p>
              </div>
              <div className="col-span-2 p-4 rounded-2xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)] flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-[var(--text-primary)]">10 Curated Mind Games &amp; Real Market Challenge</p>
                  <p className="text-[11px] text-[var(--text-muted)]">Includes accommodation, meals &amp; guided Delhi landmarks</p>
                </div>
                <ArrowRight className="w-4 h-4 text-amber-400 shrink-0" />
              </div>
            </div>
          </div>
        </Card>
      </section>
    ),

    initiatives: <InitiativesSection key="initiatives" />,
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-20">
      {/* 1. IMMERSIVE 3D HERO */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center pt-2">
        <div className="lg:col-span-7 space-y-6">
          <Badge tone="cyan">
            GLOBAL &amp; PAN-INDIA ECOSYSTEM &bull; 6,000+ MEMBERS &bull; 45+ CAMPUSES
          </Badge>

          <h1 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-black leading-[1.08] tracking-tight text-[var(--text-primary)]">
            YOU DON&apos;T HAVE TO BE GREAT TO{' '}
            <span className="bg-gradient-to-r from-violet-700 via-purple-600 to-cyan-700 dark:from-violet-400 dark:via-cyan-400 dark:to-emerald-400 bg-clip-text text-transparent">
              START
            </span>
            , BUT YOU HAVE TO START TO BE{' '}
            <span className="bg-gradient-to-r from-cyan-700 via-teal-600 to-amber-600 dark:from-cyan-400 dark:to-amber-300 bg-clip-text text-transparent">
              GREAT
            </span>
            .
          </h1>

          <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed max-w-2xl">
            A 100% free global public speaking &amp; leadership community built for students across every discipline (Engineering, Medical, Law, Management, Commerce, Arts &amp; Sciences), working professionals, and founders to conquer stage fear, master impromptu speaking and debates, execute live industry projects, and connect worldwide.
          </p>

          {/* Primary CTAs */}
          <div className="flex flex-wrap items-center gap-3">
            <Button to="/find-your-circle" size="lg">
              Find Your Circle <ArrowRight className="w-4 h-4" />
            </Button>
            <Button
              variant="secondary"
              size="lg"
              href={EXTERNAL_LINKS.whatsappCommunity}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle className="w-4 h-4" /> Join Official WhatsApp
            </Button>
            <Button
              variant="outline"
              size="lg"
              href={EXTERNAL_LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              <LinkedInIcon className="w-4 h-4 text-cyan-400" /> Follow on LinkedIn
            </Button>
          </div>

          {/* Audience Chips */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <Link to="/speak-booth">
              <Chip active>🎙️ For Students • Free Clubs &amp; Debates</Chip>
            </Link>
            <Link to="/colleges">
              <Chip>🏛️ For Colleges • Campus Chapters</Chip>
            </Link>
            <Link to="/live-projects">
              <Chip>💼 Live Projects • Pan-India Execution</Chip>
            </Link>
          </div>
        </div>

        {/* 3D Interactive Globe + 4-Stage Story */}
        <div className="lg:col-span-5 space-y-3">
          <div className="relative rounded-3xl glass-panel p-3 overflow-hidden">
            <div className="absolute top-4 left-4 z-10 flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
              <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-300 bg-slate-950/70 px-2.5 py-1 rounded-full border border-white/10">
                45+ Campus Nodes Live • Drag 3D Globe
              </span>
            </div>

            <Safe3DContainer fallback={<GlobeFallback />}>
              <HeroGlobe3D accentColor={activeStage.color} />
            </Safe3DContainer>

            {/* Hologram Prompt Floating Card */}
            <div className="mt-2 p-3.5 rounded-2xl bg-slate-950/80 border border-white/10 backdrop-blur-md">
              <AnimatePresence mode="wait">
                <motion.div
                  key={holoIdx}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25 }}
                  className="flex items-start justify-between gap-3"
                >
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-400">
                      {activeHolo.tag}
                    </span>
                    <p className="text-sm font-bold text-white mt-0.5">{activeHolo.question}</p>
                    <p className="text-xs text-slate-300 mt-0.5">{activeHolo.sub}</p>
                  </div>
                  <div className="flex gap-1 pt-1 shrink-0">
                    {HOLOGRAM_PROMPTS.map((_, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setHoloIdx(idx)}
                        aria-label={`Prompt ${idx + 1}`}
                        className={`h-1.5 rounded-full transition-all cursor-pointer ${
                          idx === holoIdx ? 'w-5 bg-cyan-400' : 'w-1.5 bg-slate-600'
                        }`}
                      />
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Story Stepper: Start -> Practice -> Lead -> Build */}
          <div className="grid grid-cols-4 gap-2">
            {HERO_STORY_STAGES.map((st, idx) => (
              <button
                key={st.step}
                type="button"
                onClick={() => setStageIdx(idx)}
                className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                  stageIdx === idx
                    ? 'bg-violet-500/20 border-cyan-400/70 shadow-md'
                    : 'bg-[var(--bg-glass)] border-[var(--border-subtle)] hover:border-violet-400/40'
                }`}
              >
                <span className="text-[10px] font-bold text-cyan-400">{st.step}</span>
                <p className="text-xs font-extrabold text-[var(--text-primary)]">{st.title}</p>
              </button>
            ))}
          </div>
          <p className="text-xs text-[var(--text-muted)] px-1">{activeStage.caption}</p>
        </div>
      </section>

      {/* 2. CHOOSE YOUR PATH (PERSONA SELECTOR) */}
      <section className="glass-panel rounded-3xl p-5 sm:p-7 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-violet-400">
              Choose Your Path • Tailored Homepage Experience
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[var(--text-primary)] mt-1">
              Who are you visiting InteractUp as today?
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {PERSONAS.map((p) => (
              <Chip key={p.id} active={personaId === p.id} onClick={() => setPersonaId(p.id)}>
                {p.label}
              </Chip>
            ))}
          </div>
        </div>

        <motion.div
          key={persona.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="p-5 rounded-2xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)] flex flex-col lg:flex-row lg:items-center justify-between gap-5"
        >
          <div className="space-y-1.5 max-w-2xl">
            <Badge tone="violet">{persona.badge}</Badge>
            <h3 className="text-lg sm:text-xl font-bold text-[var(--text-primary)]">{persona.headline}</h3>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)]">{persona.subline}</p>
          </div>
          <div className="flex flex-wrap gap-2.5 shrink-0">
            <Button to={persona.primaryCta.to}>{persona.primaryCta.label}</Button>
            <Button to={persona.secondaryCta.to} variant="outline">
              {persona.secondaryCta.label}
            </Button>
          </div>
        </motion.div>
      </section>

      {/* 3. PERSONA-ORDERED CONTENT SECTIONS */}
      {persona.prioritySections.map((key) => sectionBlocks[key])}

      {/* 4. FAQ SECTION */}
      <FaqSection />
    </div>
  );
}
