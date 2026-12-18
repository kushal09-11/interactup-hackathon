export type InitiativeCategory = 'soft-skills' | 'hard-skills' | 'startups' | 'wellness';

export interface Initiative {
  id: string;
  name: string;
  subtitle: string;
  category: InitiativeCategory;
  categoryLabel: string;
  icon: string;
  cost: string;
  duration: string;
  audience: string;
  description: string;
  details: string;
  benefits: string[];
  applyUrl: string;
  accent: 'violet' | 'cyan' | 'emerald' | 'amber' | 'rose';
}

export const INITIATIVE_FILTERS: { id: 'all' | InitiativeCategory; label: string; emoji: string }[] = [
  { id: 'all', label: 'All Initiatives (13)', emoji: '✨' },
  { id: 'soft-skills', label: 'Soft Skills & Stage', emoji: '🎙️' },
  { id: 'hard-skills', label: 'Hard Skills & Careers', emoji: '📊' },
  { id: 'startups', label: 'Execution & Startups', emoji: '🚀' },
  { id: 'wellness', label: 'Wellness & Global', emoji: '🤍' },
];

export const INITIATIVES: Initiative[] = [
  {
    id: 'core-student-community',
    name: 'Core Student Community',
    subtitle: 'Mock Interviews & Contests',
    category: 'soft-skills',
    categoryLabel: 'Soft Skills & Stage',
    icon: '🎓',
    cost: '100% Free',
    duration: 'Weekly & Monthly Contests',
    audience: 'Students across Engineering, Medical, Law, Management, Commerce & Arts',
    description:
      'Mock interviews, national speaking competitions, and peer learning across every academic stream to build real-world confidence.',
    details:
      'A high-trust interdisciplinary playground where students sharpen communication, compete in structured speaking leagues, and prepare for campus placements and interviews together.',
    benefits: [
      'Live mock interview rooms with peer & mentor feedback',
      'National-level speaking & debate competitions',
      'Cross-discipline networking across 45+ campuses',
    ],
    applyUrl: 'https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0',
    accent: 'violet',
  },
  {
    id: 'interactup-professionals',
    name: 'InteractUp Professionals',
    subtitle: 'Networking & Career Moves',
    category: 'hard-skills',
    categoryLabel: 'Hard Skills & Careers',
    icon: '💼',
    cost: '100% Free',
    duration: 'Bi-weekly Domain Mixers',
    audience: 'Working Professionals & Final-Year Graduates',
    description:
      'Cross-industry networking meetups where working professionals and leaders share job opportunities, referrals, transitions, and insights.',
    details:
      'Domain-specific circles spanning Engineering, Medical, Law, Management, Finance & Tech, paired with a Saving & Investment Community and freelancing pathways.',
    benefits: [
      'Zero-ego referral & career transition circles',
      'Online & offline city chapter meetups',
      'Dedicated Saving & Investment Community',
    ],
    applyUrl: 'https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0',
    accent: 'cyan',
  },
  {
    id: 'fluency-weekend-sessions',
    name: 'Fluency & Weekend Sessions',
    subtitle: 'Soft & Interpersonal Skills',
    category: 'soft-skills',
    categoryLabel: 'Soft Skills & Stage',
    icon: '🗣️',
    cost: '100% Free',
    duration: '4-Person Micro-Batches',
    audience: 'Anyone overcoming stage fear or building vocal fluency',
    description:
      'Weekly certified fluency batches, impromptu debates, and interpersonal skill circles designed to eliminate stage fear—100% free.',
    details:
      'Capped at small 4-person cohorts so every speaker gets spotlight time, real-time pace diagnostics, and empathetic peer coaching.',
    benefits: [
      'Micro-batches capped at 4 speakers for personal attention',
      'JAM, Turncoat debates & rapid extempore drills',
      'Certified fluency progression on the Streak Ladder',
    ],
    applyUrl: 'https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0',
    accent: 'violet',
  },
  {
    id: 'mind-nutrients',
    name: 'Mind Nutrients',
    subtitle: 'Valuations, AI & Strategy',
    category: 'hard-skills',
    categoryLabel: 'Hard Skills & Careers',
    icon: '🧠',
    cost: 'Invite-Only (Free)',
    duration: '1 Hour Weekly (6–7 Builders)',
    audience: 'Analytical Learners, Strategists & Tech Enthusiasts',
    description:
      'Invite-only peer sessions teaching hard skills including financial valuations, latest AI updates, AI tools, and practical business strategy.',
    details:
      'Groups of 6–7 builders study complex modern frameworks independently and teach them in 10-minute high-density sprints.',
    benefits: [
      'Master 6 complex frameworks in 1 hour weekly',
      'Refines rapid thought structuring under strict timers',
      'Zero-jealousy intellectual peer network',
    ],
    applyUrl: 'https://forms.gle/HPDf9FKAobU9k91t7',
    accent: 'cyan',
  },
  {
    id: 'live-projects',
    name: 'Live Projects',
    subtitle: 'Audits, Research & Corporate',
    category: 'startups',
    categoryLabel: 'Execution & Startups',
    icon: '🏢',
    cost: 'Merit Cohort Selection',
    duration: 'Project Sprints (Pan-India)',
    audience: 'Action-Oriented Student Leaders Across 45+ Cities',
    description:
      'Multi-city industry assignments including stock audits, mystery & fixed asset audits, market research, and direct corporate collaborations.',
    details:
      'Bridge classroom theory and corporate reality by executing structured on-ground assignments and field audits for real organizations.',
    benefits: [
      'Mystery, Fixed Asset & Stock Audit execution',
      'Pan-India youth & retail market research',
      'Verified industry experience & certificates',
    ],
    applyUrl: '/live-projects',
    accent: 'emerald',
  },
  {
    id: 'inspire-talk',
    name: 'InspireTalk (Leadership)',
    subtitle: 'Leaders & Founders',
    category: 'hard-skills',
    categoryLabel: 'Hard Skills & Careers',
    icon: '🎙️',
    cost: '100% Free',
    duration: 'Bi-weekly Fireside Sessions',
    audience: 'Ambitious Students, Builders & Emerging Leaders',
    description:
      'Exclusive speaker sessions where industry leaders, VPs, and founders share candid execution playbooks and career lessons.',
    details:
      'No scripted PR talk—honest Q&As dissecting leadership failures, hiring decisions, and career inflection points.',
    benefits: [
      'Direct AMA access with VPs & startup founders',
      'Actionable leadership & career playbooks',
      'Live case dissection & executive Q&A',
    ],
    applyUrl: 'https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0',
    accent: 'amber',
  },
  {
    id: 'theatre-group',
    name: 'Theatre Group',
    subtitle: 'Stage Acting & Expression',
    category: 'soft-skills',
    categoryLabel: 'Soft Skills & Stage',
    icon: '🎭',
    cost: '100% Free',
    duration: 'Weekend Practice Rounds',
    audience: 'Scriptwriters, Storytellers, Actors & Shy Speakers',
    description:
      'Expressive stage acting, storytelling, and scriptwriting collectives that build vocal projection and natural stage presence.',
    details:
      'Open to absolute beginners. Practice voice modulation, script reading, dramatic pauses, and emotional storytelling.',
    benefits: [
      'Vocal projection & body-language mastery',
      'Virtual & stage script-reading collectives',
      'Creative storytelling that elevates public speaking',
    ],
    applyUrl: 'https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0',
    accent: 'rose',
  },
  {
    id: 'linkedin-personal-branding',
    name: 'LinkedIn Personal Branding',
    subtitle: 'Profile & Audience Growth',
    category: 'hard-skills',
    categoryLabel: 'Hard Skills & Careers',
    icon: '📈',
    cost: '100% Free',
    duration: 'Weekly Growth Sprints',
    audience: 'Students, Job Seekers & Founders Building Authority',
    description:
      'Structured profile optimization, organic LinkedIn reach growth, CV reviews, and collaborative professional visibility.',
    details:
      'Turn weekly wins and project learnings into compelling professional narratives with peer engagement circles and CV audits.',
    benefits: [
      'Instant post framing via LinkedIn Portfolio Builder',
      'Peer-reviewed CV & LinkedIn headline teardowns',
      'Organic reach strategies without cringe templates',
    ],
    applyUrl: '/linkedin-builder',
    accent: 'cyan',
  },
  {
    id: 'blueprint-syndicate',
    name: 'Blueprint Syndicate',
    subtitle: 'Build & Test New Ideas',
    category: 'startups',
    categoryLabel: 'Execution & Startups',
    icon: '📐',
    cost: 'Free Partner Program',
    duration: 'Execution-Based Sprints',
    audience: 'Product Thinkers, Operators & Core Team Partners',
    description:
      'Collaborative innovation syndicate where builders design business models, prototype concepts, and test new ideas live.',
    details:
      'Join core operations teams to co-create, structure, and launch real community products, marketing engines, and events.',
    benefits: [
      'Hands-on project & operations leadership',
      'Portfolio-grade product & GTM execution',
      'Direct mentorship from national leads',
    ],
    applyUrl: 'https://forms.gle/HYiU5XBBmQqhFTzx6',
    accent: 'emerald',
  },
  {
    id: 'startup-group',
    name: 'Start-Up Group',
    subtitle: 'Funding Expos & Summits',
    category: 'startups',
    categoryLabel: 'Execution & Startups',
    icon: '🚀',
    cost: '100% Free',
    duration: 'Weekly Founder Check-ins',
    audience: 'Early-Stage Founders & Builders',
    description:
      'Founder ecosystem connecting early-stage startups with funding expos, venture capital pathways, pitch arenas, and business exposure.',
    details:
      'Test MVPs with real peers, find complementary co-founders across tech/design/business, and pitch in safe weekend showcases.',
    benefits: [
      'Co-founder matchmaking across disciplines',
      'MVP feedback & international idea testing ground',
      'Pitch arenas & investor summit exposure',
    ],
    applyUrl: 'https://wa.me/918383848516?text=Hi!%20I%27m%20interested%20in%20joining%20the%20InteractUp%20Start-Up%20Group.',
    accent: 'amber',
  },
  {
    id: 'connect-circle',
    name: 'Connect Circle',
    subtitle: 'Friendships & Wellbeing',
    category: 'wellness',
    categoryLabel: 'Wellness & Global',
    icon: '🤍',
    cost: '100% Free',
    duration: 'Weekly Safe Circles',
    audience: 'Students & Professionals Seeking Authentic Community',
    description:
      'Warm, supportive peer circles where strangers become real friends—helping members beat stress, isolation, and loneliness.',
    details:
      'Curated small groups (10–12 peers) focused on honest conversation, mental wellbeing, university life support, and lifelong friendships.',
    benefits: [
      'Zero-judgement safe peer support rooms',
      'City chapter offline mixers & hangouts',
      'Real human friendships beyond networking',
    ],
    applyUrl: 'https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0',
    accent: 'rose',
  },
  {
    id: 'interactup-social',
    name: 'InteractUp Social',
    subtitle: 'Schools & Community Care',
    category: 'wellness',
    categoryLabel: 'Wellness & Global',
    icon: '🌱',
    cost: 'Pro-Bono Volunteering',
    duration: 'Monthly Field Drives',
    audience: 'Socially Conscious Students & Campus Chapters',
    description:
      'Grassroots social welfare drives across schools and local communities delivering education support and civic impact.',
    details:
      'Mobilizing youth volunteers to mentor school students, run literacy & confidence workshops, and lead civic care drives.',
    benefits: [
      'On-ground school mentorship & educational drives',
      'Verified NGO volunteering hours & leadership impact',
      'Grassroots community building across India',
    ],
    applyUrl: 'https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0',
    accent: 'emerald',
  },
  {
    id: 'interactup-international',
    name: 'InteractUp International',
    subtitle: 'Global Delegates & Summits',
    category: 'wellness',
    categoryLabel: 'Wellness & Global',
    icon: '🌍',
    cost: '100% Free',
    duration: 'Monthly Global Meets',
    audience: 'Global Youth Delegates & Campus Representatives',
    description:
      'Monthly international youth conferences uniting delegates across countries for global dialogue, summits, and cross-border exchanges.',
    details:
      'Connect across time zones in high-caliber diplomatic dialogues, global theme roundtables, and annual International Youth Summits.',
    benefits: [
      'Monthly cross-border delegate conferences',
      'Exclusive delegation tracks for partner campuses',
      'Global speaking exposure & cultural intelligence',
    ],
    applyUrl: 'https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0',
    accent: 'violet',
  },
];
