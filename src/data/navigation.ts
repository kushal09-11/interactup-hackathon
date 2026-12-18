export interface NavItem {
  label: string;
  to: string;
  module: 'M1' | 'M2' | 'M3' | 'M4' | 'M5';
  description: string;
  category: 'Home & Brand' | 'Skill Tools Studio' | 'Partnerships & Immersion' | 'Community Hub (Member 2)';
  keywords?: string[];
}

export const MEMBER1_NAV_GROUPS = [
  {
    title: 'Home & Brand',
    items: [
      { label: 'Home Lounge', to: '/', module: 'M1' as const, description: '3D Globe Hero, Persona Selector, Work Promise & Stats', category: 'Home & Brand' as const },
      { label: '13 Initiatives', to: '/initiatives', module: 'M1' as const, description: 'Explore all 13 InteractUp ecosystems with category filters', category: 'Home & Brand' as const },
      { label: 'Speaking Guide & FAQ', to: '/faq', module: 'M1' as const, description: 'Public speaking roadmap and community FAQs', category: 'Home & Brand' as const },
    ],
  },
  {
    title: 'Skill Tools Studio',
    items: [
      { label: '30s Speaker Booth', to: '/speak-booth', module: 'M2' as const, description: '3D reactive voice orb, live transcript & radar scorecard', category: 'Skill Tools Studio' as const },
      { label: 'Streak Arena', to: '/streak-arena', module: 'M2' as const, description: 'Pause-on-loss rank ladder & QR verified certificates', category: 'Skill Tools Studio' as const },
      { label: 'LinkedIn Builder', to: '/linkedin-builder', module: 'M2' as const, description: 'Turn wins into formatted LinkedIn cards in seconds', category: 'Skill Tools Studio' as const },
      { label: 'Find Your Circle', to: '/find-your-circle', module: 'M2' as const, description: '3-question initiative matchmaker & active peers', category: 'Skill Tools Studio' as const },
    ],
  },
  {
    title: 'Partnerships & Immersion',
    items: [
      { label: 'Live Projects', to: '/live-projects', module: 'M3' as const, description: 'Pan-India field audits, research & 45+ city map', category: 'Partnerships & Immersion' as const },
      { label: 'College Chapters', to: '/colleges', module: 'M3' as const, description: '7-card partner college benefits & chapter launch', category: 'Partnerships & Immersion' as const },
      { label: 'University Immersion', to: '/immersion', module: 'M3' as const, description: 'New Delhi Edition pedagogy, mind games & budget estimator', category: 'Partnerships & Immersion' as const },
      { label: 'Partner With Us', to: '/partner', module: 'M3' as const, description: 'Guided 4-step partnership & proposal wizard', category: 'Partnerships & Immersion' as const },
      { label: 'Impact & Brand Report', to: '/impact', module: 'M3' as const, description: 'Institutional impact dashboard & one-page PDF kit', category: 'Partnerships & Immersion' as const },
    ],
  },
];

export const MEMBER2_STUB_ROUTES: NavItem[] = [
  { label: 'Events & Showcases', to: '/events', module: 'M4', description: 'Active competitions, countdowns & calendar (.ics) — Module 4', category: 'Community Hub (Member 2)' },
  { label: 'Event Gallery', to: '/gallery', module: 'M4', description: 'Masonry gallery & lightbox — Module 4', category: 'Community Hub (Member 2)' },
  { label: 'Announcements', to: '/announcements', module: 'M4', description: 'Batch slots & city chapter meetups — Module 4', category: 'Community Hub (Member 2)' },
  { label: 'Core Committee', to: '/committee', module: 'M4', description: '3D orbital committee & tenure rosters — Module 4', category: 'Community Hub (Member 2)' },
  { label: 'Startup Launchpad', to: '/startup', module: 'M4', description: 'Co-founder cards & pitch submissions — Module 4', category: 'Community Hub (Member 2)' },
  { label: 'Mind Nutrients Hub', to: '/mind-nutrients', module: 'M4', description: 'Invite-only peer teaching circles — Module 4', category: 'Community Hub (Member 2)' },
  { label: 'Member Portal', to: '/portal', module: 'M5', description: 'Leaderboard, Career Vault & peer ratings — Module 5', category: 'Community Hub (Member 2)' },
  { label: 'Master Admin Console', to: '/admin', module: 'M5', description: 'Admin points, demerits, tenures & CRUD — Module 5', category: 'Community Hub (Member 2)' },
];
