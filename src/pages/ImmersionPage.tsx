import { useState } from 'react';
import {
  MapPin,
  Calendar,
  Users,
  IndianRupee,
  CheckCircle2,
  ChevronDown,
  MessageCircle,
  Sparkles,
} from 'lucide-react';
import {
  CORE_COMPETENCIES,
  CREDIT_DIMENSIONS,
  DELHI_FEATURED_LANDMARKS,
  DELHI_MORE_LANDMARKS,
  IMMERSION_COVERAGE,
  IMMERSION_OUTCOMES,
  IMMERSION_WORKSHOPS,
  ITINERARY_TABS,
  MIND_GAMES,
  PEDAGOGY_CYCLE,
} from '../data/immersion';
import { Badge, Button, Card, Chip, Input, Modal, Tilt3DCard } from '../components/ui';

const STARTING_RATE = 3000; // ₹3,000 / student / day

export function ImmersionPage() {
  const [gameCat, setGameCat] = useState<'all' | 'strategy' | 'technical' | 'leadership'>('all');
  const [selectedGameTitle, setSelectedGameTitle] = useState(MIND_GAMES[0].title);
  const [showMoreDelhi, setShowMoreDelhi] = useState(false);
  const [activeDay, setActiveDay] = useState('1');

  // Budget Estimator State (min 20 students, 2-7 days, ₹3,000/student/day)
  const [students, setStudents] = useState(20);
  const [days, setDays] = useState(2);

  const perStudent = STARTING_RATE * days;
  const totalInvestment = perStudent * students;

  // Proposal Modal
  const [modalOpen, setModalOpen] = useState(false);
  const [univName, setUnivName] = useState('');
  const [coordName, setCoordName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [prefMonth, setPrefMonth] = useState('Next Semester');
  const [proposalSent, setProposalSent] = useState(false);

  const filteredGames = gameCat === 'all' ? MIND_GAMES : MIND_GAMES.filter((g) => g.cat === gameCat);
  const activeGame = filteredGames.find((g) => g.title === selectedGameTitle) || filteredGames[0];
  const activeItinerary = ITINERARY_TABS.find((t) => t.key === activeDay) || ITINERARY_TABS[0];

  const handleProposalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const existing = JSON.parse(localStorage.getItem('interactup_inquiries_v1') || '[]') as unknown[];
      const record = {
        id: `IMM-${Date.now().toString().slice(-6)}`,
        type: 'University Immersion (New Delhi)',
        organisation: univName.trim(),
        contactName: coordName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        cohortSize: `${students} students × ${days} days`,
        createdAt: new Date().toISOString(),
      };
      localStorage.setItem('interactup_inquiries_v1', JSON.stringify([record, ...existing].slice(0, 20)));
    } catch {
      // Ignore storage error
    }
    setProposalSent(true);
  };

  const whatsappProposalUrl = `https://wa.me/918383848516?text=${encodeURIComponent(
    `University Immersion Proposal Request (New Delhi Edition)\nInstitution: ${univName || 'Not specified'}\nCoordinator: ${coordName || 'Not specified'}\nEmail: ${email}\nPhone: ${phone}\nCohort Size: ${students} students\nDuration: ${days} days\nEstimated Starting Investment: ₹${totalInvestment.toLocaleString('en-IN')}\nPreferred Month: ${prefMonth}`
  )}`;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-20">
      {/* Institutional Hero */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-5">
          <Badge tone="amber">Institutional Experiential Learning • New Delhi Edition</Badge>
          <h1 className="text-3xl sm:text-5xl font-black text-[var(--text-primary)] leading-tight">
            Where academic theory meets{' '}
            <span className="bg-gradient-to-r from-amber-300 via-cyan-400 to-violet-400 bg-clip-text text-transparent">
              real-world execution.
            </span>
          </h1>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
            InteractUp partners with universities and colleges to deliver customizable, multi-day immersion programmes in New Delhi—combining live market challenges, strategic mind games, and structured behavioural observation.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button size="lg" onClick={() => setModalOpen(true)}>
              Partner With Us <Sparkles className="w-4 h-4" />
            </Button>
            <Button variant="outline" size="lg" href="#investment">
              Estimate Cohort Investment
            </Button>
          </div>
          <p className="text-xs font-semibold text-[var(--text-muted)]">
            Practical Learning &bull; Real-World Exposure &bull; Personal Growth &bull; Customizable per department
          </p>
        </div>

        <div className="lg:col-span-5 grid grid-cols-2 gap-3.5">
          <Tilt3DCard className="p-5 space-y-1">
            <Calendar className="w-5 h-5 text-cyan-400" />
            <p className="text-xs text-[var(--text-muted)] pt-1">Duration</p>
            <p className="text-lg font-black text-[var(--text-primary)]">2–7 Days (Flexible)</p>
          </Tilt3DCard>
          <Tilt3DCard className="p-5 space-y-1">
            <Users className="w-5 h-5 text-violet-400" />
            <p className="text-xs text-[var(--text-muted)] pt-1">Cohort Size</p>
            <p className="text-lg font-black text-[var(--text-primary)]">20+ Students</p>
          </Tilt3DCard>
          <Tilt3DCard className="p-5 space-y-1">
            <MapPin className="w-5 h-5 text-emerald-400" />
            <p className="text-xs text-[var(--text-muted)] pt-1">Location</p>
            <p className="text-lg font-black text-[var(--text-primary)]">New Delhi</p>
          </Tilt3DCard>
          <Tilt3DCard className="p-5 space-y-1 border-amber-400/40">
            <IndianRupee className="w-5 h-5 text-amber-400" />
            <p className="text-xs text-[var(--text-muted)] pt-1">Starting From</p>
            <p className="text-lg font-black text-amber-400">₹3,000 / student / day</p>
          </Tilt3DCard>
        </div>
      </section>

      {/* 01 — Pedagogical Architecture */}
      <section id="pedagogy" className="space-y-8">
        <div className="space-y-2 max-w-3xl">
          <Badge tone="cyan">01 — Pedagogical Architecture</Badge>
          <h2 className="text-2xl sm:text-4xl font-black text-[var(--text-primary)]">
            Designed for Deans, IQAC &amp; Placement Cells
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)]">
            Every module follows a four-stage experiential learning cycle—ensuring students internalize habits of leadership and rigour.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {PEDAGOGY_CYCLE.map((stage) => (
            <Tilt3DCard key={stage.step} className="p-5 space-y-2.5">
              <span className="text-2xl font-black font-display text-cyan-400">{stage.step}</span>
              <h3 className="text-lg font-bold text-[var(--text-primary)]">{stage.title}</h3>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">{stage.desc}</p>
            </Tilt3DCard>
          ))}
        </div>

        <Card className="p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <h3 className="text-lg font-bold text-[var(--text-primary)]">
              12 Core Competencies &amp; Technical Capabilities
            </h3>
            <span className="text-xs text-[var(--text-muted)]">
              Calibrated for Management, Engineering, Law &amp; Liberal Arts cohorts
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5">
            {CORE_COMPETENCIES.map((c) => (
              <div
                key={c}
                className="px-3.5 py-2.5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs font-semibold text-[var(--text-primary)] flex items-center gap-2"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>{c}</span>
              </div>
            ))}
          </div>
        </Card>
      </section>

      {/* 02 — Workshops & InteractUp Credits */}
      <section id="workshops" className="space-y-8">
        <div className="space-y-2 max-w-3xl">
          <Badge tone="violet">02 — Workshops &amp; Performance Arenas</Badge>
          <h2 className="text-2xl sm:text-4xl font-black text-[var(--text-primary)]">High-Accountability Stages</h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)]">
            Expert-led sessions on Personality Development, Youth Empowerment, Soft Skills, and Personal Effectiveness paired with competitive formats.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {IMMERSION_WORKSHOPS.map((w) => (
            <Tilt3DCard key={w.title} className="p-5 space-y-2.5">
              <Badge tone="violet">{w.tag}</Badge>
              <h3 className="text-base font-bold text-[var(--text-primary)]">{w.title}</h3>
              <p className="text-xs text-[var(--text-secondary)] leading-relaxed">{w.desc}</p>
            </Tilt3DCard>
          ))}
        </div>

        <Card className="p-6 space-y-4 bg-gradient-to-r from-amber-500/10 via-[var(--bg-glass)] to-violet-500/10">
          <div>
            <Badge tone="amber">Assessment System • InteractUp Credits</Badge>
            <h3 className="text-xl font-extrabold text-[var(--text-primary)] mt-2">
              Individual Tracking &amp; InteractUp Credits
            </h3>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-1">
              Performance across every round earns <strong>InteractUp Credits</strong>—our exclusive currency driving strategic resource allocation, accountability, and final honours across 8 behavioural dimensions.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {CREDIT_DIMENSIONS.map((d) => (
              <Chip key={d}>{d}</Chip>
            ))}
          </div>
        </Card>
      </section>

      {/* 03 — Flagship Field Simulation & 10 Mind Games */}
      <section id="simulations" className="space-y-8">
        <Card className="p-6 sm:p-8 space-y-4 border-emerald-500/35 bg-gradient-to-br from-emerald-500/10 via-[var(--bg-glass)] to-cyan-500/10">
          <Badge tone="emerald">03 — Flagship Field Simulation</Badge>
          <h2 className="text-2xl sm:text-4xl font-black text-[var(--text-primary)]">
            The Real Delhi Market Challenge
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-3xl">
            Teams receive a starting seed amount and are challenged to multiply its value through real-world tasks in a live market environment—applying unit economics, customer discovery, technical problem-solving, and live negotiation.
          </p>
          <div className="flex flex-wrap gap-2 pt-1">
            {[
              'Entrepreneurial Opportunity Spotting',
              'Quantitative Pricing & Margins',
              'Live Stakeholder Negotiation',
              'Resource & Capital Optimisation',
              'Customer & Market Discovery',
              'Digital & Pitch Analytics',
            ].map((pill) => (
              <Chip key={pill}>{pill}</Chip>
            ))}
          </div>
        </Card>

        {/* Split-Pane 10 Curated Mind Games */}
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-[var(--text-primary)]">
                Curated Mind Games &amp; Applied Arenas (10)
              </h3>
              <p className="text-xs text-[var(--text-muted)]">Filter by focus area and click any game to inspect details</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: 'all', label: 'All (10)' },
                  { id: 'strategy', label: 'Strategy & Logic' },
                  { id: 'technical', label: 'Technical & Market' },
                  { id: 'leadership', label: 'Leadership & Ethics' },
                ] as const
              ).map((f) => (
                <Chip key={f.id} active={gameCat === f.id} onClick={() => setGameCat(f.id)}>
                  {f.label}
                </Chip>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            <div className="lg:col-span-6 grid grid-cols-1 gap-2">
              {filteredGames.map((g, idx) => {
                const isSel = g.title === activeGame.title;
                return (
                  <button
                    key={g.title}
                    type="button"
                    onClick={() => setSelectedGameTitle(g.title)}
                    className={`text-left px-4 py-3 rounded-xl border text-xs sm:text-sm transition-all flex items-center justify-between gap-3 cursor-pointer ${
                      isSel
                        ? 'bg-gradient-to-r from-violet-600/25 to-cyan-500/20 border-cyan-400 text-[var(--text-primary)]'
                        : 'bg-[var(--bg-glass)] border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-violet-400/50'
                    }`}
                  >
                    <span className="font-bold">
                      {String(idx + 1).padStart(2, '0')}. {g.title}
                    </span>
                    <span className="text-[11px] text-amber-400 shrink-0">{g.focus}</span>
                  </button>
                );
              })}
            </div>

            <Card className="lg:col-span-6 p-6 sm:p-7 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Badge tone="amber">{activeGame.focus}</Badge>
                <span className="text-xs font-semibold text-[var(--text-muted)]">Fit: {activeGame.fit}</span>
              </div>
              <h4 className="text-2xl font-black text-[var(--text-primary)]">{activeGame.title}</h4>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{activeGame.desc}</p>
            </Card>
          </div>
        </div>
      </section>

      {/* 04 — Delhi Sightseeing & Evenings */}
      <section id="delhi" className="space-y-6">
        <div className="space-y-2 max-w-3xl">
          <Badge tone="cyan">04 — City &amp; Cultural Exposure</Badge>
          <h2 className="text-2xl sm:text-4xl font-black text-[var(--text-primary)]">
            Delhi Sightseeing &amp; Iconic Landmarks
          </h2>
          <p className="text-sm text-[var(--text-secondary)]">
            Curated heritage, governance, and commercial landmarks across New Delhi—tailored to your cohort&apos;s academic focus and total immersion days.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {DELHI_FEATURED_LANDMARKS.map((lm) => (
            <Tilt3DCard key={lm.name} className="p-5 space-y-2">
              <Badge tone="amber">{lm.tag}</Badge>
              <h3 className="text-base font-bold text-[var(--text-primary)]">{lm.name}</h3>
              <p className="text-xs text-[var(--text-secondary)] leading-relaxed">{lm.desc}</p>
            </Tilt3DCard>
          ))}
        </div>

        <div>
          <Button variant="outline" size="sm" onClick={() => setShowMoreDelhi((s) => !s)}>
            {showMoreDelhi ? 'Hide Additional Destinations' : 'See More Destinations (+7)'}
            <ChevronDown className={`w-4 h-4 transition-transform ${showMoreDelhi ? 'rotate-180' : ''}`} />
          </Button>
          {showMoreDelhi && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4">
              {DELHI_MORE_LANDMARKS.map((m) => (
                <div
                  key={m.name}
                  className="p-3.5 rounded-xl bg-[var(--bg-glass)] border border-[var(--border-subtle)] space-y-1"
                >
                  <p className="text-xs font-bold text-[var(--text-primary)]">{m.name}</p>
                  <p className="text-[11px] text-cyan-400">{m.tag}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          <Card className="p-6 space-y-2">
            <Badge tone="rose">Evenings &amp; Celebration</Badge>
            <h3 className="text-lg font-bold text-[var(--text-primary)]">Live Music, Jam &amp; Grand Finale</h3>
            <ul className="text-xs sm:text-sm text-[var(--text-secondary)] space-y-1.5 pt-1">
              <li>• Live Singer &amp; Jamming: Invited artist performance + interactive student sing-along</li>
              <li>• Open-Stage Showcase: Informal platform for student expression &amp; bonding</li>
              <li>• Grand Finale &amp; Awards: Standout performers &amp; InteractUp Credit honours</li>
            </ul>
          </Card>
          <Card className="p-6 space-y-2">
            <Badge tone="violet">Beyond The Immersion</Badge>
            <h3 className="text-lg font-bold text-[var(--text-primary)]">Post-Immersion Pathways</h3>
            <ul className="text-xs sm:text-sm text-[var(--text-secondary)] space-y-1.5 pt-1">
              <li>• International Youth Summit (Dec Edition): Global themes &amp; cross-university dialogue</li>
              <li>• Special Winners&apos; Arena: Top performers compete alongside national InteractUp winners</li>
              <li className="text-[11px] text-[var(--text-muted)]">*Subject to respective event eligibility &amp; selection.</li>
            </ul>
          </Card>
        </div>
      </section>

      {/* 05 — Flexible & Extendable Schedule */}
      <section id="itinerary" className="space-y-6">
        <div className="space-y-2">
          <Badge tone="emerald">05 — Modular Schedule</Badge>
          <h2 className="text-2xl sm:text-4xl font-black text-[var(--text-primary)]">
            Flexible &amp; Extendable Programme Structure
          </h2>
          <p className="text-sm text-[var(--text-secondary)]">
            Start with our signature 2-day core or extend up to 7 days with industry visits, technical sprints, and deeper Delhi circuits.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {ITINERARY_TABS.map((tab) => (
            <Chip key={tab.key} active={activeDay === tab.key} onClick={() => setActiveDay(tab.key)}>
              {tab.label}
            </Chip>
          ))}
        </div>

        <Card className="p-6 sm:p-7 space-y-4">
          <h3 className="text-xl font-black text-[var(--text-primary)]">{activeItinerary.title}</h3>
          <ul className="space-y-2.5">
            {activeItinerary.items.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm text-[var(--text-secondary)]">
                <span className="w-2 h-2 rounded-full bg-amber-400 mt-1.5 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Card>
      </section>

      {/* 06 — Cohort Budget Estimator */}
      <section id="investment" className="space-y-6">
        <div className="space-y-2">
          <Badge tone="amber">06 — Institutional Investment</Badge>
          <h2 className="text-2xl sm:text-4xl font-black text-[var(--text-primary)]">
            Cohort Budget Estimator
          </h2>
          <p className="text-sm text-[var(--text-secondary)]">
            All-inclusive programmes starting from <strong>₹3,000 per student per day</strong> (min 20 students, 2 to 7 days).
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <Card className="lg:col-span-7 p-6 sm:p-8 space-y-6">
            <div className="space-y-3">
              <div className="flex justify-between text-sm font-bold">
                <span className="text-[var(--text-primary)]">Cohort Size</span>
                <span className="text-cyan-400">{students} students</span>
              </div>
              <input
                type="range"
                min={20}
                max={200}
                step={5}
                value={students}
                onChange={(e) => setStudents(Number(e.target.value))}
                className="w-full accent-cyan-400 cursor-pointer"
              />
            </div>

            <div className="space-y-3">
              <div className="flex justify-between text-sm font-bold">
                <span className="text-[var(--text-primary)]">Immersion Duration (Extendable)</span>
                <span className="text-amber-400">{days} days</span>
              </div>
              <input
                type="range"
                min={2}
                max={7}
                step={1}
                value={days}
                onChange={(e) => setDays(Number(e.target.value))}
                className="w-full accent-amber-400 cursor-pointer"
              />
              <div className="flex gap-2">
                {[2, 4, 7].map((d) => (
                  <Chip key={d} active={days === d} onClick={() => setDays(d)}>
                    {d} Days
                  </Chip>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[var(--border-subtle)]">
              <div className="p-4 rounded-2xl bg-[var(--bg-subtle)]">
                <p className="text-xs text-[var(--text-muted)]">Starting rate per student</p>
                <p className="text-2xl font-black text-[var(--text-primary)] mt-1">
                  ₹{perStudent.toLocaleString('en-IN')}
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-amber-500/15 border border-amber-400/40">
                <p className="text-xs text-amber-300 font-semibold">Estimated Cohort Total (Starting)</p>
                <p className="text-2xl sm:text-3xl font-black text-amber-400 mt-1">
                  ₹{totalInvestment.toLocaleString('en-IN')}
                </p>
              </div>
            </div>

            <p className="text-xs text-[var(--text-muted)]">
              Final institutional quotes scale with accommodation tier, custom technical workshops, and extended Delhi/NCR industry visits.
            </p>

            <Button size="lg" onClick={() => setModalOpen(true)}>
              Request Tailored Proposal
            </Button>
          </Card>

          <div className="lg:col-span-5 space-y-4">
            <Card className="p-6 space-y-3">
              <h3 className="text-base font-extrabold text-[var(--text-primary)]">All-Inclusive Programme Coverage</h3>
              <ul className="space-y-2">
                {IMMERSION_COVERAGE.map((c) => (
                  <li key={c} className="flex items-center gap-2 text-xs sm:text-sm text-[var(--text-secondary)]">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </Card>
            <Card className="p-6 space-y-3">
              <h3 className="text-base font-extrabold text-[var(--text-primary)]">
                Institutional &amp; Student Learning Outcomes
              </h3>
              <div className="grid grid-cols-1 gap-1.5 text-xs text-[var(--text-secondary)]">
                {IMMERSION_OUTCOMES.map((o) => (
                  <p key={o}>{o}</p>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Proposal Modal */}
      <Modal
        open={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setProposalSent(false);
        }}
        title="Request University Proposal"
        subtitle="Share your cohort details to receive a customized itinerary and institutional quote."
      >
        {proposalSent ? (
          <div className="space-y-4">
            <Badge tone="emerald">Ready for WhatsApp Dispatch</Badge>
            <p className="text-sm text-[var(--text-secondary)]">
              Your cohort estimate ({students} students &times; {days} days = ₹{totalInvestment.toLocaleString('en-IN')}) is ready to send to our Institutional Desk.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button variant="secondary" href={whatsappProposalUrl} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="w-4 h-4" /> Open WhatsApp Now
              </Button>
              <Button variant="ghost" onClick={() => setModalOpen(false)}>
                Back to Page
              </Button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleProposalSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <Input
                label="University / College Name *"
                required
                value={univName}
                onChange={(e) => setUnivName(e.target.value)}
                placeholder="e.g., Kirori Mal College, DU"
              />
              <Input
                label="Faculty / Coordinator *"
                required
                value={coordName}
                onChange={(e) => setCoordName(e.target.value)}
                placeholder="Prof. / Placement Head Name"
              />
              <Input
                label="Official Email *"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="dean@college.edu"
              />
              <Input
                label="Phone / WhatsApp *"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98XXXXXXXX"
              />
              <Input
                label="Cohort Size"
                type="number"
                min={20}
                value={students}
                onChange={(e) => setStudents(Math.max(20, Number(e.target.value) || 20))}
              />
              <Input
                label="Preferred Month"
                value={prefMonth}
                onChange={(e) => setPrefMonth(e.target.value)}
                placeholder="e.g., September 2026"
              />
            </div>
            <p className="text-[11px] text-[var(--text-muted)]">
              Privacy note: Details are saved locally in your browser preview and pre-filled into WhatsApp—nothing is sent externally until you confirm in WhatsApp.
            </p>
            <div className="flex justify-end gap-2 pt-2">
              <Button variant="ghost" onClick={() => setModalOpen(false)}>Cancel</Button>
              <Button type="submit">Continue to WhatsApp</Button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
}
