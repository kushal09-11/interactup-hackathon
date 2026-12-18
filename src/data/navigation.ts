export interface NavItem {
  label: string;
  to: string;
  description: string;
  category: 'Explore' | 'Skill Studio' | 'Community' | 'Partnerships';
  keywords?: string[];
}

export interface NavGroup {
  title: string;
  items: NavItem[];
}

export const NAV_GROUPS: NavGroup[] = [
  {
    title: 'Explore',
    items: [
      { label: 'Home', to: '/', description: '3D Globe Hero, Audience Selector, Impact & Stats', category: 'Explore' },
      { label: '13 Initiatives', to: '/initiatives', description: 'Explore all 13 InteractUp ecosystems with search & filters', category: 'Explore' },
      { label: 'Speaking Guide & FAQ', to: '/faq', description: 'Public speaking roadmap and community FAQs', category: 'Explore' },
      { label: 'Impact & Brand Report', to: '/impact', description: 'Institutional impact dashboard & one-page PDF kit', category: 'Explore' },
    ],
  },
  {
    title: 'Skill Studio',
    items: [
      { label: '30s Speaker Booth', to: '/speak-booth', description: '3D reactive voice orb, live transcript & radar scorecard', category: 'Skill Studio' },
      { label: 'Streak Arena', to: '/streak-arena', description: 'Pause-on-loss rank ladder & QR verified certificates', category: 'Skill Studio' },
      { label: 'LinkedIn Builder', to: '/linkedin-builder', description: 'Turn wins into formatted LinkedIn cards in seconds', category: 'Skill Studio' },
      { label: 'Find Your Circle', to: '/find-your-circle', description: '3-question initiative matchmaker & sample active peers', category: 'Skill Studio' },
    ],
  },
  {
    title: 'Community',
    items: [
      { label: 'Events & Showcases', to: '/events', description: 'Upcoming speaking sessions, debates & .ics export', category: 'Community' },
      { label: 'Event Gallery', to: '/gallery', description: 'Highlights across speaking, immersion & global meets', category: 'Community' },
      { label: 'Announcements', to: '/announcements', description: 'Batch slots, live project calls & chapter updates', category: 'Community' },
      { label: 'Core Committee', to: '/committee', description: 'Wing leads and tenure rosters across campuses', category: 'Community' },
      { label: 'Startup Launchpad', to: '/startup', description: 'Co-founder board & MVP testing ground', category: 'Community' },
      { label: 'Mind Nutrients Hub', to: '/mind-nutrients', description: 'Invite-only 6–7 builder peer teaching circles', category: 'Community' },
    ],
  },
  {
    title: 'Partnerships',
    items: [
      { label: 'Live Projects', to: '/live-projects', description: 'Pan-India field audits, research & 45+ city map', category: 'Partnerships' },
      { label: 'College Chapters', to: '/colleges', description: '7 partner college benefits & chapter launch', category: 'Partnerships' },
      { label: 'University Immersion', to: '/immersion', description: 'New Delhi Edition pedagogy, mind games & estimator', category: 'Partnerships' },
      { label: 'Partner With Us', to: '/partner', description: 'Guided 4-step partnership & proposal wizard', category: 'Partnerships' },
    ],
  },
  {
    title: 'Community',
    items: [
      { label: 'Events & Showcases', to: '/events', module: 'M4' as const, description: 'Live competitions, countdowns & .ics calendar exports', category: 'Community Hub' as const },
      { label: 'Event Gallery', to: '/gallery', module: 'M4' as const, description: 'Filterable Talks, Battles, Videos & Workshops lightbox', category: 'Community Hub' as const },
      { label: 'Announcements', to: '/announcements', module: 'M4' as const, description: 'Batch slots, audit calls & city chapter meetups', category: 'Community Hub' as const },
      { label: 'Core Committee', to: '/committee', module: 'M4' as const, description: 'Tenure rosters & leadership team across India', category: 'Community Hub' as const },
      { label: 'Startup Launchpad', to: '/startup', module: 'M4' as const, description: 'Co-founder board & Blueprint Syndicate pitch submissions', category: 'Community Hub' as const },
      { label: 'Mind Nutrients Hub', to: '/mind-nutrients', module: 'M4' as const, description: 'Invite-only 6-topic AI, valuation & strategy sprints', category: 'Community Hub' as const },
    ],
  },
];

export const PORTAL_NAV_ITEMS: NavItem[] = [
  { label: 'Member Sign-In', to: '/login', description: 'Preview Member Portal or Admin Console locally', category: 'Community' },
  { label: 'Member Portal', to: '/portal', description: 'Career Vault, Leaderboard & Peer Ratings', category: 'Community' },
  { label: 'Admin Console', to: '/admin', description: 'Local management for inquiries, events & notices', category: 'Community' },
];
