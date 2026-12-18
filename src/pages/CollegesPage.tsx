import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Building2, ArrowRight, Sparkles } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { COLLEGE_BENEFITS } from '../data/partnerships';
import { Badge, Button, Card, Tilt3DCard } from '../components/ui';

export function CollegesPage() {
  const [idx, setIdx] = useState(0);
  const total = COLLEGE_BENEFITS.length;
  const activeBenefit = COLLEGE_BENEFITS[idx];

  const prev = () => setIdx((p) => (p - 1 + total) % total);
  const next = () => setIdx((p) => (p + 1) % total);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') setIdx((p) => (p - 1 + total) % total);
      if (e.key === 'ArrowRight') setIdx((p) => (p + 1) % total);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [total]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-12">
      {/* Chapter Hero */}
      <Card className="p-7 sm:p-10 bg-gradient-to-br from-violet-600/20 via-[var(--bg-glass)] to-cyan-500/15">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <Badge tone="violet">
              <Building2 className="w-3.5 h-3.5" /> College &amp; University Partnerships • Module 3
            </Badge>
            <h1 className="text-3xl sm:text-5xl font-black text-[var(--text-primary)] leading-tight">
              Launch an Official InteractUp College Chapter on Your Campus
            </h1>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed max-w-2xl">
              Partner with our National Committees to bring verified campus visibility, student-support R&amp;D, live industry projects, curated internships, and international delegation pathways directly to students across every academic stream.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Button to="/partner?type=college" size="lg">
                Open a College Collab <ArrowRight className="w-4 h-4" />
              </Button>
              <Button to="/immersion" variant="neon" size="lg">
                <Sparkles className="w-4 h-4" /> University Immersion Program
              </Button>
              <Button to="/partner?type=brand" variant="outline" size="lg">
                Brand &amp; Audit Partnerships
              </Button>
            </div>
          </div>

          <div className="lg:col-span-4 grid grid-cols-2 gap-3">
            <div className="p-4 rounded-2xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-center">
              <p className="text-2xl font-black text-cyan-400">45+</p>
              <p className="text-xs text-[var(--text-muted)] mt-1">Partner Campuses</p>
            </div>
            <div className="p-4 rounded-2xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-center">
              <p className="text-2xl font-black text-emerald-400">6,000+</p>
              <p className="text-xs text-[var(--text-muted)] mt-1">Student Builders</p>
            </div>
            <div className="col-span-2 p-4 rounded-2xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-center">
              <p className="text-xs font-bold text-[var(--text-primary)]">All Academic Streams Covered</p>
              <p className="text-[11px] text-[var(--text-muted)] mt-0.5">
                Engineering • Medical • Law • Management • Commerce • Arts
              </p>
            </div>
          </div>
        </div>
      </Card>

      {/* Interactive 7-Card Benefits Carousel */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <Badge tone="cyan">7 Partner Benefits • Keyboard Arrow Supported</Badge>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)] mt-2">
              Benefits That You Cannot Ignore
            </h2>
            <p className="text-sm text-[var(--text-secondary)]">
              What partner colleges unlock for students across every discipline, plus ongoing opportunities disclosed directly to official chapters.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous benefit"
              className="p-2.5 rounded-xl bg-[var(--bg-glass)] border border-[var(--border-subtle)] hover:border-cyan-400 text-[var(--text-primary)] cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <span className="px-3 py-1.5 rounded-xl bg-[var(--bg-subtle)] text-xs font-bold text-[var(--text-primary)]">
              {idx + 1} / {total}
            </span>
            <button
              type="button"
              onClick={next}
              aria-label="Next benefit"
              className="p-2.5 rounded-xl bg-[var(--bg-glass)] border border-[var(--border-subtle)] hover:border-cyan-400 text-[var(--text-primary)] cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Featured Active Benefit Spotlight */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeBenefit.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.22 }}
          >
            <Tilt3DCard className="p-7 sm:p-9 bg-gradient-to-r from-violet-600/15 via-[var(--bg-glass)] to-cyan-500/15">
              <div className="flex flex-col sm:flex-row sm:items-center gap-6">
                <span className="w-16 h-16 rounded-2xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)] flex items-center justify-center text-4xl shrink-0">
                  {activeBenefit.icon}
                </span>
                <div className="space-y-2 flex-1">
                  <Badge tone="amber">{activeBenefit.kicker}</Badge>
                  <h3 className="text-2xl font-black text-[var(--text-primary)]">{activeBenefit.title}</h3>
                  <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                    {activeBenefit.description}
                  </p>
                </div>
                <Button to="/partner?type=college" className="shrink-0">
                  Request Chapter Details
                </Button>
              </div>
            </Tilt3DCard>
          </motion.div>
        </AnimatePresence>

        {/* All 7 Selector Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {COLLEGE_BENEFITS.map((b, i) => (
            <button
              key={b.id}
              type="button"
              onClick={() => setIdx(i)}
              className={`text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                i === idx
                  ? 'bg-violet-500/20 border-cyan-400 shadow-lg'
                  : 'bg-[var(--bg-glass)] border-[var(--border-subtle)] hover:border-violet-400/50'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-2xl">{b.icon}</span>
                <span className="text-[10px] font-bold text-cyan-400 uppercase">{b.kicker}</span>
              </div>
              <h4 className="text-sm font-bold text-[var(--text-primary)] mt-2.5">{b.title}</h4>
              <p className="text-xs text-[var(--text-muted)] mt-1 line-clamp-2">{b.description}</p>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
