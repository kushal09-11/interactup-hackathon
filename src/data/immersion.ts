export const PEDAGOGY_CYCLE = [
  {
    step: '01',
    title: 'Applied Simulation',
    desc: 'Students navigate ambiguous briefs, live markets, and constrained resources.',
  },
  {
    step: '02',
    title: 'Facilitated Debrief',
    desc: 'External trainers dissect decision-making, biases, and team dynamics after each round.',
  },
  {
    step: '03',
    title: '360° Observation',
    desc: 'Continuous tracking of leadership, composure, and analytical clarity beyond grades.',
  },
  {
    step: '04',
    title: 'Faculty Insights',
    desc: 'Partner institutions receive a qualitative cohort summary of strengths and growth areas.',
  },
];

export const CORE_COMPETENCIES = [
  'Leadership & Decision-Making',
  'Teamwork & Collaboration',
  'Critical Thinking & Logic',
  'Communication & Negotiation',
  'Creativity & Innovation',
  'Adaptability & Composure',
  'Entrepreneurial Initiative',
  'Analytical & Data Reasoning',
  'Digital & Technical Fluency',
  'Ethical Judgement',
  'Executive Stage Presence',
  'Crisis & Resource Management',
];

export const IMMERSION_WORKSHOPS = [
  {
    title: 'Personality & Leadership Workshops',
    desc: 'Expert-led sessions with external trainers focused on self-awareness and executive presence.',
    tag: 'Trainer-Led',
  },
  {
    title: 'AdMack',
    desc: 'Transform an unexpected product brief into a persuasive, high-impact advertising campaign.',
    tag: 'Persuasion',
  },
  {
    title: 'Business Pitch',
    desc: 'Convert a raw concept into a structured, defensible business pitch under time constraints.',
    tag: 'Venture Arena',
  },
  {
    title: 'The Spotlight Arena & Creative Showdown',
    desc: 'Spontaneous public speaking on stage alongside unconventional team execution challenges.',
    tag: 'Stage Mastery',
  },
];

export const CREDIT_DIMENSIONS = [
  'Leadership & Ownership',
  'Confidence & Expression',
  'Initiative & Risk-Taking',
  'Emotional Intelligence',
  'Negotiation & Tact',
  'Pressure Decisions',
  'Team Accountability',
  'Final Standings & Awards',
];

export interface MindGame {
  title: string;
  cat: 'strategy' | 'technical' | 'leadership';
  focus: string;
  fit: string;
  desc: string;
}

export const MIND_GAMES: MindGame[] = [
  { title: 'The Sealed Brief', cat: 'strategy', focus: 'Information-Based Strategy', fit: 'All Disciplines', desc: 'Teams decode incomplete briefs under shifting constraints to formulate a coherent, defensible strategy.' },
  { title: 'Blind Commander', cat: 'leadership', focus: 'Communication & Coordination', fit: 'Management & Engineering', desc: 'Tests clarity, trust, and precision when operational instructions must flow without direct visual contact.' },
  { title: 'Survival Simulation', cat: 'strategy', focus: 'Resource Management', fit: 'All Disciplines', desc: 'Forces rapid prioritisation of scarce assets when every allocation carries an immediate trade-off.' },
  { title: 'Build Under Pressure', cat: 'technical', focus: 'Creative & Technical Execution', fit: 'Engineering & Design', desc: 'Combines rapid ideation with hands-on structural or workflow prototyping against a ticking clock.' },
  { title: 'The Great Negotiation', cat: 'leadership', focus: 'Strategic Decision-Making', fit: 'Management, Law & Policy', desc: 'Multi-party negotiation where teams balance competition, alliances, and InteractUp Credits.' },
  { title: 'The Final Code', cat: 'strategy', focus: 'Observation & Logic', fit: 'All Disciplines', desc: 'High-stakes analytical puzzle requiring sharp observation, pattern recognition, and teamwork.' },
  { title: 'The Market Pulse', cat: 'technical', focus: 'Quantitative & Pricing', fit: 'Commerce & Management', desc: 'Data-driven market simulation testing unit economics, demand forecasting, and margin strategy.' },
  { title: 'Digital & Tech Sprint', cat: 'technical', focus: 'Applied Technical Thinking', fit: 'Computer Science & STEM', desc: 'Teams architect a rapid digital workflow or AI-assisted solution for a real urban challenge.' },
  { title: 'Crisis Room Simulation', cat: 'leadership', focus: 'Crisis Leadership', fit: 'Management & Media', desc: 'Simulated PR, operational, and stakeholder emergencies requiring calm, decisive action.' },
  { title: 'Boardroom Ethics Dilemma', cat: 'leadership', focus: 'Ethical Judgement', fit: 'Law, Policy & MBA', desc: 'Evaluates principled decision-making when commercial incentives clash with stakeholder trust.' },
];

export const DELHI_FEATURED_LANDMARKS = [
  { name: 'India Gate', tag: 'National Landmark', desc: 'Iconic civic monument along Kartavya Path offering historical context and evening reflection.' },
  { name: 'Connaught Place', tag: 'Commercial Heart', desc: 'Historic colonnaded business district ideal for live market observations and retail dynamics.' },
  { name: 'Qutub Minar Complex', tag: 'UNESCO Heritage', desc: 'Architectural milestone grounding cohorts in Delhi’s multi-century urban history.' },
  { name: 'Humayun’s Tomb', tag: 'Cultural Architecture', desc: 'Symmetrical heritage gardens fostering quiet reflection between high-intensity sprints.' },
  { name: 'Lotus Temple', tag: 'Architectural Icon', desc: 'Modernist landmark celebrating calm clarity, design precision, and global unity.' },
];

export const DELHI_MORE_LANDMARKS = [
  { name: 'Pradhanmantri Sangrahalaya', tag: 'Governance & Policy' },
  { name: 'National Museum', tag: 'Heritage & History' },
  { name: 'Dilli Haat', tag: 'Artisan Economy & Market' },
  { name: 'Red Fort (Lal Qila)', tag: 'Historical Citadel' },
  { name: 'CyberHub / NCR Startup Belt', tag: 'Corporate & Tech Exposure' },
  { name: 'Rashtrapati Bhavan Precinct', tag: 'Civic Architecture' },
  { name: 'Hauz Khas Heritage & Creative Hub', tag: 'Urban Culture' },
];

export const ITINERARY_TABS = [
  {
    key: '1',
    label: 'Day 1',
    title: 'Day 1 — Arrival, Workshops & Market Kickoff',
    items: [
      'Early-morning arrival in New Delhi & accommodation check-in',
      'Orientation, icebreakers, and introductory team-building challenges',
      'Expert-led interactive workshop & personality-based activities',
      'Strategic competitions and initial Real Delhi Market Challenge',
      'Evening live singer performance with interactive jamming session',
    ],
  },
  {
    key: '2',
    label: 'Day 2',
    title: 'Day 2 — Market Mastery, Mind Games & Grand Finale',
    items: [
      'Practical market-based challenge execution & team competitions',
      'Curated mind games, technical sprints, and decision-making arenas',
      'Guided Delhi sightseeing & city exposure across key landmarks',
      'Open-stage student talent showcase & fun performances',
      'Grand Finale closing ceremony with awards, prizes & InteractUp Credits',
    ],
  },
  {
    key: '3',
    label: 'Day 3 (Standard Check-Out)',
    title: 'Day 3 — Morning Check-Out (For 2-Day Cohorts)',
    items: [
      'Accommodation check-out by 11:00 AM',
      'Group departure with faculty cohort debrief and post-immersion pathways',
    ],
  },
  {
    key: 'ext',
    label: 'Extendable Days (Day 3–7+)',
    title: 'Extendable Days (Day 3 to Day 7+) — Deep Immersion Modules',
    items: [
      'Corporate, startup, or NCR industry visits tailored to your academic department',
      'Extended multi-round hackathons, policy debates, or quantitative case competitions',
      'Additional Delhi cultural & intellectual circuits (Pradhanmantri Sangrahalaya, National Museum, Dilli Haat)',
      'Final-day Grand Finale, faculty feedback debrief, and departure',
    ],
  },
];

export const IMMERSION_COVERAGE = [
  'Student accommodation arrangements',
  'Meals throughout the programme',
  'Structured immersion & market challenges',
  'Expert-led workshops & facilitators',
  'Behavioural tracking & InteractUp Credits',
  'Curated mind games & technical sprints',
  'Guided Delhi sightseeing itinerary',
  'On-ground coordination & all materials',
];

export const IMMERSION_OUTCOMES = [
  '01. Stronger confidence & public communication',
  '02. Practical teamwork & leadership',
  '03. Sharper analytical decision-making',
  '04. Adaptability in unfamiliar environments',
  '05. Entrepreneurial & quantitative thinking',
  '06. Clear awareness of personal strengths',
  '07. Cross-campus & metropolitan exposure',
  '08. Access to future summits & arenas',
];
