export type EventCategory = 'speaking' | 'debate' | 'global' | 'workshop' | 'startup';

export interface CommunityEvent {
  id: string;
  title: string;
  category: EventCategory;
  format: 'Online' | 'New Delhi' | 'Hybrid';
  dateIso: string; // YYYY-MM-DD
  startTime: string; // HH:MM (IST)
  durationMin: number;
  audience: string;
  summary: string;
  status: 'Upcoming' | 'Weekly Recurring' | 'Monthly';
  registerUrl: string;
  isSampleSchedule?: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'speaking' | 'immersion' | 'projects' | 'global';
  location: string;
  caption: string;
  accent: 'violet' | 'cyan' | 'emerald' | 'amber' | 'rose';
  icon: string;
  tag: string;
}

export interface AnnouncementItem {
  id: string;
  title: string;
  category: 'Batch Slot' | 'City Meetup' | 'Live Project' | 'Update';
  priority?: 'high' | 'normal';
  date: string;
  body: string;
  ctaLabel?: string;
  ctaTo?: string;
  pinned?: boolean;
  actionLabel?: string;
  actionUrl?: string;
  accent?: string;
}

export interface CommitteeMember {
  id: string;
  name: string;
  role: string;
  wing: 'National Core' | 'Speaking & Fluency' | 'Live Projects' | 'International' | 'Tech & Growth';
  campus: string;
  term: '2026–27' | '2025–26';
  initials: string;
  bio: string;
  isSample?: boolean;
}

export interface StartupPitch {
  id: string;
  name: string;
  tagline: string;
  stage: 'Idea' | 'MVP' | 'Early Traction';
  domain: string;
  lookingFor: string[];
  founder: string;
  campus: string;
  createdAt: string;
  isSample?: boolean;
}

export interface MindNutrientTopic {
  id: string;
  title: string;
  pillar: 'AI & Tech' | 'Finance & Valuation' | 'Business Strategy' | 'Product & Growth';
  durationMin: number;
  summary: string;
  takeaway: string;
}

export interface LeaderboardEntry {
  id: string;
  name: string;
  campus: string;
  streakRank: string;
  points: number;
  sessions: number;
  isCurrentUser?: boolean;
}

export const INITIAL_EVENTS: CommunityEvent[] = [
  {
    id: 'evt-fluency-sat',
    title: 'Weekend Fluency Micro-Batch (4-Speaker Room)',
    category: 'speaking',
    format: 'Online',
    dateIso: '2026-12-26',
    startTime: '18:00',
    durationMin: 60,
    audience: 'Students & Beginners',
    summary: 'Small 4-person impromptu speaking room with peer pacing feedback, JAM sprints, and supportive coaching.',
    status: 'Weekly Recurring',
    registerUrl: 'https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0',
    isSampleSchedule: true,
  },
  {
    id: 'evt-turncoat',
    title: 'Turncoat Debate Arena — Switch Sides Live',
    category: 'debate',
    format: 'Online',
    dateIso: '2026-12-27',
    startTime: '19:30',
    durationMin: 75,
    audience: 'All Streams & Professionals',
    summary: 'Argue both sides of a sharp contemporary motion on cue. Earns progression on the pause-on-loss Streak Ladder.',
    status: 'Weekly Recurring',
    registerUrl: 'https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0',
    isSampleSchedule: true,
  },
  {
    id: 'evt-intl-meet',
    title: 'InteractUp International Monthly Global Meet',
    category: 'global',
    format: 'Online',
    dateIso: '2027-01-03',
    startTime: '17:00',
    durationMin: 90,
    audience: 'Global Youth Delegates',
    summary: 'Cross-border dialogue connecting student delegates and young professionals across time zones.',
    status: 'Monthly',
    registerUrl: 'https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0',
    isSampleSchedule: true,
  },
  {
    id: 'evt-mind-nutrients',
    title: 'Mind Nutrients Sprint: 6 Frameworks in 60 Minutes',
    category: 'workshop',
    format: 'Online',
    dateIso: '2027-01-09',
    startTime: '11:00',
    durationMin: 60,
    audience: 'Invite-Only Peer Circle',
    summary: 'Six builders each teach one high-density concept across AI tools, financial valuation, or strategy in 10 minutes.',
    status: 'Upcoming',
    registerUrl: 'https://forms.gle/HPDf9FKAobU9k91t7',
    isSampleSchedule: true,
  },
  {
    id: 'evt-startup-pitch',
    title: 'Startup Launchpad Feedback & MVP Roast',
    category: 'startup',
    format: 'Hybrid',
    dateIso: '2027-01-16',
    startTime: '16:00',
    durationMin: 90,
    audience: 'Founders & Co-Builders',
    summary: 'Zero-ego pitch night where early-stage founders stress-test MVPs, pricing, and positioning with peers.',
    status: 'Upcoming',
    registerUrl: '/startup',
    isSampleSchedule: true,
  },
  {
    id: 'evt-delhi-immersion',
    title: 'New Delhi University Immersion Cohort Window',
    category: 'workshop',
    format: 'New Delhi',
    dateIso: '2027-01-24',
    startTime: '09:00',
    durationMin: 480,
    audience: 'Partner Colleges (20+ Students)',
    summary: 'Customizable 2–7 day experiential learning edition featuring the Real Delhi Market Challenge and 10 mind games.',
    status: 'Upcoming',
    registerUrl: '/immersion',
    isSampleSchedule: true,
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Impromptu Speaking & Stage Confidence',
    category: 'speaking',
    location: 'Online & Campus Rooms',
    caption: '4-person micro-batches where hesitant speakers take their first uninterrupted 30–60 second floor.',
    accent: 'violet',
    icon: '🎙️',
    tag: 'Fluency Sessions',
  },
  {
    id: 'gal-2',
    title: 'Turncoat & Parliamentary Debates',
    category: 'speaking',
    location: 'Pan-India Chapters',
    caption: 'High-energy debates sharpening structured reasoning, active listening, and calm rebuttal delivery.',
    accent: 'rose',
    icon: '⚡',
    tag: 'Streak Arena',
  },
  {
    id: 'gal-3',
    title: 'Real Delhi Market Challenge',
    category: 'immersion',
    location: 'Connaught Place & NCR',
    caption: 'University cohorts multiply starting seed capital through live pricing, negotiation, and customer discovery.',
    accent: 'amber',
    icon: '🏛️',
    tag: 'Delhi Immersion',
  },
  {
    id: 'gal-4',
    title: 'Pan-India Mystery & Stock Audits',
    category: 'projects',
    location: '45+ Campus Hubs',
    caption: 'Multidisciplinary student taskforces executing structured CX, fixed asset, and warehouse inventory audits.',
    accent: 'emerald',
    icon: '📊',
    tag: 'Live Projects',
  },
  {
    id: 'gal-5',
    title: 'International Youth Roundtables',
    category: 'global',
    location: 'Global Online Summits',
    caption: 'Monthly delegates exchanging perspectives across cultures, careers, and emerging global themes.',
    accent: 'cyan',
    icon: '🌍',
    tag: 'Global Meets',
  },
  {
    id: 'gal-6',
    title: 'Connect Circle & Social Drives',
    category: 'immersion',
    location: 'City Chapters',
    caption: 'Warm peer check-ins alongside InteractUp Social school mentorship and civic outreach drives.',
    accent: 'rose',
    icon: '🤍',
    tag: 'Community Care',
  },
];

export const INITIAL_ANNOUNCEMENTS: AnnouncementItem[] = [
  {
    id: 'ann-1',
    title: 'New Weekend Fluency Batch Slots Open (Zero Fee)',
    category: 'Batch Slot',
    priority: 'high',
    date: 'Dec 2026',
    body: 'Small 4-speaker cohorts are open for students across Engineering, Medical, Law, Management, Commerce, and Arts.',
    ctaLabel: 'Find Your Circle',
    ctaTo: '/find-your-circle',
  },
  {
    id: 'ann-2',
    title: 'University Immersion Booking Window — Q1 2027 (New Delhi)',
    category: 'Update',
    priority: 'high',
    date: 'Dec 2026',
    body: 'Partner colleges can reserve customizable 2–7 day cohorts (20+ students) starting from ₹3,000/student/day.',
    ctaLabel: 'Open Budget Estimator',
    ctaTo: '/immersion',
  },
  {
    id: 'ann-3',
    title: 'Pan-India Campus Research & Audit Expression of Interest',
    category: 'Live Project',
    priority: 'normal',
    date: 'Dec 2026',
    body: 'Vetted student coordinators across Tier-1, Tier-2, and Tier-3 cities can register interest for upcoming corporate sprints.',
    ctaLabel: 'Explore Live Projects',
    ctaTo: '/live-projects',
  },
  {
    id: 'ann-4',
    title: 'Delhi NCR, Mumbai & Bengaluru Chapter Mixers',
    category: 'City Meetup',
    priority: 'normal',
    date: 'Dec 2026',
    body: 'Informal Connect Circle hangouts and peer networking updates are coordinated through the official WhatsApp community.',
    ctaLabel: 'View Events',
    ctaTo: '/events',
  },
];

export const COMMITTEE_MEMBERS: CommitteeMember[] = [
  {
    id: 'cm-1',
    name: 'Sample Lead — National Ops',
    role: 'Ecosystem Coordinator',
    wing: 'National Core',
    campus: 'Delhi NCR Hub',
    term: '2026–27',
    initials: 'NC',
    bio: 'Coordinates cross-campus events, national debate calendars, and chapter onboarding workflows.',
    isSample: true,
  },
  {
    id: 'cm-2',
    name: 'Sample Lead — Fluency',
    role: 'Speaking & Debate Head',
    wing: 'Speaking & Fluency',
    campus: 'Mumbai Circle',
    term: '2026–27',
    initials: 'SF',
    bio: 'Designs weekly 4-person fluency batch curricula, JAM prompts, and Turncoat adjudication rubrics.',
    isSample: true,
  },
  {
    id: 'cm-3',
    name: 'Sample Lead — Audits',
    role: 'Live Projects Lead',
    wing: 'Live Projects',
    campus: 'Bengaluru Hub',
    term: '2026–27',
    initials: 'LP',
    bio: 'Oversees QA standards for Mystery, Fixed Asset, Stock Audits, and campus research execution.',
    isSample: true,
  },
  {
    id: 'cm-4',
    name: 'Sample Lead — Global',
    role: 'International Delegates Chair',
    wing: 'International',
    campus: 'Global Online Wing',
    term: '2026–27',
    initials: 'IN',
    bio: 'Hosts monthly cross-border youth roundtables and annual international summit delegations.',
    isSample: true,
  },
  {
    id: 'cm-5',
    name: 'Sample Lead — Product',
    role: 'Tech & Growth Lead',
    wing: 'Tech & Growth',
    campus: 'Pune Chapter',
    term: '2025–26',
    initials: 'TG',
    bio: 'Maintains interactive community tools, brand systems, and student builder workflows.',
    isSample: true,
  },
  {
    id: 'cm-6',
    name: 'Sample Lead — Chapters',
    role: 'Campus Partnerships Lead',
    wing: 'National Core',
    campus: 'Jaipur / North Hub',
    term: '2025–26',
    initials: 'CP',
    bio: 'Supports partner universities launching official InteractUp chapters and immersion cohorts.',
    isSample: true,
  },
];

export const INITIAL_STARTUPS: StartupPitch[] = [
  {
    id: 'stp-1',
    name: 'PitchDeck Coach (Sample)',
    tagline: 'Peer-reviewed pitch timing & clarity drills for student founders preparing demo days.',
    stage: 'MVP',
    domain: 'EdTech',
    lookingFor: ['Frontend Builder', 'Growth Lead'],
    founder: 'Sample Founder A',
    campus: 'Delhi NCR',
    createdAt: '2026-12-10',
    isSample: true,
  },
  {
    id: 'stp-2',
    name: 'CampusShelf (Sample)',
    tagline: 'Hyperlocal textbook, lab-kit, and study-note exchange built across university hostels.',
    stage: 'Early Traction',
    domain: 'Marketplace',
    lookingFor: ['Campus Ambassadors', 'Product Designer'],
    founder: 'Sample Founder B',
    campus: 'Bengaluru',
    createdAt: '2026-12-12',
    isSample: true,
  },
  {
    id: 'stp-3',
    name: 'MicroAudit Flow (Sample)',
    tagline: 'Mobile checklist workflow helping small retail chains organize branch CX audits.',
    stage: 'Idea',
    domain: 'SaaS / Ops',
    lookingFor: ['Technical Co-Founder', 'Ops Partner'],
    founder: 'Sample Founder C',
    campus: 'Mumbai',
    createdAt: '2026-12-15',
    isSample: true,
  },
];

export const MIND_NUTRIENT_TOPICS: MindNutrientTopic[] = [
  {
    id: 'mn-1',
    title: 'Unit Economics & DCF Intuition in 10 Minutes',
    pillar: 'Finance & Valuation',
    durationMin: 10,
    summary: 'Break down LTV/CAC, gross margins, and discounted cash flow assumptions without spreadsheet overload.',
    takeaway: 'Ask whether growth compounds cash flow or just subsidies.',
  },
  {
    id: 'mn-2',
    title: 'Applied AI Workflows for Students & Operators',
    pillar: 'AI & Tech',
    durationMin: 10,
    summary: 'Practical prompt evaluation, automation habits, and separating hype from durable tooling.',
    takeaway: 'Automate repeatable prep; keep human judgment in the loop.',
  },
  {
    id: 'mn-3',
    title: 'First-Principles Strategy & Moat Teardowns',
    pillar: 'Business Strategy',
    durationMin: 10,
    summary: 'Analyze how real brands win switching costs, distribution loops, and pricing power.',
    takeaway: 'Distribution often beats product feature count in early markets.',
  },
  {
    id: 'mn-4',
    title: 'Rapid Hypothesis Testing for New MVPs',
    pillar: 'Product & Growth',
    durationMin: 10,
    summary: 'Design 48-hour validation experiments before writing production code or spending ad budget.',
    takeaway: 'Measure real behavior and commitments, not polite compliments.',
  },
  {
    id: 'mn-5',
    title: 'Structured Pyramid Principle Communication',
    pillar: 'Business Strategy',
    durationMin: 10,
    summary: 'Lead with the answer, stack 3 supporting pillars, and trim filler words under pressure.',
    takeaway: 'Executive clarity respects the listener’s time.',
  },
  {
    id: 'mn-6',
    title: 'Personal Finance Foundations for Early Careers',
    pillar: 'Finance & Valuation',
    durationMin: 10,
    summary: 'Emergency buffers, compounding timelines, and risk discipline for students and new grads.',
    takeaway: 'Habit consistency outweighs timing attempts.',
  },
];

export const SAMPLE_LEADERBOARD: LeaderboardEntry[] = [
  { id: 'lb-1', name: 'Aarav Mehta (Sample)', campus: 'Delhi NCR', streakRank: 'Gold 1', points: 1420, sessions: 18 },
  { id: 'lb-2', name: 'Ananya Sharma (Sample)', campus: 'Mumbai', streakRank: 'Silver 1', points: 1180, sessions: 15 },
  { id: 'lb-3', name: 'Ishita Nair (Sample)', campus: 'Pune', streakRank: 'Silver 1', points: 1040, sessions: 13 },
  { id: 'lb-4', name: 'Rohan Verma (Sample)', campus: 'Bengaluru', streakRank: 'Silver 2', points: 890, sessions: 11 },
  { id: 'lb-5', name: 'Kabir Malhotra (Sample)', campus: 'Kolkata', streakRank: 'Bronze 1', points: 720, sessions: 9 },
];

// Compatibility exports for the local preview consoles introduced by the
// Motion3D work. The main community pages use the canonical names above.
export const COMMUNITY_EVENTS = [
  { id: 'evt-weekend', title: 'Weekend Fluency Micro-Batch', category: 'Speaking Jam', mode: 'Online', date: 'Dec 26, 2026', spots: '18 spots left', tile: '#3fe0c5', icon: '🎙️', status: 'Upcoming' },
  { id: 'evt-turncoat', title: 'Turncoat Debate Arena', category: 'Competition', mode: 'Online', date: 'Dec 27, 2026', spots: '24 spots left', tile: '#c9a7ff', icon: '⚔️', status: 'Upcoming' },
  { id: 'evt-blueprint', title: 'Blueprint Syndicate Demo Night', category: 'Startup', mode: 'Hybrid', date: 'Jan 3, 2027', spots: '12 spots left', tile: '#f6d400', icon: '🚀', status: 'Upcoming' },
];
export type StartupListing = {
  id: string;
  name: string;
  domain: string;
  founder: string;
  stage: StartupPitch['stage'];
  pitch?: string;
  seeking?: string;
  tile?: string;
};

export const LEADERBOARD_ENTRIES = SAMPLE_LEADERBOARD.map((entry, index) => ({
  rank: index + 1,
  name: entry.name,
  campus: entry.campus,
  tier: entry.streakRank,
  xp: entry.points,
  streak: entry.sessions,
}));

export const CAREER_VAULT_RESOURCES = [
  { id: 'cv-1', title: 'Impromptu Speaking Starter Kit', category: 'Speaking', readTime: '8 min' },
  { id: 'cv-2', title: 'Build a proof-of-work portfolio', category: 'Career', readTime: '12 min' },
  { id: 'cv-3', title: 'Run better peer feedback loops', category: 'Leadership', readTime: '6 min' },
];
