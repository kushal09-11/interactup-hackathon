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
  ArrowUpRight,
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
import { Badge, Button, Chip } from '../components/ui';
import { Safe3DContainer, useReducedMotion } from '../components/three/Safe3DCanvas';
import { CobaltDropOverlay, MoltenWorksGrid, type MoltenWorkCard } from '../components/motion/MoltenInk';
import { FaqSection } from '../components/sections/FaqSection';
import { AnimatedCounter } from '../components/sections/AnimatedCounter';

const HeroMic3D = lazy(() => import('../components/three/HeroMic3D'));
const HeroGlobe3D = lazy(() => import('../components/three/HeroGlobe3D'));

function MicFallback() {
  return (
    <div className="w-full h-[300px] xl:h-[360px] flex flex-col items-center justify-center p-6 text-center gap-4 border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
      <div className="relative w-24 h-24 flex items-center justify-center">
        <div className="absolute inset-0 rounded-full border border-[var(--accent-primary)]/25" />
        <div className="absolute inset-3 rounded-full border border-[var(--accent-primary)]/45" />
        <div className="relative w-12 h-12 rounded-full border border-[var(--accent-primary)] bg-[var(--accent-soft)] flex items-center justify-center text-[var(--accent-primary)]">
          <Mic className="w-6 h-6" />
        </div>
      </div>
      <p className="font-mono-label text-[var(--text-muted)]">Interactive Stage Studio</p>
    </div>
  );
}

function GlobeFallback() {
  return (
    <div className="w-full h-[340px] border border-white/15 bg-white/5 flex flex-col items-center justify-center p-6 text-center gap-4 text-white">
      <div className="relative w-24 h-24 flex items-center justify-center">
        <div className="absolute inset-0 rounded-full border border-[#6094FA]/25" />
        <div className="absolute inset-3 rounded-full border border-[#6094FA]/50" />
        <Globe2 className="relative w-10 h-10 text-[#6094FA]" />
      </div>
      <p className="text-sm font-semibold">45+ Campuses &bull; Global Delegate Network</p>
      <p className="text-xs text-white/70 max-w-xs">
        Pan-India &amp; international speaking chapters connected live across time zones.
      </p>
    </div>
  );
}

const TOOL_CARDS = [
  {
    num: '01',
    title: '30s Speaker Booth',
    desc: 'Reactive 3D voice orb, live speech transcript & 4-metric radar scorecard.',
    to: '/speak-booth',
    icon: Mic,
    badge: 'Voice AI',
  },
  {
    num: '02',
    title: 'Streak Arena',
    desc: 'Climb Bronze to Gold 1. Losses pause your streak—never reset your rank.',
    to: '/streak-arena',
    icon: Award,
    badge: 'QR Certs',
  },
  {
    num: '03',
    title: 'LinkedIn Builder',
    desc: 'Turn weekly speaking or casing wins into formatted LinkedIn cards instantly.',
    to: '/linkedin-builder',
    icon: Share2,
    badge: 'Brand',
  },
  {
    num: '04',
    title: 'Find Your Circle',
    desc: '3-question matchmaker mapping you to our 13 initiatives & active peers.',
    to: '/find-your-circle',
    icon: Compass,
    badge: 'Quiz',
  },
];

const LIVE_PROJECT_SPOTLIGHTS = [
  {
    id: 'mystery',
    num: '01',
    label: 'Mystery Audit',
    status: 'Active Cohort',
    cohort: 'Pan-India • 45+ Cities',
    desc: 'Trained student cohorts discreetly evaluate retail stores, hospitality desks, and brand touchpoints with timestamped photo & UX checklists.',
  },
  {
    id: 'fixed-asset',
    num: '02',
    label: 'Fixed Asset Audit',
    status: 'Hiring Auditors',
    cohort: 'Metro & Tier-2 Hubs',
    desc: 'Physical barcode tagging, ledger reconciliation, and condition verification across corporate offices, warehouses, and institutions.',
  },
  {
    id: 'stock',
    num: '03',
    label: 'Stock Audit',
    status: 'Q1 Drive Open',
    cohort: 'Retail & FMCG Partners',
    desc: 'Fast-turnaround SKU count verification, shrinkage reporting, and real-time discrepancy flagging executed by vetted local teams.',
  },
  {
    id: 'research',
    num: '04',
    label: 'Youth Research',
    status: 'Live Surveys',
    cohort: '6,000+ Youth Panel',
    desc: 'Primary campus surveys, focus groups, and Gen-Z sentiment sprints across Engineering, Medical, Law, Commerce & Design streams.',
  },
  {
    id: 'activation',
    num: '05',
    label: 'Campus Activation',
    status: 'Booking Now',
    cohort: '45+ Campus Chapters',
    desc: 'High-energy product launches, sampling booths, ambassador programs, and viral student creator reels built natively on campus.',
  },
  {
    id: 'competitions',
    num: '06',
    label: 'Case Competitions',
    status: 'End-to-End',
    cohort: 'National Leagues',
    desc: 'Managed corporate hackathons, strategy leagues like STRAT-X, mock press battles, and employer-branded talent pipelines.',
  },
];

export function HomePage() {
  const { personaId, persona, setPersonaId } = usePersona();
  const { isDark } = useTheme();
  const reducedMotion = useReducedMotion();
  const [stageIdx, setStageIdx] = useState(0);
  const [holoIdx, setHoloIdx] = useState(0);
  const [eventIdx, setEventIdx] = useState(0);
  const [lpIdx, setLpIdx] = useState(0);

  const reveal = reducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 18 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 'some' as const },
        transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
      };

  const featuredEvents = useMemo(() => COMMUNITY_EVENTS, []);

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

  const waterGridItems = useMemo<MoltenWorkCard[]>(
    () =>
      INITIATIVES.map((init, idx) => ({
        id: init.id,
        title: init.name,
        subtitle: init.subtitle,
        kind: init.categoryLabel,
        meta: init.cost,
        icon: init.icon,
        tile: '#244FC4',
        to: `/initiatives?focus=${init.id}`,
        number: String(idx + 1).padStart(2, '0'),
        categoryLabel: init.categoryLabel,
        description: init.description,
        details: init.details,
        duration: init.duration,
        audience: init.audience,
        cost: init.cost,
      })),
    []
  );

  const sectionBlocks: Record<string, React.ReactNode> = {
    tools: (
      <section key="tools" className="space-y-8 border-t border-[var(--border-hairline)] pt-14">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <span className="font-mono-label text-[var(--accent-primary)]">
              Interactive Skill Studio
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
              Don&apos;t just watch.{' '}
              <span className="font-serif-accent font-normal text-[var(--accent-primary)]">
                Try the studio.
              </span>
            </h2>
          </div>
          <Link
            to="/speak-booth"
            className="editorial-link font-mono-label text-[var(--text-primary)] hover:text-[var(--accent-primary)] self-start sm:self-auto"
          >
            Open 30s Speaker Booth <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[var(--border-hairline)] divide-y sm:divide-y-0 sm:gap-px bg-[var(--border-hairline)]">
          {TOOL_CARDS.map((tool) => {
            const Icon = tool.icon;
            return (
              <Link
                key={tool.to}
                to={tool.to}
                className="group bg-[var(--bg-elevated)] hover:bg-[var(--bg-surface)] p-6 flex flex-col justify-between transition-colors"
              >
                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono-label text-[var(--text-muted)]">{tool.num}</span>
                    <Badge tone="cyan">{tool.badge}</Badge>
                  </div>
                  <Icon className="w-5 h-5 text-[var(--accent-primary)] transition-transform duration-200 group-hover:scale-110" />
                  <div className="space-y-2">
                    <h3 className="text-lg font-bold tracking-tight text-[var(--text-primary)]">
                      {tool.title}
                    </h3>
                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                      {tool.desc}
                    </p>
                  </div>
                </div>
                <div className="pt-5 mt-6 border-t border-[var(--border-hairline)] flex items-center justify-between font-mono-label text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
                  <span>Launch Tool</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    ),

    promise: (
      <section key="promise" className="space-y-12 border-t border-[var(--border-hairline)] pt-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <span className="font-mono-label text-[var(--accent-primary)]">
              Our Work Promise
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.02] text-[var(--text-primary)]">
              Development &amp;{' '}
              <span className="font-serif-accent font-normal text-[var(--accent-primary)]">
                momentum.
              </span>
            </h2>
          </div>
          <p className="text-sm text-[var(--text-secondary)] max-w-md leading-relaxed">
            Dedicated pathways built to accelerate career readiness, real-world execution, and authentic growth for every member.
          </p>
        </div>

        {/* 01–03 Numbered Hairline Showcase Rhythm */}
        <div className="border-t border-[var(--border-hairline)] divide-y divide-[var(--border-hairline)]">
          {WORK_PROMISE_TRACKS.map((track, idx) => (
            <div
              key={track.id}
              className="py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start group"
            >
              <div className="lg:col-span-2 flex items-center gap-3">
                <span
                  className="text-3xl sm:text-4xl font-light text-[var(--accent-primary)] tracking-tight"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  0{idx + 1}
                </span>
                <span className="h-px w-8 bg-[var(--border-hairline)] hidden lg:block" />
              </div>
              <div className="lg:col-span-4 space-y-2">
                <Badge tone={track.accent as 'violet' | 'cyan' | 'emerald'}>{track.title}</Badge>
                <h3 className="text-2xl font-bold tracking-tight text-[var(--text-primary)]">
                  {track.subtitle}
                </h3>
              </div>
              <div className="lg:col-span-6 space-y-4">
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {track.description}
                </p>
                <div className="flex flex-wrap gap-x-6 gap-y-2 pt-1">
                  {track.highlights.map((h) => (
                    <span
                      key={h}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-primary)]"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[var(--accent-mint)] shrink-0" />
                      {h}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Flat 4-Column Vertical-Ruled Stat Strip */}
        <div className="border-y border-[var(--border-hairline)] bg-[var(--bg-surface)]">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-[var(--border-hairline)]">
            {STATS_GRID.map((stat) => (
              <div
                key={stat.id}
                className="bg-[var(--bg-surface)] px-5 py-7 sm:px-6 sm:py-8 flex flex-col justify-between gap-2"
              >
                <div className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)] leading-tight">
                  {stat.numeric ? (
                    <AnimatedCounter target={stat.numeric} suffix={stat.suffix} />
                  ) : (
                    stat.value
                  )}
                </div>
                <p className="font-mono-label text-[var(--text-muted)]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    ),

    projects: (
      <section
        key="projects"
        id="home-live-projects-section"
        className="border-t border-[var(--border-hairline)] pt-14"
      >
        <div
          data-on-dark=""
          className="bg-[#0F131A] text-[#F2EFE9] rounded-3xl p-6 sm:p-10 lg:p-12"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-center gap-3 text-xs font-medium">
                <span className="text-[#93B4FB]">{activeLp.status}</span>
                <span className="text-white/25" aria-hidden="true">&bull;</span>
                <span className="text-[#C5CBD6]">{activeLp.cohort}</span>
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
                  <span className="block text-sm font-serif-accent text-[#8BB2FF]">
                    Live Project Track {activeLp.num} / 06
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
                    {activeLp.label}
                  </h2>
                  <p className="text-sm text-[#C5CBD6] leading-relaxed max-w-xl">
                    {activeLp.desc}
                  </p>
                </motion.div>
              </AnimatePresence>

              <div className="flex flex-wrap gap-3 pt-2">
                <Button
                  to="/live-projects"
                  size="md"
                  className="!rounded-full !bg-[#6094FA] !text-[#0F131A] !border-[#6094FA] hover:!bg-[#7EAAFC]"
                >
                  <Briefcase className="w-4 h-4" /> Explore All 6 Tracks
                </Button>
                <Button
                  to="/impact"
                  variant="outline"
                  size="md"
                  className="!rounded-full !border-white/20 !text-[#F2EFE9] hover:!border-[#6094FA] hover:!text-[#6094FA]"
                >
                  <BarChart3 className="w-4 h-4" /> Impact &amp; Brand Report
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-wrap gap-2.5 lg:pt-2">
              {LIVE_PROJECT_SPOTLIGHTS.map((t, i) => {
                const selected = i === lpIdx;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setLpIdx(i)}
                    className={`px-4 py-2.5 rounded-full text-left transition-colors cursor-pointer inline-flex items-center gap-2 ${
                      selected
                        ? 'bg-[#6094FA] text-[#0F131A]'
                        : 'bg-white/[0.06] text-[#C5CBD6] hover:bg-white/[0.12] hover:text-white'
                    }`}
                  >
                    <span className="text-xs font-semibold tracking-tight">{t.label}</span>
                    <span
                      className={`text-[11px] tabular-nums ${
                        selected ? 'text-[#0F131A]/75' : 'text-[#8C96A8]'
                      }`}
                    >
                      {t.num}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    ),

    colleges: (
      <section key="colleges" className="border-t border-[var(--border-hairline)] pt-14">
        <div className="rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <Badge tone="violet">College Chapters &amp; New Delhi Immersion</Badge>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight leading-[1.08] text-[var(--text-primary)]">
                Launch an official college chapter or{' '}
                <span className="font-serif-accent font-normal text-[var(--accent-primary)]">
                  Delhi immersion cohort.
                </span>
              </h2>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed max-w-2xl">
                Partner with InteractUp for campus competitions, student-support R&amp;D, live industry projects, curated internships, international delegations, and customizable 2–7 day University Immersion Programs in New Delhi (from ₹3,000/student/day).
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <Button to="/colleges" size="md" className="!rounded-full">
                  <Building2 className="w-4 h-4" /> 7 College Chapter Benefits
                </Button>
                <Button to="/immersion" variant="secondary" size="md" className="!rounded-full">
                  <Sparkles className="w-4 h-4" /> Immersion &amp; Estimator
                </Button>
                <Button to="/partner" variant="outline" size="md" className="!rounded-full">
                  Partner Wizard
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-1">
                  <p className="font-mono-label text-[var(--text-muted)]">Starting Rate</p>
                  <p className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)] tracking-tight">
                    ₹3,000
                  </p>
                  <p className="text-xs text-[var(--text-secondary)]">per student / day</p>
                </div>
                <div className="space-y-1">
                  <p className="font-mono-label text-[var(--text-muted)]">Flexible Cohort</p>
                  <p className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)] tracking-tight">
                    2–7 Days
                  </p>
                  <p className="text-xs text-[var(--text-secondary)]">20+ Students &bull; Delhi</p>
                </div>
              </div>
              <Link
                to="/immersion"
                className="pt-5 border-t border-[var(--border-hairline)] flex items-center justify-between gap-4 transition-colors group"
              >
                <div className="space-y-1">
                  <p className="text-sm font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
                    10 Curated Mind Games &amp; Real Market Challenge
                  </p>
                  <p className="text-xs text-[var(--text-muted)]">
                    Includes accommodation, meals &amp; guided Delhi landmarks
                  </p>
                </div>
                <ArrowRight className="w-4 h-4 text-[var(--accent-primary)] shrink-0 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    ),

    initiatives: (
      <section key="initiatives" className="space-y-8 border-t border-[var(--border-hairline)] pt-14" id="initiatives">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <span className="font-mono-label text-[var(--accent-primary)]">
              13+ Specialized Ecosystems
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.02] text-[var(--text-primary)]">
              Everything under{' '}
              <span className="font-serif-accent font-normal text-[var(--accent-primary)]">
                one roof.
              </span>
            </h2>
            <p className="text-xs font-mono uppercase tracking-[0.12em] text-[var(--text-muted)] pt-1">
              <span className="hidden lg:inline">Hover to move the water lens &amp; reveal hidden details</span>
              <span className="lg:hidden">Tap Peek on any card to reveal hidden details</span>
            </p>
          </div>
          <Link
            to="/initiatives"
            className="editorial-link font-mono-label text-[var(--text-primary)] hover:text-[var(--accent-primary)] self-start sm:self-auto"
          >
            Filter all 13 initiatives <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <MoltenWorksGrid
          items={waterGridItems}
          isDark={isDark}
          footerTile={
            <li className="sm:col-span-1 lg:col-span-2 bg-[var(--bg-surface)] dark:bg-[#131B2E] flex">
              <Link
                to="/initiatives"
                className="group w-full h-full min-h-[228px] p-6 sm:p-7 flex flex-col justify-between gap-6 transition-colors duration-200 hover:bg-[#EBF0FC] dark:hover:bg-[#19243D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#244FC4]"
              >
                <div className="space-y-2">
                  <span className="font-mono-label text-[#244FC4] dark:text-[#8FA8F8]">
                    Full Directory
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#171B27] dark:text-[#FAFAF7] group-hover:text-[#244FC4] dark:group-hover:text-[#7DA0F8] transition-colors duration-200">
                    Search, filter &amp; compare all {INITIATIVES.length} InteractUp programmes.
                  </h3>
                  <p className="text-xs sm:text-sm text-[#364156] dark:text-[#C4D0F5]/80 max-w-xl leading-relaxed">
                    Explore eligibility, time commitments, benefits, and direct join pathways across every ecosystem.
                  </p>
                </div>
                <div className="pt-4 border-t border-[#C4D0F5] dark:border-[#C4D0F5]/18 flex items-center justify-between gap-3">
                  <span className="font-mono-label text-[#244FC4] dark:text-[#8FA8F8]">
                    Open directory
                  </span>
                  <ArrowRight className="w-4 h-4 text-[#244FC4] dark:text-[#8FA8F8] group-hover:translate-x-1 transition-transform duration-300 shrink-0" />
                </div>
              </Link>
            </li>
          }
        />
      </section>
    ),
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* 1. EDITORIAL HERO — Cobalt & Warm White + Interactive Cobalt Water-Drop + 3D Stage */}
      <section className="relative overflow-hidden isolate grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center py-12 sm:py-16 lg:py-20 border-b border-[var(--border-hairline)]">
        {/* Interactive 3D-shaded Cobalt water-drop overlay (pointer-events-none) */}
        <CobaltDropOverlay isDark={isDark} opacity={isDark ? 0.42 : 0.3} className="z-0" />

        <div className="relative z-10 lg:col-span-7 space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            <Badge tone="cyan">Global &amp; Pan-India Ecosystem</Badge>
            <span className="font-mono-label text-[var(--text-muted)]">
              6,000+ Members &bull; 45+ Campuses
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-[3.75rem] font-extrabold leading-[1.03] tracking-[-0.035em] text-[var(--text-primary)]">
            You don&apos;t have to be great to{' '}
            <span className="font-serif-accent font-normal text-[var(--accent-primary)]">
              start
            </span>
            , but you have to start to be great.
          </h1>

          <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed max-w-2xl">
            A 100% free global public speaking &amp; leadership community built for students across every discipline, working professionals, and founders to conquer stage fear, master impromptu speaking, execute live industry projects, and connect worldwide.
          </p>

          {/* Distinct Primary CTAs */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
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
              <LinkedInIcon className="w-4 h-4 text-[var(--accent-primary)]" /> Follow on LinkedIn
            </Button>
          </div>

          {/* Editorial Quick-Route Links */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-3 border-t border-[var(--border-hairline)]">
            <Link to="/speak-booth" className="editorial-link font-mono-label text-[var(--text-secondary)] hover:text-[var(--accent-primary)]">
              Students &bull; Free Clubs
            </Link>
            <Link to="/colleges" className="editorial-link font-mono-label text-[var(--text-secondary)] hover:text-[var(--accent-primary)]">
              Colleges &bull; Chapters
            </Link>
            <Link to="/live-projects" className="editorial-link font-mono-label text-[var(--text-secondary)] hover:text-[var(--accent-primary)]">
              Brands &bull; Live Projects
            </Link>
          </div>
        </div>

        {/* Right Side: HeroMic3D cleanly mounted inside Safe3DContainer */}
        <div className="lg:col-span-5 relative z-10">
          <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)]/92 backdrop-blur-xs p-4 sm:p-6">
            <div className="flex items-center justify-between pb-3 mb-2 border-b border-[var(--border-hairline)]">
              <span className="font-mono-label text-[var(--text-muted)]">Stage 01 / Interactive</span>
              <span className="inline-flex items-center gap-1.5 font-mono-label text-[var(--accent-primary)]">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-primary)]" /> Live 3D
              </span>
            </div>
            <Safe3DContainer fallback={<MicFallback />}>
              <HeroMic3D isDark={isDark} />
            </Safe3DContainer>
            <div className="flex items-center justify-between pt-3 mt-2 border-t border-[var(--border-hairline)] text-xs text-[var(--text-muted)]">
              <span>30-Second Impromptu Booth</span>
              <Link to="/speak-booth" className="editorial-link text-[var(--accent-primary)] font-medium">
                Try now <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. EDITORIAL MANIFESTO BAND */}
      <motion.section {...reveal} className="py-14 sm:py-20 border-b border-[var(--border-hairline)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-3">
            <span className="font-mono-label text-[var(--accent-primary)]">Who We Are</span>
          </div>
          <div className="lg:col-span-9">
            <p className="text-2xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.18] tracking-[-0.025em] text-[var(--text-primary)]">
              InteractUp is a 100% free global speaking &amp; leadership community built on{' '}
              <span className="font-serif-accent font-normal text-[var(--accent-primary)]">
                courage, craft &amp; 6,000+ builders.
              </span>
            </p>
          </div>
        </div>
      </motion.section>

      {/* 3. GLOBAL NETWORK SHOWCASE (LIVE 3D GLOBE) */}
      <motion.section {...reveal} className="py-14">
        <div
          data-on-dark=""
          className="bg-[#0F131A] text-[#F2EFE9] rounded-3xl p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
        >
          <div className="lg:col-span-5 space-y-6">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.04] text-white">
              45+ Campus Nodes.{' '}
              <span className="font-serif-accent font-normal text-[#6094FA]">
                One global stage.
              </span>
            </h2>

            {/* Rotating Prompt — unboxed editorial text */}
            <div className="space-y-3">
              <AnimatePresence mode="wait">
                <motion.div
                  key={holoIdx}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22 }}
                  className="space-y-1.5"
                >
                  <span className="text-xs font-serif-accent text-[#8BB2FF] tracking-wide block">
                    {activeHolo.tag}
                  </span>
                  <p className="text-base sm:text-lg font-semibold text-white">{activeHolo.question}</p>
                  <p className="text-sm text-[#C5CBD6] leading-relaxed">{activeHolo.sub}</p>
                </motion.div>
              </AnimatePresence>
              <div className="flex gap-1.5 pt-1">
                {HOLOGRAM_PROMPTS.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setHoloIdx(idx)}
                    aria-label={`Prompt ${idx + 1}`}
                    className={`h-1.5 rounded-full transition-all cursor-pointer ${
                      idx === holoIdx ? 'w-7 bg-[#6094FA]' : 'w-2 bg-white/25 hover:bg-white/40'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* 4-Stage Story Switcher — smooth rounded pills */}
            <div className="flex flex-wrap gap-2">
              {HERO_STORY_STAGES.map((st, idx) => (
                <button
                  key={st.step}
                  type="button"
                  onClick={() => setStageIdx(idx)}
                  className={`px-4 py-2 rounded-full text-left transition-colors cursor-pointer inline-flex items-center gap-2 ${
                    stageIdx === idx
                      ? 'bg-[#6094FA] text-[#0F131A]'
                      : 'bg-white/[0.06] text-[#C5CBD6] hover:bg-white/[0.12]'
                  }`}
                >
                  <span className="text-[11px] font-medium opacity-75 tabular-nums">
                    {st.step}
                  </span>
                  <span className="text-xs font-semibold">{st.title}</span>
                </button>
              ))}
            </div>
            <p className="text-xs sm:text-sm text-[#9AA4B5] leading-relaxed">{activeStage.caption}</p>
          </div>

          <div className="lg:col-span-7 relative min-h-[300px] sm:min-h-[400px]">
            <Safe3DContainer fallback={<GlobeFallback />}>
              <HeroGlobe3D accentColor="#6094FA" />
            </Safe3DContainer>
          </div>
        </div>
      </motion.section>

      {/* 4. UPCOMING EVENTS CAROUSEL */}
      <section id="events-carousel-container" className="py-12 space-y-6 border-t border-[var(--border-hairline)]">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="font-mono-label text-[var(--accent-primary)] inline-flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" /> Upcoming Events &amp; Showcases
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Previous event"
              onClick={() => setEventIdx((p) => (p - 1 + featuredEvents.length) % featuredEvents.length)}
              className="p-2 rounded-full text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--accent-primary)] cursor-pointer transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              aria-label="Next event"
              onClick={() => setEventIdx((p) => (p + 1) % featuredEvents.length)}
              className="p-2 rounded-full text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--accent-primary)] cursor-pointer transition-colors"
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
            initial={{ opacity: 0, x: 14 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -14 }}
            transition={{ duration: 0.22 }}
            className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6"
          >
            <div className="flex items-center gap-4 sm:gap-5">
              <span className="text-3xl leading-none shrink-0" aria-hidden="true">
                {activeEvent.icon}
              </span>
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-3">
                  <Badge tone="cyan">{activeEvent.category}</Badge>
                  <Badge tone="neutral">{activeEvent.mode}</Badge>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[var(--text-primary)]">
                  {activeEvent.title}
                </h3>
                <p className="text-xs sm:text-sm text-[var(--text-muted)]">
                  {activeEvent.date} &bull; {activeEvent.spots}
                </p>
              </div>
            </div>

            <Button to="/events" size="md" className="shrink-0 !rounded-full">
              RSVP / .ics <ArrowRight className="w-4 h-4" />
            </Button>
          </motion.div>
        </AnimatePresence>

        <div className="flex justify-center gap-2">
          {featuredEvents.map((ev, i) => (
            <button
              key={ev.id}
              type="button"
              aria-label={`View event ${i + 1}`}
              onClick={() => setEventIdx(i)}
              className={`h-1.5 rounded-full transition-all cursor-pointer ${
                i === eventIdx ? 'w-8 bg-[var(--accent-primary)]' : 'w-2 bg-[var(--border-hairline)]'
              }`}
            />
          ))}
        </div>
      </section>

      {/* 5. PERSONA SELECTOR */}
      <section className="py-12 border-t border-[var(--border-hairline)] space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
          <div className="space-y-1">
            <span className="font-mono-label text-[var(--accent-primary)]">
              Choose Your Path &bull; Tailored Homepage
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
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
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="p-6 sm:p-8 bg-[var(--bg-surface)] border border-[var(--border-hairline)] flex flex-col lg:flex-row lg:items-center justify-between gap-6"
        >
          <div className="space-y-2 max-w-2xl">
            <Badge tone="cyan">{persona.badge}</Badge>
            <h3 className="text-xl font-bold tracking-tight text-[var(--text-primary)]">
              {persona.headline}
            </h3>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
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

      {/* 6. PERSONA-ORDERED CONTENT SECTIONS */}
      <div className="space-y-16 pb-16">
        {persona.prioritySections.map((key) => sectionBlocks[key])}

        {/* 7. FAQ */}
        <div className="border-t border-[var(--border-hairline)] pt-14">
          <FaqSection />
        </div>
      </div>
    </div>
  );
}
