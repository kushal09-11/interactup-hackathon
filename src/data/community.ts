export interface CommunityEvent {
  id: string;
  title: string;
  tagline: string;
  date: string;
  isoDate: string;
  mode: 'Online Global' | 'Hybrid • New Delhi' | 'Pan-India Campuses';
  category: 'Competition' | 'Speaking Jam' | 'Immersion' | 'Startup';
  spots: string;
  status: 'Open' | 'Filling Fast' | 'Completed';
  tile: string;
  icon: string;
  description: string;
  ctaUrl: string;
}

export const COMMUNITY_EVENTS: CommunityEvent[] = [
  {
    id: 'evt-nexus-2026',
    title: 'InteractUp Nexus National Hackathon',
    tagline: 'Design, case execution & personal branding sprint',
    date: 'Jan 18, 2027 • 10:00 AM IST',
    isoDate: '2027-01-18T10:00:00+05:30',
    mode: 'Online Global',
    category: 'Competition',
    spots: '1,200+ Builders Registered',
    status: 'Open',
    tile: '#ff4b3a',
    icon: '⚡',
    description:
      'National-level UI/UX, product strategy, and storytelling sprint judged by founders, designers, and speaking coaches across India.',
    ctaUrl: 'https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0',
  },
  {
    id: 'evt-strat-x',
    title: 'STRAT-X Management Simulation',
    tagline: 'Boardroom pitches, crisis PR & turncoat rounds',
    date: 'Jan 25, 2027 • 6:00 PM IST',
    isoDate: '2027-01-25T18:00:00+05:30',
    mode: 'Pan-India Campuses',
    category: 'Competition',
    spots: '42 Teams Left',
    status: 'Filling Fast',
    tile: '#c9a7ff',
    icon: '♟️',
    description:
      'Multi-round case league combining mock press conferences, financial tradeoffs, and rapid 90-second executive rebuttals.',
    ctaUrl: 'https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0',
  },
  {
    id: 'evt-fluency-jam',
    title: 'Weekend Fluency Micro-Batch #48',
    tagline: '4-speaker zero-judgement JAM & extempore room',
    date: 'Dec 21, 2026 • 7:30 PM IST',
    isoDate: '2026-12-21T19:30:00+05:30',
    mode: 'Online Global',
    category: 'Speaking Jam',
    spots: '16 Micro-Slots Open',
    status: 'Open',
    tile: '#3fe0c5',
    icon: '🎙️',
    description:
      'Step out of stage anxiety inside capped 4-person cohorts. Real-time pacing, filler-word tracking & empathetic peer coaching.',
    ctaUrl: '/speak-booth',
  },
  {
    id: 'evt-delhi-immersion',
    title: 'New Delhi University Immersion Cohort',
    tagline: '2–7 day live market challenge & cultural labs',
    date: 'Feb 12, 2027 • 9:00 AM IST',
    isoDate: '2027-02-12T09:00:00+05:30',
    mode: 'Hybrid • New Delhi',
    category: 'Immersion',
    spots: '20+ Students / Batch',
    status: 'Open',
    tile: '#ffb000',
    icon: '🏛️',
    description:
      'Hands-on field challenges, 10 curated mind games, corporate visits, accommodation, meals & guided Delhi landmarks from ₹3,000/day.',
    ctaUrl: '/immersion',
  },
  {
    id: 'evt-blueprint-pitch',
    title: 'Blueprint Syndicate Pitch Night',
    tagline: 'Test MVPs globally & match with co-founders',
    date: 'Jan 09, 2027 • 8:00 PM IST',
    isoDate: '2027-01-09T20:00:00+05:30',
    mode: 'Online Global',
    category: 'Startup',
    spots: '8 Pitch Slots Left',
    status: 'Filling Fast',
    tile: '#9ff27a',
    icon: '🚀',
    description:
      'Three-minute lightning pitches followed by brutal-yet-kind feedback from global operators, engineers & student founders.',
    ctaUrl: '/startup',
  },
  {
    id: 'evt-intl-meet-dec',
    title: 'InteractUp International Global Meet',
    tagline: 'Cross-timezone storytelling & networking circle',
    date: 'Nov 29, 2026 • Completed',
    isoDate: '2026-11-29T19:00:00+05:30',
    mode: 'Online Global',
    category: 'Speaking Jam',
    spots: '310+ Attendees',
    status: 'Completed',
    tile: '#8ad1ff',
    icon: '🌍',
    description:
      'Speakers from India, London, Dubai, Singapore, and Toronto collaborated on impromptu stories and leadership debates.',
    ctaUrl: '/gallery',
  },
];

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Talks' | 'Battles' | 'Videos' | 'Workshops';
  campus: string;
  date: string;
  tile: string;
  icon: string;
  caption: string;
  highlightMetric: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Grand Turncoat Debate Finals',
    category: 'Battles',
    campus: 'Delhi NCR Chapter',
    date: 'Nov 2026',
    tile: '#ff4b3a',
    icon: '⚔️',
    caption: '180 finalists flipped positions mid-sentence every 45 seconds under live audience voting.',
    highlightMetric: '180 Speakers',
  },
  {
    id: 'gal-2',
    title: 'Zero-to-Stage Confidence Workshop',
    category: 'Workshops',
    campus: 'Mumbai & Pune Hubs',
    date: 'Oct 2026',
    tile: '#3fe0c5',
    icon: '🎤',
    caption: 'Interactive breathing, voice modulation, and eye-contact drills for first-time speakers.',
    highlightMetric: '96% Confidence Lift',
  },
  {
    id: 'gal-3',
    title: 'Founder Fireside: Building from Dorms',
    category: 'Talks',
    campus: 'Global Virtual Stage',
    date: 'Oct 2026',
    tile: '#c9a7ff',
    icon: '🔥',
    caption: 'Unfiltered conversation on MVP testing, pitching investors, and handling failure loudly.',
    highlightMetric: '420 Live Viewers',
  },
  {
    id: 'gal-4',
    title: '30-Second Viral Reel Challenge',
    category: 'Videos',
    campus: 'Pan-India Online',
    date: 'Sep 2026',
    tile: '#ffb000',
    icon: '🎬',
    caption: 'Members transformed raw extempore prompts into crisp high-retention LinkedIn & IG reels.',
    highlightMetric: '2.4M Impressions',
  },
  {
    id: 'gal-5',
    title: 'Mind Nutrients AI & Valuation Sprint',
    category: 'Workshops',
    campus: 'Bengaluru Cohort',
    date: 'Sep 2026',
    tile: '#9ff27a',
    icon: '🧠',
    caption: 'Six builders decoded DCF models, SaaS unit economics, and agentic AI workflows in 60 minutes.',
    highlightMetric: '6 Frameworks / Hr',
  },
  {
    id: 'gal-6',
    title: 'Mock Press Crisis Battle',
    category: 'Battles',
    campus: 'Kolkata & Hyderabad',
    date: 'Aug 2026',
    tile: '#ff8fd0',
    icon: '📰',
    caption: 'Spokespersons defended fictional brand scandals against relentless rapid-fire media questions.',
    highlightMetric: '24 Teams',
  },
  {
    id: 'gal-7',
    title: 'Storytelling Under the Spotlight',
    category: 'Talks',
    campus: 'New Delhi Immersion',
    date: 'Aug 2026',
    tile: '#4aa3ff',
    icon: '✨',
    caption: 'Personal transformation narratives delivered by students across Engineering, Law & Arts.',
    highlightMetric: '65 Stories',
  },
  {
    id: 'gal-8',
    title: 'Street Pitch Market Challenge',
    category: 'Videos',
    campus: 'Connaught Place, Delhi',
    date: 'Jul 2026',
    tile: '#ff6a1a',
    icon: '📹',
    caption: 'Student teams pitched live product concepts to real shoppers and captured customer validation.',
    highlightMetric: '300+ Interviews',
  },
];

export interface AnnouncementItem {
  id: string;
  title: string;
  category: 'Batch Slot' | 'City Meetup' | 'Competition' | 'Partnership';
  date: string;
  pinned?: boolean;
  body: string;
  actionLabel: string;
  actionUrl: string;
  accent: 'violet' | 'cyan' | 'emerald' | 'amber' | 'rose';
}

export const INITIAL_ANNOUNCEMENTS: AnnouncementItem[] = [
  {
    id: 'ann-1',
    title: 'Fluency Micro-Batch #48 Registrations Live',
    category: 'Batch Slot',
    date: 'Dec 18, 2026',
    pinned: true,
    body: 'Four weekend rooms (4 speakers per room) are now open. Zero fees, live pacing scorecard & Streak Arena XP credit.',
    actionLabel: 'Practice in Booth',
    actionUrl: '/speak-booth',
    accent: 'cyan',
  },
  {
    id: 'ann-2',
    title: 'Pan-India Mystery Audit Cohort — 6 Cities Added',
    category: 'Partnership',
    date: 'Dec 15, 2026',
    pinned: true,
    body: 'We are recruiting vetted student auditors in Jaipur, Chandigarh, Indore, Kochi, Bhubaneswar & Nagpur for Q1 brand drives.',
    actionLabel: 'Explore Live Projects',
    actionUrl: '/live-projects',
    accent: 'emerald',
  },
  {
    id: 'ann-3',
    title: 'Delhi NCR Coffee & Debate Mixer',
    category: 'City Meetup',
    date: 'Dec 12, 2026',
    body: 'Offline Sunday meetup near Rajiv Chowk for students, founders & working professionals. Bring one bold opinion.',
    actionLabel: 'Join WhatsApp Group',
    actionUrl: 'https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0',
    accent: 'amber',
  },
  {
    id: 'ann-4',
    title: 'STRAT-X Case Competition Rulebook Released',
    category: 'Competition',
    date: 'Dec 08, 2026',
    body: 'Teams of 2–3 from any college or discipline can register. Finals include live mock press & turncoat defense rounds.',
    actionLabel: 'View Events',
    actionUrl: '/events',
    accent: 'rose',
  },
];

export interface CommitteeMember {
  id: string;
  name: string;
  role: string;
  department: 'Core Leadership' | 'Programs & Speaking' | 'Corporate & Projects' | 'Tech & Growth';
  tenure: '2025–26' | '2024–25';
  city: string;
  highlight: string;
  tile: string;
  initials: string;
}

export const COMMITTEE_MEMBERS: CommitteeMember[] = [
  { id: 'c1', name: 'Aarav Mehta', role: 'Founder & Ecosystem Lead', department: 'Core Leadership', tenure: '2025–26', city: 'New Delhi', highlight: 'Scaled 45+ campus chapters & 6,000+ free speakers.', tile: '#f6d400', initials: 'AM' },
  { id: 'c2', name: 'Diya Kulkarni', role: 'Head of Global Meets', department: 'Programs & Speaking', tenure: '2025–26', city: 'Mumbai', highlight: 'Hosted 18+ international cross-timezone speaking circles.', tile: '#3fe0c5', initials: 'DK' },
  { id: 'c3', name: 'Kabir Sharma', role: 'Director of Live Projects', department: 'Corporate & Projects', tenure: '2025–26', city: 'Bengaluru', highlight: 'Led 14 Pan-India mystery, stock & market research audits.', tile: '#9ff27a', initials: 'KS' },
  { id: 'c4', name: 'Naina Verma', role: 'Mind Nutrients Curator', department: 'Programs & Speaking', tenure: '2025–26', city: 'Pune', highlight: 'Designed 50+ rapid 10-minute AI & valuation sprints.', tile: '#c9a7ff', initials: 'NV' },
  { id: 'c5', name: 'Rohan Nair', role: 'Head of Product & Tech', department: 'Tech & Growth', tenure: '2025–26', city: 'Kochi', highlight: 'Built 30s Speaker Booth diagnostics & Streak Arena.', tile: '#4aa3ff', initials: 'RN' },
  { id: 'c6', name: 'Sanya Kapoor', role: 'Partnerships & Immersion Lead', department: 'Corporate & Projects', tenure: '2025–26', city: 'New Delhi', highlight: 'Curated New Delhi University Immersion cohorts.', tile: '#ff4b3a', initials: 'SK' },
  { id: 'c7', name: 'Vikram Joshi', role: 'Past Chapter President', department: 'Core Leadership', tenure: '2024–25', city: 'Jaipur', highlight: 'Established North-India debate league & mentor ring.', tile: '#ffb000', initials: 'VJ' },
  { id: 'c8', name: 'Meera Iyer', role: 'Past Fluency Lead', department: 'Programs & Speaking', tenure: '2024–25', city: 'Chennai', highlight: 'Launched the 4-person micro-batch format.', tile: '#ff8fd0', initials: 'MI' },
];

export interface StartupListing {
  id: string;
  name: string;
  stage: 'Idea' | 'MVP' | 'Early Traction';
  domain: string;
  founder: string;
  pitch: string;
  seeking: string;
  tile: string;
}

export const INITIAL_STARTUPS: StartupListing[] = [
  {
    id: 'st-1',
    name: 'PitchPulse AI',
    stage: 'MVP',
    domain: 'EdTech / Voice',
    founder: 'Karan & Team',
    pitch: 'Instant body-language & cadence coaching for college placement mock interviews.',
    seeking: 'Growth Marketer & Campus Pilots',
    tile: '#3fe0c5',
  },
  {
    id: 'st-2',
    name: 'AuditMesh',
    stage: 'Early Traction',
    domain: 'B2B Ops',
    founder: 'Tanvi S.',
    pitch: 'Verified student auditor network helping retail brands complete 48-hour shelf checks Pan-India.',
    seeking: 'Enterprise Sales Partner',
    tile: '#9ff27a',
  },
  {
    id: 'st-3',
    name: 'DeckDrop',
    stage: 'Idea',
    domain: 'Creator Tools',
    founder: 'Siddharth R.',
    pitch: 'Turns 60-second voice notes into carousel-ready LinkedIn posts and pitch slides.',
    seeking: 'Frontend Engineer Co-founder',
    tile: '#c9a7ff',
  },
];

export const MIND_NUTRIENT_SPRINTS = [
  { id: 'mn-1', week: 'Week 49', topic: 'Unit Economics & SaaS Valuation Basics', host: 'Finance Circle', level: 'Intermediate', day: 'Sat • 8:00 PM IST', tile: '#ffb000' },
  { id: 'mn-2', week: 'Week 50', topic: 'Agentic AI Workflows for Non-Coders', host: 'Tech & AI Pod', level: 'All Levels', day: 'Sat • 8:00 PM IST', tile: '#3fe0c5' },
  { id: 'mn-3', week: 'Week 51', topic: 'Pricing Psychology & GTM Playbooks', host: 'Strategy Pod', level: 'Intermediate', day: 'Sat • 8:00 PM IST', tile: '#ff4b3a' },
  { id: 'mn-4', week: 'Week 52', topic: 'Personal Investing: Index, Bonds & Risk', host: 'Wealth Circle', level: 'Beginner', day: 'Sat • 8:00 PM IST', tile: '#9ff27a' },
  { id: 'mn-5', week: 'Week 53', topic: 'B2B Cold Outreach That Actually Converts', host: 'Founder Pod', level: 'All Levels', day: 'Sat • 8:00 PM IST', tile: '#c9a7ff' },
  { id: 'mn-6', week: 'Week 54', topic: 'Executive Storytelling with Data Charts', host: 'Speaking Pod', level: 'All Levels', day: 'Sat • 8:00 PM IST', tile: '#8ad1ff' },
];

export const LEADERBOARD_ENTRIES = [
  { rank: 1, name: 'Ananya Rao', campus: 'SRCC Delhi', tier: 'Gold 1', streak: 19, xp: 4820 },
  { rank: 2, name: 'Pranav Kulkarni', campus: 'COEP Pune', tier: 'Gold 2', streak: 16, xp: 4410 },
  { rank: 3, name: 'Riya Chatterjee', campus: 'Jadavpur Univ', tier: 'Gold 3', streak: 14, xp: 3980 },
  { rank: 4, name: 'Devansh Patel', campus: 'Nirma Univ', tier: 'Silver 1', streak: 11, xp: 3540 },
  { rank: 5, name: 'Zoya Khan', campus: 'Christ Bengaluru', tier: 'Silver 1', streak: 9, xp: 3190 },
];

export const CAREER_VAULT_RESOURCES = [
  { id: 'cv-1', title: '30-Second Impromptu Answer Frameworks (PREP, STAR, Past-Present-Future)', category: 'Speaking', readTime: '4 min' },
  { id: 'cv-2', title: 'Cold DM & Referral Scripts That Get 40%+ Replies on LinkedIn', category: 'Career', readTime: '5 min' },
  { id: 'cv-3', title: 'Mystery & Retail Audit Field Execution Checklist (Pan-India SOP)', category: 'Live Projects', readTime: '6 min' },
  { id: 'cv-4', title: 'AI Prompt Library for Case Competitions & Market Sizing', category: 'AI & Tools', readTime: '7 min' },
];
