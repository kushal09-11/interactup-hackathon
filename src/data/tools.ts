export type SpeakingMode = 'impromptu' | 'jam' | 'debate' | 'storytelling';

export interface SpeakingModeConfig {
  id: SpeakingMode;
  label: string;
  durationSec: number;
  tagline: string;
  topics: string[];
}

export const SPEAKING_MODES: SpeakingModeConfig[] = [
  {
    id: 'impromptu',
    label: 'Impromptu (30s)',
    durationSec: 30,
    tagline: 'Spontaneous Gen-Z & leadership prompts to shatter hesitation.',
    topics: [
      'Why AI cannot replace human empathy in leadership',
      'Should college attendance be replaced by live project output?',
      'One failure that taught you more than any textbook',
      'Why learning to speak clearly beats having the highest CGPA',
      'If you had 60 seconds to pitch India to global founders',
      'Social media connection vs real-world community friendship',
      'The single habit separating builders from spectators',
    ],
  },
  {
    id: 'jam',
    label: 'JAM Sprint (45s)',
    durationSec: 45,
    tagline: 'Just-A-Minute discipline: zero hesitation, zero repetition, full energy.',
    topics: [
      'Remote work kills mentorship—or democratizes opportunity?',
      'Why every engineer needs storytelling and every artist needs strategy',
      'Money vs meaning in your first job out of campus',
      'Can student clubs actually prepare you for boardrooms?',
      'The myth of overnight startup success in Tier-1 and Tier-2 cities',
    ],
  },
  {
    id: 'debate',
    label: 'Turncoat Debate (45s)',
    durationSec: 45,
    tagline: 'Argue both sides cleanly—sharp logic, crisp transitions.',
    topics: [
      'Generalists will outperform specialists in the AI decade',
      'Unpaid campus internships should be banned vs treated as live labs',
      'Personal branding on LinkedIn: authentic portfolio or performative noise?',
      'University degrees matter less than proof-of-work communities',
    ],
  },
  {
    id: 'storytelling',
    label: 'Storytelling (60s)',
    durationSec: 60,
    tagline: 'Hook, tension, and takeaway—command the room with narrative.',
    topics: [
      'Tell the story of the first time you spoke in front of strangers',
      'Describe a moment a mentor or peer changed your trajectory',
      'Pitch a future India you want to help build by 2035',
      'Narrate an unexpected lesson from a campus or city travel experience',
    ],
  },
];

export const FILLER_WORDS = [
  'um',
  'uh',
  'like',
  'you know',
  'basically',
  'actually',
  'literally',
  'sort of',
  'kind of',
  'so yeah',
];

export interface StreakLevel {
  index: number;
  name: string;
  badge: string;
  tierColor: string;
  tierClass: 'bronze' | 'silver' | 'gold';
  winsRequiredLabel: string;
}

export const STREAK_LEVELS: StreakLevel[] = [
  { index: 0, name: 'Bronze 2', badge: 'Bronze Medal Level 2', tierColor: '#cd7f32', tierClass: 'bronze', winsRequiredLabel: '1 Win' },
  { index: 1, name: 'Bronze 1', badge: 'Bronze Medal Level 1', tierColor: '#d98a3b', tierClass: 'bronze', winsRequiredLabel: '2 Wins' },
  { index: 2, name: 'Silver 2', badge: 'Silver Medal Level 2', tierColor: '#94a3b8', tierClass: 'silver', winsRequiredLabel: '3 Wins' },
  { index: 3, name: 'Silver 1', badge: 'Silver Medal Level 1', tierColor: '#cbd5e1', tierClass: 'silver', winsRequiredLabel: '4 Wins' },
  { index: 4, name: 'Gold 2', badge: 'Gold Medal Level 2', tierColor: '#eab308', tierClass: 'gold', winsRequiredLabel: '5 Wins' },
  { index: 5, name: 'Gold 1', badge: 'Gold Medal Level 1 (Max)', tierColor: '#fde047', tierClass: 'gold', winsRequiredLabel: '6 Wins' },
];

export type AccomplishmentType = 'fluency' | 'streak' | 'casing' | 'wellness' | 'startup';
export type PostTone = 'authentic' | 'bold' | 'story';

export const ACCOMPLISHMENT_OPTIONS: { id: AccomplishmentType; label: string; emoji: string; defaultHashtags: string[] }[] = [
  {
    id: 'fluency',
    label: 'Completed weekly Fluency Debate Session',
    emoji: '🎙️',
    defaultHashtags: ['#InteractUp', '#PublicSpeaking', '#StageConfidence', '#ImpromptuSpeaking', '#GenZBuilders'],
  },
  {
    id: 'streak',
    label: 'Unlocked verified Streak Rewards Certificate',
    emoji: '🎖️',
    defaultHashtags: ['#InteractUp', '#StreakArena', '#Consistency', '#SoftSkills', '#VerifiedGrowth'],
  },
  {
    id: 'casing',
    label: 'Solved a corporate case study / live project sprint',
    emoji: '📊',
    defaultHashtags: ['#InteractUp', '#LiveProjects', '#ProblemSolving', '#Leadership', '#CampusToCorporate'],
  },
  {
    id: 'wellness',
    label: 'Shared a wellness milestone in Connect Circle',
    emoji: '🤍',
    defaultHashtags: ['#InteractUp', '#ConnectCircle', '#PeerSupport', '#CommunityFirst', '#GrowthMindset'],
  },
  {
    id: 'startup',
    label: 'Pitched a co-created startup idea at Hub',
    emoji: '🚀',
    defaultHashtags: ['#InteractUp', '#StartupLaunchpad', '#Founders', '#MVP', '#YouthInnovation'],
  },
];

export interface QuizQuestion {
  id: 'profile' | 'priority' | 'commitment';
  stepNumber: number;
  question: string;
  options: { id: string; label: string; hint: string }[];
}

export const MATCHMAKER_QUESTIONS: QuizQuestion[] = [
  {
    id: 'profile',
    stepNumber: 1,
    question: '1. What is your current profile?',
    options: [
      { id: 'ug', label: 'Undergraduate Student (All Streams & Disciplines)', hint: 'Engineering, Medical, Law, Commerce, Arts & Sciences' },
      { id: 'pg', label: 'Postgraduate or Specialized Degree (Any Field)', hint: 'MBA, Masters, Research & Specialized Tracks' },
      { id: 'founder', label: 'Early Stage Founder or Entrepreneur', hint: 'Testing MVPs, finding co-founders, pitching' },
      { id: 'pro', label: 'General Corporate Working Professional', hint: 'Domain circles, referrals, leadership & investments' },
      { id: 'creative', label: 'Creative Writer, Actor, or Artist', hint: 'Storytelling, vocal projection, stage expression' },
    ],
  },
  {
    id: 'priority',
    stepNumber: 2,
    question: '2. What is your highest upskilling priority?',
    options: [
      { id: 'speaking', label: 'Impromptu Speaking, Stage Fear & Fluency', hint: 'Speak Booth, JAM, Debate & Theatre rounds' },
      { id: 'branding', label: 'Personal Branding & LinkedIn Networks', hint: 'Profile authority, referrals & career growth' },
      { id: 'wellness', label: 'Mental Wellness, Support & True Friends', hint: 'Warm zero-judgement peer circles' },
      { id: 'analytics', label: 'Structured Problem-Solving, Casework & Analytical Skills', hint: 'Live audits, AI tools, valuations & strategy' },
      { id: 'startup', label: 'Pitching Startups & Raising Venture Funding', hint: 'Founders syndicate, expos & co-building' },
    ],
  },
  {
    id: 'commitment',
    stepNumber: 3,
    question: '3. What is your weekly commitment capability?',
    options: [
      { id: 'high', label: 'Highly consistent: Active weekly meetings', hint: 'Ready for structured cohorts & live execution' },
      { id: 'medium', label: 'Flexible: Bi-weekly workshops & panels', hint: 'Balancing academics or full-time work' },
      { id: 'casual', label: 'Casual: Weekend debates & open DMs', hint: 'Drop-in community practice & social mixers' },
    ],
  },
];

export interface SamplePeer {
  id: string;
  name: string;
  avatar: string;
  role: string;
  campus: string;
  desc: string;
  tags: string[];
}

export const SAMPLE_PEERS: SamplePeer[] = [
  {
    id: 'p1',
    name: 'Aarav Mehta',
    avatar: 'AM',
    role: 'B.Tech CSE • Delhi NCR',
    campus: 'DTU Chapter',
    desc: 'Practicing 30s impromptu prompts and building AI prototypes in Blueprint Syndicate.',
    tags: ['SpeakerBooth', 'MindNutrients', 'AI'],
  },
  {
    id: 'p2',
    name: 'Ananya Sharma',
    avatar: 'AS',
    role: 'BA LLB • Mumbai',
    campus: 'NMIMS Circle',
    desc: 'Love Turncoat debates, Theatre expression, and pan-India youth research projects.',
    tags: ['TurncoatDebate', 'TheatreGroup', 'Law'],
  },
  {
    id: 'p3',
    name: 'Rohan Verma',
    avatar: 'RV',
    role: 'Product Analyst • Bengaluru',
    campus: 'Professionals Wing',
    desc: 'Hosting weekend Connect Circles and sharing PM interview teardowns.',
    tags: ['Professionals', 'ConnectCircle', 'Product'],
  },
  {
    id: 'p4',
    name: 'Ishita Nair',
    avatar: 'IN',
    role: 'BBA Finance • Pune',
    campus: 'Symbiosis Hub',
    desc: 'Completed Silver 1 on Streak Arena and leading campus mystery audit cohorts.',
    tags: ['StreakArena', 'LiveProjects', 'Finance'],
  },
  {
    id: 'p5',
    name: 'Kabir Malhotra',
    avatar: 'KM',
    role: 'Early-Stage Founder • Kolkata',
    campus: 'Startup Group',
    desc: 'Testing an EdTech MVP inside Start-Up Group and looking for a design co-founder.',
    tags: ['StartupGroup', 'LinkedInBrand', 'MVP'],
  },
  {
    id: 'p6',
    name: 'Diya Kapoor',
    avatar: 'DK',
    role: 'MBBS Student • Jaipur',
    campus: 'Medical Wing',
    desc: 'Building executive stage presence and volunteering with InteractUp Social.',
    tags: ['FluencyBatch', 'InteractUpSocial', 'Medical'],
  },
];
