export type PersonaId = 'student' | 'college' | 'company' | 'professional' | 'founder';

export interface PersonaConfig {
  id: PersonaId;
  label: string;
  badge: string;
  headline: string;
  subline: string;
  primaryCta: { label: string; to: string };
  secondaryCta: { label: string; to: string };
  prioritySections: ('tools' | 'promise' | 'initiatives' | 'projects' | 'colleges')[];
}

export const PERSONAS: PersonaConfig[] = [
  {
    id: 'student',
    label: 'Student',
    badge: '6,000+ Peers • 100% Free',
    headline: 'Conquer stage fear, build real skills, and find your tribe.',
    subline:
      'Practice 30-second impromptu speeches, earn verified Streak Arena certificates, join Mind Nutrients, and execute Pan-India Live Projects.',
    primaryCta: { label: 'Enter 30s Speaker Booth', to: '/speak-booth' },
    secondaryCta: { label: 'Find Your Circle Quiz', to: '/find-your-circle' },
    prioritySections: ['tools', 'initiatives', 'promise', 'projects', 'colleges'],
  },
  {
    id: 'college',
    label: 'College / University',
    badge: '45+ Campus Chapters',
    headline: 'Bring official chapters, R&D, and New Delhi Immersion to campus.',
    subline:
      'Unlock campus competitions, curated internships, live industry projects, international delegations, and customizable Delhi Immersion cohorts.',
    primaryCta: { label: 'Explore Immersion Program', to: '/immersion' },
    secondaryCta: { label: 'Launch a College Chapter', to: '/colleges' },
    prioritySections: ['colleges', 'projects', 'promise', 'initiatives', 'tools'],
  },
  {
    id: 'company',
    label: 'Company / Brand',
    badge: 'Pan-India Execution',
    headline: 'Execute Pan-India audits, youth research, and flagship competitions.',
    subline:
      'Deploy trained multidisciplinary student cohorts across 45+ Indian cities for Mystery Audits, Fixed Asset & Stock Audits, and Campus Activations.',
    primaryCta: { label: 'Explore Live Projects', to: '/live-projects' },
    secondaryCta: { label: 'Start Partnership Wizard', to: '/partner' },
    prioritySections: ['projects', 'colleges', 'promise', 'initiatives', 'tools'],
  },
  {
    id: 'professional',
    label: 'Working Professional',
    badge: 'Domain Circles & Meetups',
    headline: 'Zero-ego networking, wealth circles, and global meets.',
    subline:
      'Connect across Engineering, Medical, Law, Management, Finance & Tech—plus Saving & Investment circles and executive speaking practice.',
    primaryCta: { label: 'Build LinkedIn Authority', to: '/linkedin-builder' },
    secondaryCta: { label: 'Explore 13 Initiatives', to: '/initiatives' },
    prioritySections: ['promise', 'initiatives', 'tools', 'projects', 'colleges'],
  },
  {
    id: 'founder',
    label: 'Startup & Builder',
    badge: 'Startup Lab & Syndicate',
    headline: 'Test MVPs globally, match with co-founders, and pitch live.',
    subline:
      'Access funding expos, Blueprint Syndicate execution teams, startup summits, and an international builder testing ground.',
    primaryCta: { label: 'Match Your Initiative', to: '/find-your-circle' },
    secondaryCta: { label: 'Partner on Startup Lab', to: '/partner' },
    prioritySections: ['initiatives', 'tools', 'projects', 'promise', 'colleges'],
  },
];

export const HERO_STORY_STAGES = [
  {
    step: '01',
    title: 'Start',
    caption: 'Enter a zero-judgement community across 45+ campuses—no prior credentials required.',
    color: '#22d3ee',
  },
  {
    step: '02',
    title: 'Practice',
    caption: 'Step into the 30-Second Speaker Booth, Fluency Micro-Batches & Connect Circles.',
    color: '#8b5cf6',
  },
  {
    step: '03',
    title: 'Lead',
    caption: 'Climb the pause-on-loss Streak Ladder and steer campus & national initiatives.',
    color: '#34d399',
  },
  {
    step: '04',
    title: 'Build',
    caption: 'Execute Pan-India Live Projects, Mind Nutrients sprints & Startup Launchpads.',
    color: '#fbbf24',
  },
];

export const HOLOGRAM_PROMPTS = [
  {
    question: 'Do you want to make real friends?',
    sub: 'Connect with genuine, supportive student builders across India & globally.',
    tag: 'Connect Circle',
  },
  {
    question: 'Ready to crush stage anxiety?',
    sub: 'Try the 30-Second Speaker Booth with live voice orb & pace diagnostics.',
    tag: 'Speaker Booth',
  },
  {
    question: 'Want real corporate execution?',
    sub: 'Join vetted Pan-India cohorts running Mystery, Stock & Market Audits.',
    tag: 'Live Projects',
  },
  {
    question: 'Building a startup or personal brand?',
    sub: 'Frame wins for LinkedIn in seconds or test ideas in Blueprint Syndicate.',
    tag: 'Startup & Brand',
  },
];

export const WORK_PROMISE_TRACKS = [
  {
    id: 'students',
    title: 'Students',
    subtitle: 'Leadership, Careers & Real Execution',
    icon: '🎓',
    accent: 'violet',
    description:
      'Leadership skills, future-ready skills, CV building & interview crack prep, live projects, internships, freelancing opportunities, volunteering opportunities, and resource materials with the latest AI updates.',
    highlights: ['CV & Interview Crack Prep', 'Live Projects & Internships', 'Latest AI Updates & Resources'],
  },
  {
    id: 'professionals',
    title: 'Working Professionals',
    subtitle: 'Domain Circles, Wealth & Meetups',
    icon: '💼',
    accent: 'cyan',
    description:
      'Online & offline professional networking meetups, domain-specific communities across Engineering, Medical, Law, Management, Finance & Tech, a Saving & Investment Community, plus additional project & freelancing opportunities.',
    highlights: ['6 Domain Communities', 'Saving & Investment Circle', 'Online & Offline City Meetups'],
  },
  {
    id: 'startups',
    title: 'Startups & Builders',
    subtitle: 'Funding, Summits & Global Testing Ground',
    icon: '🚀',
    accent: 'emerald',
    description:
      'Funding opportunities, latest ecosystem exposure, startup summits, business exposure & meetups, pitching competitions, plus a testing ground where new ideas are tried & tested internationally and by interested builders.',
    highlights: ['Funding Expos & Pitching', 'Startup Summits & Exposure', 'International Idea Testing Ground'],
  },
];

export const STATS_GRID = [
  { id: 'members', value: '6,000+', label: 'Community Members Pan-India', numeric: 6000, suffix: '+' },
  { id: 'campuses', value: '45+', label: 'Campus Chapters & Reach', numeric: 45, suffix: '+' },
  { id: 'live-projects', value: 'Live Projects', label: 'Field Audits, Research & Campus Drives' },
  { id: 'competitions', value: 'National', label: 'Competitions & Case Leagues' },
  { id: 'internships', value: 'Internships', label: '& Freelancing Pathways' },
  { id: 'international', value: 'Global Meets', label: 'International Monthly Meets' },
  { id: 'startups', value: 'Startup Lab', label: 'Pitching & Idea Testing Ground' },
  { id: 'ai-career', value: 'AI & Career', label: 'AI Updates & Career Readiness' },
];

export const FAQS = [
  {
    id: 'practice-free',
    question: 'How can I practice public speaking online for free on InteractUp?',
    answer:
      'Start immediately inside our free 30-Second Speaker Booth for instant speaking diagnostics, then join weekly Fluency Batches, Turncoat debates, extempore battles, and InteractUp International meets at zero cost.',
    tag: 'Getting Started',
  },
  {
    id: 'global-join',
    question: 'Can students and working professionals anywhere in the world join?',
    answer:
      'Yes. Alongside 45+ campus chapters across India, InteractUp International hosts online monthly global meets and open speaking cohorts so participants worldwide can speak, network, and collaborate across time zones.',
    tag: 'Global Access',
  },
  {
    id: 'stage-fear',
    question: 'How does InteractUp help overcome stage fear and speaking anxiety?',
    answer:
      'InteractUp pairs supportive peer-led Connect Circles with progressive live speaking rounds (JAM, Debate, Mock Press, Storytelling, Theatre) and instant pace and filler-word feedback so hesitant talkers build real stage presence step by step.',
    tag: 'Stage Confidence',
  },
  {
    id: 'partnerships',
    question: 'How can universities or companies partner with InteractUp?',
    answer:
      'Universities can launch an official InteractUp College Chapter for competitions, skill research, internships, and international delegations (plus New Delhi Immersion cohorts), while companies collaborate on national events, youth engagement, market research, and Pan-India live audits.',
    tag: 'Partnerships',
  },
];

export const EXTERNAL_LINKS = {
  whatsappCommunity: 'https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0',
  whatsappDirect: 'https://wa.me/918383848516',
  whatsappPhoneDisplay: '+91 83838 48516',
  linkedin: 'https://www.linkedin.com/company/interactup/',
  instagram: 'https://www.instagram.com/interactup/',
  mindNutrientsForm: 'https://forms.gle/HPDf9FKAobU9k91t7',
  blueprintForm: 'https://forms.gle/HYiU5XBBmQqhFTzx6',
};
