export interface LiveProjectTrack {
  key: string;
  icon: string;
  title: string;
  shortDesc: string;
  status: string;
  cohort: string;
  desc: string;
  deliverables: string[];
  activeCities: string[];
}

export interface IndiaCityNode {
  id: string;
  name: string;
  x: number; // SVG/3D normalized coordinates (0-100)
  y: number;
  hubType: string;
  campuses: string;
}

export const INDIA_CITY_NODES: IndiaCityNode[] = [
  { id: 'delhi', name: 'Delhi NCR', x: 37, y: 24, hubType: 'National HQ & Immersion Hub', campuses: '14+ Campuses' },
  { id: 'jaipur', name: 'Jaipur / Tier-2 North', x: 29, y: 31, hubType: 'Tier-2/3 Field Hub', campuses: '6+ Campuses' },
  { id: 'mumbai', name: 'Mumbai', x: 23, y: 56, hubType: 'Corporate & Finance Hub', campuses: '8+ Campuses' },
  { id: 'pune', name: 'Pune', x: 27, y: 60, hubType: 'Tech & Management Hub', campuses: '7+ Campuses' },
  { id: 'bengaluru', name: 'Bengaluru', x: 36, y: 76, hubType: 'Startup & Tech Execution Hub', campuses: '9+ Campuses' },
  { id: 'kolkata', name: 'Kolkata', x: 65, y: 44, hubType: 'East India Research Hub', campuses: '5+ Campuses' },
  { id: 'hyderabad', name: 'Hyderabad / Tier-2/3 Hubs', x: 41, y: 64, hubType: 'Pan-India Expansion Cluster', campuses: '10+ Campuses' },
];

export const LIVE_PROJECT_TRACKS: LiveProjectTrack[] = [
  {
    key: 'mystery-audit',
    icon: '🕵️',
    title: 'Mystery Audit',
    shortDesc: 'Pan-India store, branch & customer experience audits',
    status: '✓ Past Live Project • Pan-India',
    cohort: 'Pan-India Multidisciplinary Cohort',
    desc: 'On-ground customer experience evaluations, branch service-quality checks, and compliance reporting executed seamlessly across multiple Indian cities by trained student & campus observers.',
    deliverables: ['Standardized CX scorecards', 'Timestamped branch verification', 'Executive service-gap summary'],
    activeCities: ['delhi', 'mumbai', 'bengaluru', 'pune', 'kolkata', 'jaipur'],
  },
  {
    key: 'fixed-asset-audit',
    icon: '🏢',
    title: 'Fixed Asset Audit',
    shortDesc: 'Physical asset verification, tagging & location reconciliation',
    status: '✓ Past Live Project • Pan-India',
    cohort: 'Pan-India Audit & Operations Taskforce',
    desc: 'Physical asset verification, asset tagging, serial reconciliation, and branch condition reporting executed across distributed corporate offices, clinics, and retail locations.',
    deliverables: ['Barcode/serial reconciliation', 'Branch asset condition logs', 'Exception & variance register'],
    activeCities: ['delhi', 'mumbai', 'pune', 'hyderabad'],
  },
  {
    key: 'stock-audit',
    icon: '📦',
    title: 'Stock Audit',
    shortDesc: 'Warehouse & retail physical inventory verification',
    status: '✓ Past Live Project • Pan-India',
    cohort: 'Trained Pan-India Field Audit Teams',
    desc: 'Physical inventory counting, SKU-level reconciliation, expiry/damage checks, and warehouse verification conducted across regional hubs with disciplined reporting.',
    deliverables: ['SKU physical-vs-book count', 'Expiry & damage audit sheet', 'Regional hub sign-off'],
    activeCities: ['delhi', 'mumbai', 'bengaluru', 'kolkata'],
  },
  {
    key: 'market-research',
    icon: '📊',
    title: 'Pan-India Market & Youth Research',
    shortDesc: 'Primary field surveys, retail checks & youth consumer insights',
    status: '★ Pan-India Live Project Track',
    cohort: '45+ Campus Research Network',
    desc: 'Structured primary field surveys, retail shelf-checks, competitor benchmarking, and authentic Gen-Z / campus consumer insights gathered across Tier-1, Tier-2 & Tier-3 cities.',
    deliverables: ['Primary campus & retail surveys', 'Competitor pricing matrix', 'Gen-Z sentiment & funnel report'],
    activeCities: ['delhi', 'jaipur', 'mumbai', 'pune', 'bengaluru', 'kolkata', 'hyderabad'],
  },
  {
    key: 'campus-activation',
    icon: '📣',
    title: 'Campus Activation & Youth Awareness',
    shortDesc: '45+ campus outreach, product launches & brand awareness drives',
    status: '★ Pan-India Live Project Track',
    cohort: 'National Corporate & Skill Teams',
    desc: 'High-trust youth awareness campaigns, campus ambassador sprints, product sampling, and interactive workshops reaching 6,000+ community members across premier Indian colleges.',
    deliverables: ['45+ campus activation sprints', 'On-ground sampling & workshops', 'Verified campus engagement analytics'],
    activeCities: ['delhi', 'jaipur', 'mumbai', 'pune', 'bengaluru', 'kolkata', 'hyderabad'],
  },
  {
    key: 'managed-competitions',
    icon: '🤝',
    title: 'Managed Corporate Competitions',
    shortDesc: 'Custom corporate collaborations, case leagues & managed competitions',
    status: '★ Pan-India Live Project Track',
    cohort: 'Turnkey Competition Operations',
    desc: 'End-to-end execution of flagship national case challenges, pitch battles, and talent scouting contests—from problem design and campus outreach to industry jury panels.',
    deliverables: ['Case design & campus outreach', 'Multi-round rubric & judging', 'Top-talent shortlisting & hiring pipeline'],
    activeCities: ['delhi', 'mumbai', 'bengaluru', 'pune', 'hyderabad'],
  },
];

export interface CollegeBenefit {
  id: number;
  kicker: string;
  title: string;
  description: string;
  icon: string;
}

export const COLLEGE_BENEFITS: CollegeBenefit[] = [
  {
    id: 1,
    kicker: 'Skill & Leadership',
    title: 'Campus Competitions',
    description:
      'Structured campus competitions built to cultivate soft skills, leadership, and future-leader readiness for students across every academic discipline.',
    icon: '🏆',
  },
  {
    id: 2,
    kicker: 'Campus R&D',
    title: 'Research & Development (R&D) Integration',
    description:
      'InteractUp continuously researches new skill workflows; campus management can collaborate in R&D and deploy proven student-support techniques on campus.',
    icon: '🔬',
  },
  {
    id: 3,
    kicker: 'Campus Impact',
    title: 'Campus Live Projects',
    description:
      'Industry live projects brought directly to campus, tailored to campus requirements for measurable student impact and elevated campus visibility.',
    icon: '💼',
  },
  {
    id: 4,
    kicker: 'Career Pathways',
    title: 'Campus Internships',
    description:
      'Curated internship pathways aligned to campus schedules and student specializations across Engineering, Medical, Law, Management, Commerce, and Arts.',
    icon: '🎯',
  },
  {
    id: 5,
    kicker: 'Global Delegates',
    title: 'International Delegation Exposure',
    description:
      'InteractUp International hosts monthly meets with global delegates; selected campus students receive exclusive international delegation opportunities.',
    icon: '🌍',
  },
  {
    id: 6,
    kicker: 'Flagship Immersions',
    title: 'Campus Immersion Programs',
    description:
      'Structured immersion programs, including flagship cohorts like the New Delhi Edition, hosted for partner campuses and student delegates.',
    icon: '🏛️',
  },
  {
    id: 7,
    kicker: 'Disclosed to Partner Colleges',
    title: 'Many Other Evolving Benefits',
    description:
      'Many other benefits that come up from time to time, given to and disclosed directly to official partner colleges as new national initiatives, summits, and opportunities roll out.',
    icon: '✨',
  },
];

export const PARTNER_PATHS = [
  {
    id: 'college',
    title: 'College & University Chapter',
    subtitle: 'Official campus chapter, competitions, R&D, internships & New Delhi Immersion',
    icon: '🏛️',
    needs: [
      'Launch Official InteractUp College Chapter',
      'University Immersion Program (New Delhi)',
      'Campus Competitions & Soft-Skill Workshops',
      'Campus Live Projects & Placement Readiness',
    ],
  },
  {
    id: 'live-project',
    title: 'Pan-India Live Project & Field Audits',
    subtitle: 'Mystery Audits, Fixed Asset Audits, Stock Audits & Primary Market Research',
    icon: '🕵️',
    needs: [
      'Mystery Audit across retail/branches',
      'Fixed Asset & Inventory Stock Audit',
      'Pan-India Youth & Consumer Field Research',
      'Multi-city Operations & Compliance Taskforce',
    ],
  },
  {
    id: 'brand',
    title: 'Branded Competition & Youth Awareness',
    subtitle: 'National case leagues, hackathons, product launches & 45+ campus activations',
    icon: '📣',
    needs: [
      'Managed National Case / Pitch Competition',
      '45+ Campus Brand Activation & Sampling',
      'Youth Community & Talent Scouting League',
      'Sponsoring InspireTalk or International Summit',
    ],
  },
];

export const IMPACT_METRICS = [
  { label: 'Community Builders', value: '6,000+', detail: 'Students, professionals & founders across streams' },
  { label: 'Campus Reach', value: '45+', detail: 'Premier institutions across Tier-1, 2 & 3 cities' },
  { label: 'Specialized Ecosystems', value: '13+', detail: 'Free public speaking, strategy, startups & social impact' },
  { label: 'Execution Model', value: 'Pan-India', detail: 'Vetted cohorts executing audits, research & activations' },
];

export const IMPACT_PILLARS = [
  {
    title: 'Audited Pan-India Field Execution',
    desc: 'Trained student taskforces executing Mystery Audits, Stock Audits, Fixed Asset Audits, and primary youth market surveys with standardized QA.',
    tag: 'Enterprise Reliability',
  },
  {
    title: 'Cross-Disciplinary Youth Penetration',
    desc: 'Deep organic reach across Engineering, Medical, Law, Management, Commerce, and Liberal Arts—unlike single-stream clubs.',
    tag: '6,000+ Members',
  },
  {
    title: 'Measurable Skill Transformation',
    desc: 'From 30-Second Speaker Booth acoustic telemetry and pause-on-loss Streak Ladders to 360° behavioural observation during Immersion cohorts.',
    tag: 'Outcomes First',
  },
  {
    title: 'Pro-Bono Social & Global Footprint',
    desc: 'InteractUp Social drives grassroots education support across schools while InteractUp International connects delegates worldwide monthly.',
    tag: 'Global + Social',
  },
];
