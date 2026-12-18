import React, { lazy, useEffect, useMemo, useState } from 'react';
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
  ChevronLeft,
  ChevronRight,
  Calendar,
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
import { INITIATIVES } from '../data/initiatives';
import { COMMUNITY_EVENTS } from '../data/community';
import { usePersona } from '../context/PersonaContext';
import { useTheme } from '../context/ThemeContext';
import { Badge, Button, Card, Chip, Tilt3DCard } from '../components/ui';
import { Safe3DContainer } from '../components/three/Safe3DCanvas';
import { FaqSection } from '../components/sections/FaqSection';
import { AnimatedCounter } from '../components/sections/AnimatedCounter';
import {
  MOLTEN_TILES,
  MoltenHero,
  MoltenManifesto,
  MoltenShowreel,
  MoltenWorksGrid,
  type MoltenWorkCard,
} from '../components/motion/MoltenInk';

const HeroGlobe3D = lazy(() => import('../components/three/HeroGlobe3D'));
const HeroMic3D = lazy(() => import('../components/three/HeroMic3D'));

function GlobeFallback() {
  return (
    <div className="w-full h-[360px] rounded-3xl border border-white/15 bg-white/5 flex flex-col items-center justify-center p-6 text-center gap-3 text-white">
      <Globe2 className="w-16 h-16 text-[#f6d400] animate-pulse" />
      <p className="text-sm font-bold">45+ Campuses &bull; Global Delegate Network</p>
      <p className="text-xs text-white/75 max-w-xs">
        Pan-India &amp; international speaking chapters connected live across time zones.
      </p>
    </div>
  );
}

const TOOL_CARDS = [
  {
    title: '30s Speaker Booth',
    desc: 'Reactive 3D voice orb, live speech transcript & 4-metric radar scorecard.',
    to: '/speak-booth',
    icon: Mic,
    tile: '#3fe0c5',
    badge: 'Voice AI',
  },
  {
    title: 'Streak Arena',
    desc: 'Climb Bronze to Gold 1. Losses pause your streak—never reset your rank.',
    to: '/streak-arena',
    icon: Award,
    tile: '#ffb000',
    badge: 'QR Certs',
  },
  {
    title: 'LinkedIn Builder',
    desc: 'Turn weekly speaking or casing wins into formatted LinkedIn cards instantly.',
    to: '/linkedin-builder',
    icon: Share2,
    tile: '#c9a7ff',
    badge: 'Brand',
  },
  {
    title: 'Find Your Circle',
    desc: '3-question matchmaker mapping you to our 13 initiatives & active peers.',
    to: '/find-your-circle',
    icon: Compass,
    tile: '#9ff27a',
    badge: 'Quiz',
  },
];

const LIVE_PROJECT_SPOTLIGHTS = [
  {
    id: 'mystery',
    label: 'Mystery Audit',
    icon: '🕵️',
    col: '#ff4b3a',
    status: 'Active Cohort',
    cohort: 'Pan-India • 45+ Cities',
    desc: 'Trained student cohorts discreetly evaluate retail stores, hospitality desks, and brand touchpoints with timestamped photo & UX checklists.',
  },
  {
    id: 'fixed-asset',
    label: 'Fixed Asset Audit',
    icon: '🏢',
    col: '#9ff27a',
    status: 'Hiring Auditors',
    cohort: 'Metro & Tier-2 Hubs',
    desc: 'Physical barcode tagging, ledger reconciliation, and condition verification across corporate offices, warehouses, and institutions.',
  },
  {
    id: 'stock',
    label: 'Stock Audit',
    icon: '📦',
    col: '#ff6a1a',
    status: 'Q1 Drive Open',
    cohort: 'Retail & FMCG Partners',
    desc: 'Fast-turnaround SKU count verification, shrinkage reporting, and real-time discrepancy flagging executed by vetted local teams.',
  },
  {
    id: 'research',
    label: 'Youth Research',
    icon: '📊',
    col: '#c9a7ff',
    status: 'Live Surveys',
    cohort: '6,000+ Youth Panel',
    desc: 'Primary campus surveys, focus groups, and Gen-Z sentiment sprints across Engineering, Medical, Law, Commerce & Design streams.',
  },
  {
    id: 'activation',
    label: 'Campus Activation',
    icon: '📣',
    col: '#3fe0c5',
    status: 'Booking Now',
    cohort: '45+ Campus Chapters',
    desc: 'High-energy product launches, sampling booths, ambassador programs, and viral student creator reels built natively on campus.',
  },
  {
    id: 'competitions',
    label: 'Case Competitions',
    icon: '🤝',
    col: '#ffb000',
    status: 'End-to-End',
    cohort: 'National Leagues',
    desc: 'Managed corporate hackathons, strategy leagues like STRAT-X, mock press battles, and employer-branded talent pipelines.',
  },
];

export function HomePage() {
  const { personaId, persona, setPersonaId } = usePersona();
  const { isDark } = useTheme();
  const [stageIdx, setStageIdx] = useState(0);
  const [holoIdx, setHoloIdx] = useState(0);
  const [eventIdx, setEventIdx] = useState(0);
  const [lpIdx, setLpIdx] = useState(0);

  const featuredEvents = useMemo(
    () => COMMUNITY_EVENTS.filter((e) => e.status !== 'Completed'),
    []
  );

  useEffect(() => {
    const timer = window.setInterval(() => {
      setHoloIdx((p) => (p + 1) % HOLOGRAM_PROMPTS.length);
    }, 4800);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setEventIdx((p) => (p + 1) % featuredEvents.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [featuredEvents.length]);

  const activeStage = HERO_STORY_STAGES[stageIdx];
  const activeHolo = HOLOGRAM_PROMPTS[holoIdx];
  const activeEvent = featuredEvents[eventIdx];
  const activeLp = LIVE_PROJECT_SPOTLIGHTS[lpIdx];

  const moltenWorkItems = useMemo<MoltenWorkCard[]>(
    () =>
      INITIATIVES.slice(0, 12).map((init, i) => ({
        id: init.id,
        title: init.name,
        subtitle: init.subtitle,
        kind: init.categoryLabel,
        meta: init.cost,
        icon: init.icon,
        tile: MOLTEN_TILES[i % MOLTEN_TILES.length],
        to: `/initiatives?focus=${init.id}`,
      })),
    []
  );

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
          <Link to="/speak-booth" className="mit-pill inline-flex items-center gap-1.5 self-start sm:self-auto">
            Open 30s Speaker Booth <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {TOOL_CARDS.map((tool) => {
            const Icon = tool.icon;
            return (
              <Link key={tool.to} to={tool.to} className="block h-full group">
                <Tilt3DCard
                  glowColor={`${tool.tile}88`}
                  className="h-full p-6 flex flex-col justify-between transition-colors"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span
                        className="p-3 rounded-2xl border-[1.5px] border-[#0d0d0d] text-[#0d0d0d] shadow-[3px_3px_0px_#0d0d0d] transition-transform duration-300 group-hover:-rotate-6"
                        style={{
                          background: `radial-gradient(circle at 30% 25%, rgba(255,255,255,0.65), ${tool.tile} 70%)`,
                        }}
                      >
                        <Icon className="w-5 h-5" />
                      </span>
                      <span className="text-[10px] font-bold uppercase tracking-[0.14em] px-2.5 py-1 rounded-full border-[1.5px] border-[var(--ink-border)] text-[var(--text-primary)]">
                        {tool.badge}
                      </span>
                    </div>
                    <h3 className="text-xl font-extrabold tracking-tight text-[var(--text-primary)]">
                      {tool.title}
                    </h3>
                    <p className="text-xs font-medium text-[var(--text-secondary)] leading-relaxed">
                      {tool.desc}
                    </p>
                  </div>
                  <div className="pt-4 mt-5 border-t-[1.5px] border-[var(--border-subtle)] flex items-center justify-between text-[11px] font-extrabold uppercase tracking-[0.12em] text-[var(--text-primary)]">
                    <span>Launch Tool</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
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
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-3xl">
            <Badge tone="emerald">Our Work Promise</Badge>
            <h2 className="text-3xl sm:text-5xl font-extrabold uppercase tracking-[-0.04em] leading-[0.95] text-[var(--text-primary)]">
              Development &amp; Happiness
            </h2>
          </div>
          <p className="text-sm font-medium text-[var(--text-secondary)] max-w-md">
            Dedicated pathways built to accelerate career readiness, real-world execution, and authentic growth for every member.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {WORK_PROMISE_TRACKS.map((track, idx) => {
            const tileColors = ['#c9a7ff', '#3fe0c5', '#9ff27a'];
            return (
              <Tilt3DCard
                key={track.id}
                glowColor={`${tileColors[idx % tileColors.length]}66`}
                className="p-6 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className="w-12 h-12 rounded-2xl border-[1.5px] border-[#0d0d0d] flex items-center justify-center text-2xl shadow-[3px_3px_0px_#0d0d0d] shrink-0"
                      style={{
                        background: `radial-gradient(circle at 30% 25%, rgba(255,255,255,0.65), ${tileColors[idx % tileColors.length]} 72%)`,
                      }}
                    >
                      {track.icon}
                    </span>
                    <Badge tone={track.accent as 'violet' | 'cyan' | 'emerald'}>{track.title}</Badge>
                  </div>
                  <h3 className="text-xl font-extrabold tracking-tight text-[var(--text-primary)]">
                    {track.subtitle}
                  </h3>
                  <p className="text-sm font-medium text-[var(--text-secondary)] leading-relaxed">
                    {track.description}
                  </p>
                </div>
                <ul className="space-y-2 pt-3 border-t-[1.5px] border-[var(--border-subtle)]">
                  {track.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-center gap-2 text-xs font-bold text-[var(--text-primary)]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#047857] dark:text-[#9ff27a] shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </Tilt3DCard>
            );
          })}
        </div>

        {/* 8-Card Animated Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {STATS_GRID.map((stat, i) => (
            <Card key={stat.id} hover className="p-5 text-center space-y-1.5">
              <div
                className="inline-block w-8 h-1 rounded-full mb-1"
                style={{ backgroundColor: MOLTEN_TILES[i % MOLTEN_TILES.length] }}
              />
              <div className="text-lg sm:text-xl xl:text-2xl font-black font-display tracking-tight text-[var(--text-primary)] leading-tight break-words">
                {stat.numeric ? (
                  <AnimatedCounter target={stat.numeric} suffix={stat.suffix} />
                ) : (
                  stat.value
                )}
              </div>
              <p className="text-[11px] uppercase tracking-[0.12em] text-[var(--text-muted)] font-bold">
                {stat.label}
              </p>
            </Card>
          ))}
        </div>
      </section>
    ),

    projects: (
      <section key="projects" id="home-live-projects-section" className="space-y-6">
        <div
          data-on-dark=""
          className="rounded-3xl p-6 sm:p-10 border-[1.5px] border-[var(--ink-border)] shadow-[10px_10px_0px_var(--ink-shadow)] bg-[#0d0d0d] text-[#f6d400]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap gap-2">
                <Badge tone="emerald">{activeLp.status}</Badge>
                <Badge tone="amber">{activeLp.cohort}</Badge>
              </div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeLp.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-3"
                >
                  <h2 className="text-3xl sm:text-4xl font-extrabold uppercase tracking-[-0.04em] leading-[0.98] text-[#f6d400]">
                    {activeLp.icon} {activeLp.label}
                  </h2>
                  <p className="text-sm text-[#f1ecd0]/85 leading-relaxed max-w-2xl">
                    {activeLp.desc}
                  </p>
                </motion.div>
              </AnimatePresence>
              <div className="flex flex-wrap gap-3 pt-2">
                <Button
                  to="/live-projects"
                  size="md"
                  className="!bg-[#f6d400] !text-[#0d0d0d] !border-[#f6d400] !shadow-[3px_3px_0px_#ff4b3a]"
                >
                  <Briefcase className="w-4 h-4" /> Explore All 6 Tracks
                </Button>
                <Button
                  to="/impact"
                  variant="outline"
                  size="md"
                  className="!border-[#f6d400] !text-[#f6d400] hover:!bg-[#f6d400] hover:!text-[#0d0d0d]"
                >
                  <BarChart3 className="w-4 h-4" /> Impact &amp; Brand Report
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-3">
              {LIVE_PROJECT_SPOTLIGHTS.map((t, i) => {
                const selected = i === lpIdx;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setLpIdx(i)}
                    className={`p-3.5 rounded-2xl border-[1.5px] font-extrabold text-xs text-left flex items-center gap-2 transition-all cursor-pointer ${
                      selected
                        ? 'border-white scale-[1.03] shadow-[0_0_24px_rgba(246,212,0,0.45)]'
                        : 'border-[#0d0d0d] opacity-85 hover:opacity-100 hover:-translate-y-0.5'
                    } text-[#0d0d0d]`}
                    style={{
                      background: `radial-gradient(circle at 25% 25%, rgba(255,255,255,0.45), ${t.col} 75%)`,
                    }}
                  >
                    <span className="text-base">{t.icon}</span>
                    <span className="truncate">{t.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    ),

    colleges: (
      <section key="colleges" className="space-y-6">
        <Card className="p-6 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <Badge tone="rose">College Chapters &amp; New Delhi Immersion</Badge>
              <h2 className="text-3xl sm:text-4xl font-extrabold uppercase tracking-[-0.04em] leading-[0.98] text-[var(--text-primary)]">
                Launch an official college chapter or Delhi immersion cohort.
              </h2>
              <p className="text-sm font-medium text-[var(--text-secondary)] leading-relaxed">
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

            <div className="lg:col-span-5 grid grid-cols-2 gap-3.5">
              <div className="p-4 rounded-2xl bg-[#ffb000] text-[#0d0d0d] border-[1.5px] border-[#0d0d0d] shadow-[4px_4px_0px_#0d0d0d]">
                <p className="text-[10px] font-bold uppercase tracking-[0.14em]">Starting Rate</p>
                <p className="text-2xl font-black mt-1">₹3,000</p>
                <p className="text-[11px] font-semibold">per student / day</p>
              </div>
              <div className="p-4 rounded-2xl bg-[#3fe0c5] text-[#0d0d0d] border-[1.5px] border-[#0d0d0d] shadow-[4px_4px_0px_#0d0d0d]">
                <p className="text-[10px] font-bold uppercase tracking-[0.14em]">Flexible Cohort</p>
                <p className="text-2xl font-black mt-1">2–7 Days</p>
                <p className="text-[11px] font-semibold">20+ Students &bull; Delhi</p>
              </div>
              <Link
                to="/immersion"
                className="col-span-2 p-4 rounded-2xl bg-[var(--bg-subtle)] border-[1.5px] border-[var(--ink-border)] flex items-center justify-between hover:bg-[var(--accent-bg)] hover:text-[var(--accent-fg)] transition-colors group"
              >
                <div>
                  <p className="text-xs font-extrabold">
                    10 Curated Mind Games &amp; Real Market Challenge
                  </p>
                  <p className="text-[11px] opacity-80">
                    Includes accommodation, meals &amp; guided Delhi landmarks
                  </p>
                </div>
                <ArrowRight className="w-4 h-4 shrink-0 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </Card>
      </section>
    ),

    initiatives: (
      <section key="initiatives" className="space-y-6" id="initiatives">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <Badge tone="amber">13+ Specialized Ecosystems &bull; 3D Liquid Window</Badge>
            <h2 className="text-3xl sm:text-5xl font-extrabold uppercase tracking-[-0.04em] leading-[0.95] text-[var(--text-primary)]">
              Everything under one roof.
            </h2>
          </div>
          <Link to="/initiatives" className="mit-pill inline-flex items-center gap-1.5 self-start sm:self-auto">
            Filter all 13 initiatives <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--text-muted)]">
          Move your pointer across the grid to steer the shaded liquid window and uncover each initiative tile.
        </p>

        <MoltenWorksGrid items={moltenWorkItems} isDark={isDark} />
      </section>
    ),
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

        <div className="flex flex-wrap items-center gap-2 pt-1">
          <Link to="/speak-booth">
            <Chip active>For Students &bull; Free Clubs &amp; Debates</Chip>
          </Link>
          <Link to="/colleges">
            <Chip>For Colleges &bull; Campus Chapters</Chip>
          </Link>
          <Link to="/live-projects">
            <Chip>Live Projects &bull; Pan-India</Chip>
          </Link>
        </div>
      </MoltenHero>

      {/* 2. SCROLL-DRIVEN EXPANDING SHOWREEL PANEL (LIVE 3D GLOBE) */}
      <MoltenShowreel>
        <div className="w-full h-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-6 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-5 space-y-5 z-10">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f6d400] text-[#0d0d0d] text-[10px] font-extrabold uppercase tracking-[0.18em]">
              <span className="w-2 h-2 rounded-full bg-[#0d0d0d] animate-pulse" />
              Live 3D Network &bull; 2026
            </span>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-[-0.045em] leading-[0.94] text-white">
              45+ Campus Nodes.{' '}
              <span className="font-script normal-case text-[#f6d400] font-bold tracking-normal">
                One global stage.
              </span>
            </h2>

            {/* Rotating Hologram Prompt */}
            <div className="p-4 rounded-2xl bg-black/40 border border-white/20 backdrop-blur-md shadow-[0_20px_40px_rgba(0,0,0,0.45)]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={holoIdx}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-1"
                >
                  <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#f6d400]">
                    {activeHolo.tag}
                  </span>
                  <p className="text-base font-extrabold text-white">{activeHolo.question}</p>
                  <p className="text-xs text-white/80">{activeHolo.sub}</p>
                </motion.div>
              </AnimatePresence>
              <div className="flex gap-1.5 mt-3">
                {HOLOGRAM_PROMPTS.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setHoloIdx(idx)}
                    aria-label={`Prompt ${idx + 1}`}
                    className={`h-1.5 rounded-full transition-all cursor-pointer ${
                      idx === holoIdx ? 'w-6 bg-[#f6d400]' : 'w-2 bg-white/30'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* 4-Stage Story Switcher */}
            <div className="grid grid-cols-4 gap-2">
              {HERO_STORY_STAGES.map((st, idx) => (
                <button
                  key={st.step}
                  type="button"
                  onClick={() => setStageIdx(idx)}
                  className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                    stageIdx === idx
                      ? 'bg-[#f6d400] text-[#0d0d0d] border-[#f6d400]'
                      : 'bg-white/10 text-white border-white/20 hover:bg-white/20'
                  }`}
                >
                  <span className="text-[10px] font-bold opacity-80">{st.step}</span>
                  <p className="text-xs font-extrabold">{st.title}</p>
                </button>
              ))}
            </div>
            <p className="text-xs text-white/80">{activeStage.caption}</p>
          </div>

          <div className="lg:col-span-7 relative min-h-[300px] sm:min-h-[420px]">
            <Safe3DContainer fallback={<GlobeFallback />}>
              <HeroGlobe3D accentColor={activeStage.color} />
            </Safe3DContainer>
          </div>
        </div>
      </MoltenShowreel>

      {/* 3. CURVED SCROLL-REACTIVE MANIFESTO */}
      <MoltenManifesto
        kicker="Who we are"
        lines={[
          'InteractUp is a 100% free',
          'global speaking & leadership',
          'community built on courage,',
          'craft & 6,000+ builders.',
        ]}
      />

      {/* 4. MAIN INTERACTIVE CONTENT */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-8 sm:py-14 space-y-20">
        {/* LIVE EVENTS CAROUSEL (from www.interactup.in) */}
        <section id="events-carousel-container" className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Badge tone="rose">
              <Calendar className="w-3.5 h-3.5" /> Upcoming Events &amp; Showcases
            </Badge>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous event"
                onClick={() => setEventIdx((p) => (p - 1 + featuredEvents.length) % featuredEvents.length)}
                className="p-2 rounded-full border-[1.5px] border-[var(--ink-border)] text-[var(--text-primary)] hover:bg-[var(--accent-bg)] hover:text-[var(--accent-fg)] cursor-pointer transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Next event"
                onClick={() => setEventIdx((p) => (p + 1) % featuredEvents.length)}
                className="p-2 rounded-full border-[1.5px] border-[var(--ink-border)] text-[var(--text-primary)] hover:bg-[var(--accent-bg)] hover:text-[var(--accent-fg)] cursor-pointer transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              <Link to="/events" className="mit-pill">
                All Events →
              </Link>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeEvent.id}
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.24 }}
              className="rounded-3xl p-6 sm:p-8 border-[1.5px] border-[#0d0d0d] shadow-[8px_8px_0px_var(--ink-shadow)] text-[#0d0d0d] flex flex-col md:flex-row md:items-center justify-between gap-6"
              style={{
                background: `linear-gradient(125deg, ${activeEvent.tile} 0%, ${activeEvent.tile}dd 65%, rgba(255,255,255,0.5) 100%)`,
              }}
            >
              <div className="flex items-start gap-5">
                <span
                  className="text-5xl sm:text-6xl shrink-0"
                  style={{ filter: 'drop-shadow(0 16px 20px rgba(0,0,0,0.3))' }}
                >
                  {activeEvent.icon}
                </span>
                <div className="space-y-1.5">
                  <span className="inline-block text-[10px] font-extrabold uppercase tracking-[0.16em] px-2.5 py-0.5 rounded-full bg-[#0d0d0d] text-[#f6d400]">
                    {activeEvent.category} &bull; {activeEvent.mode}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight">
                    {activeEvent.title}
                  </h3>
                  <p className="text-xs sm:text-sm font-semibold opacity-85">
                    {activeEvent.date} &bull; {activeEvent.spots}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2.5 shrink-0">
                <Button
                  to="/events"
                  className="!bg-[#0d0d0d] !text-[#f6d400] !border-[#0d0d0d]"
                >
                  RSVP / .ics <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex justify-center gap-2">
            {featuredEvents.map((ev, i) => (
              <button
                key={ev.id}
                type="button"
                aria-label={`View event ${i + 1}`}
                onClick={() => setEventIdx(i)}
                className={`h-2 rounded-full transition-all cursor-pointer border border-[var(--ink-border)] ${
                  i === eventIdx ? 'w-8 bg-[var(--accent-bg)]' : 'w-2 bg-transparent'
                }`}
              />
            ))}
          </div>
        </section>

        {/* Persona Selector */}
        <section className="glass-panel rounded-3xl p-6 sm:p-8 space-y-5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[var(--text-muted)]">
                Choose Your Path &bull; Tailored Homepage Experience
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold uppercase tracking-[-0.03em] text-[var(--text-primary)] mt-1">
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
            className="p-5 sm:p-6 rounded-2xl bg-[var(--bg-subtle)] border-[1.5px] border-[var(--ink-border)] flex flex-col lg:flex-row lg:items-center justify-between gap-5"
          >
            <div className="space-y-1.5 max-w-2xl">
              <Badge tone="amber">{persona.badge}</Badge>
              <h3 className="text-xl font-extrabold text-[var(--text-primary)]">{persona.headline}</h3>
              <p className="text-xs sm:text-sm font-medium text-[var(--text-secondary)]">
                {persona.subline}
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5 shrink-0">
              <Button to={persona.primaryCta.to}>{persona.primaryCta.label}</Button>
              <Button to={persona.secondaryCta.to} variant="outline">
                {persona.secondaryCta.label}
              </Button>
            </div>
          </motion.div>
        </section>

        {/* Persona-Ordered Content Sections */}
        {persona.prioritySections.map((key) => sectionBlocks[key])}

        {/* FAQ */}
        <FaqSection />
      </div>
    </div>
  );
}
