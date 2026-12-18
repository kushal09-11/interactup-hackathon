export interface NavItem {
  label: string;
  to: string;
  module: 'M1' | 'M2' | 'M3' | 'M4' | 'M5';
  description: string;
  category:
    | 'Home & Brand'
    | 'Skill Tools Studio'
    | 'Partnerships & Immersion'
    | 'Community Hub';
  keywords?: string[];
}

export const MEMBER1_NAV_GROUPS = [
  {
    title: 'Tools',
    items: [
      { label: '30s Speaker Booth', to: '/speak-booth', module: 'M2' as const, description: '3D reactive voice orb, live transcript & radar scorecard', category: 'Skill Tools Studio' as const },
      { label: 'Streak Arena', to: '/streak-arena', module: 'M2' as const, description: 'Pause-on-loss rank ladder & QR verified certificates', category: 'Skill Tools Studio' as const },
      { label: 'LinkedIn Builder', to: '/linkedin-builder', module: 'M2' as const, description: 'Turn wins into formatted LinkedIn cards in seconds', category: 'Skill Tools Studio' as const },
      { label: 'Find Your Circle', to: '/find-your-circle', module: 'M2' as const, description: '3-question initiative matchmaker & active peers', category: 'Skill Tools Studio' as const },
    ],
  },
  {
    title: 'Programs',
    items: [
      { label: '13 Initiatives', to: '/initiatives', module: 'M1' as const, description: 'Explore all 13 InteractUp ecosystems with category filters', category: 'Home & Brand' as const },
      { label: 'Live Projects', to: '/live-projects', module: 'M3' as const, description: 'Pan-India field audits, research & 45+ city map', category: 'Partnerships & Immersion' as const },
      { label: 'College Chapters', to: '/colleges', module: 'M3' as const, description: '7-card partner college benefits & chapter launch', category: 'Partnerships & Immersion' as const },
      { label: 'University Immersion', to: '/immersion', module: 'M3' as const, description: 'New Delhi Edition pedagogy, mind games & budget estimator', category: 'Partnerships & Immersion' as const },
      { label: 'Partner With Us', to: '/partner', module: 'M3' as const, description: 'Guided 4-step partnership & proposal wizard', category: 'Partnerships & Immersion' as const },
      { label: 'Impact & Brand Report', to: '/impact', module: 'M3' as const, description: 'Institutional impact dashboard & one-page PDF kit', category: 'Partnerships & Immersion' as const },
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

export const MEMBER2_STUB_ROUTES: NavItem[] = [
  { label: 'Events & Showcases', to: '/events', module: 'M4', description: 'Active competitions, countdowns & calendar (.ics)', category: 'Community Hub' },
  { label: 'Event Gallery', to: '/gallery', module: 'M4', description: 'Masonry gallery & lightbox', category: 'Community Hub' },
  { label: 'Announcements', to: '/announcements', module: 'M4', description: 'Batch slots & city chapter meetups', category: 'Community Hub' },
  { label: 'Core Committee', to: '/committee', module: 'M4', description: 'Tenure rosters & department leaders', category: 'Community Hub' },
  { label: 'Startup Launchpad', to: '/startup', module: 'M4', description: 'Co-founder cards & pitch submissions', category: 'Community Hub' },
  { label: 'Mind Nutrients Hub', to: '/mind-nutrients', module: 'M4', description: 'Invite-only peer teaching circles', category: 'Community Hub' },
  { label: 'Member Portal', to: '/portal', module: 'M5', description: 'Leaderboard, Career Vault & XP check-ins', category: 'Community Hub' },
  { label: 'Master Admin Console', to: '/admin', module: 'M5', description: 'Publish announcements & review startup pitches', category: 'Community Hub' },
];
