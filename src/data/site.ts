// Single source of truth for copy, pricing and people.
// Used by the pages, JSON-LD, /llms.txt and the OG card.

export const site = {
  name: '3drops',
  legalName: '3drops',
  url: 'https://3drops.agency',
  domain: '3drops.agency',
  email: 'hello@3drops.agency',
  title: '3drops · Principal-led product & engineering sprints for regulated B2B',
  description:
    'Ship AI-enabled workflows and modernize legacy systems in 6 weeks, not 12 months. Fixed-scope product leadership and enterprise architecture for FinTech, lending, logistics and operational B2B platforms. From $6,500.',
  location: 'Kyiv, Ukraine (UTC+2)',
  areaServed: ['US', 'AU', 'GB', 'EU'],
  // Real availability, set by hand. Set slotMonth to null to hide the line.
  slotMonth: 'January' as string | null,
  slotsOpen: 1,
  // Cal.com event: a collective event with both principals as hosts.
  calLink: '3drops/30min',
  calOrigin: 'https://app.cal.com',
  // Plausible: set to null to disable analytics.
  plausibleDomain: '3drops.agency' as string | null,
  linkedinCompany: 'https://www.linkedin.com/company/3dropsagency/',
};

export const nav = [
  { href: '/#how-it-works', label: 'How It Works' },
  { href: '/#principals', label: 'Principals' },
  { href: '/#sprints', label: 'Sprints' },
  { href: '/#track-record', label: 'Track Record' },
  { href: '/#faq', label: 'FAQ' },
];

export const credibility = [
  {
    label: 'FinTech Scale · Sydney',
    text: 'Product leadership for lending & CRM platforms (Best CRM 2025, FT APAC Top-10).',
  },
  {
    label: '0→1 AI Product · Paris → YC',
    text: 'Took an AI-driven B2B collections product from raw concept to a 50% collection rate MVP.',
  },
  {
    label: 'Core & Internet Banking',
    text: '15+ years architecting core banking portals, mobile apps & e-signature systems.',
  },
  {
    label: 'Enterprise Modernization',
    text: 'Migrated legacy .NET/Oracle logistics & facilities platforms to AWS microservices & React.',
  },
];

export const principals = [
  {
    id: 'oleksandr',
    name: 'Oleksandr Nikiforov',
    initials: 'ON',
    role: 'Co-Founder, Product Director & Principal Product Owner',
    shortRole: 'Product Director',
    photo: '/img/team/oleksandr.jpg',
    linkedin: 'https://www.linkedin.com/in/nkfrv/',
    bio: '12+ years leading complex B2B and regulated financial products from 0→1 and at enterprise scale. Former Senior Partner at Dynamoney (Sydney) and early product leadership at Respaid (Paris, YC-backed), plus US healthcare and APAC wealth platforms. Combines C-level product strategy, regulatory framing (KYC/AML), and hands-on prototyping, so engineering builds what actually moves revenue.',
    tags: ['Product Strategy', 'Product Ownership', 'Regulated Workflows', 'Prototyping'],
    knowsAbout: ['Product strategy', 'Product ownership', 'KYC/AML workflows', 'Regulated financial products', 'Prototyping', 'Product design'],
  },
  {
    id: 'andriy',
    name: 'Andriy Zherdiy',
    initials: 'AZ',
    role: 'Co-Founder, Principal Systems & Full-Stack Architect',
    shortRole: 'Principal Architect',
    photo: '/img/team/andriy.jpg',
    linkedin: 'https://www.linkedin.com/in/andriy-zherdiy',
    bio: '15 years in software engineering across core banking, enterprise logistics, and high-scale web platforms (GlobalLogic, Lohika, Luxoft, UNITY-BARS). Deep specialist in modernizing legacy .NET/Oracle systems into cloud-native microservices, architecting micro-frontends (React/Angular/TypeScript), and shipping secure AI integrations from first prototype to production.',
    tags: ['System Architecture', 'Legacy Modernization', 'AI / API Integration', '.NET / React / AWS'],
    knowsAbout: ['System architecture', 'Legacy modernization', '.NET', 'React', 'Angular', 'AWS', 'Micro-frontends', 'Core banking', 'AI integration'],
  },
];

export type Sprint = {
  index: string;
  name: string;
  term: string;
  price: string;
  priceValue: number;
  priceUnit?: string;
  pitch: string;
  deliverables: string[];
  note?: string;
  cta: string;
  ctaId: string;
  featured?: boolean;
};

export const sprints: Sprint[] = [
  {
    index: '01',
    name: 'Product & Architecture Blueprint',
    term: '2 Weeks',
    price: 'From $6,500',
    priceValue: 6500,
    pitch: 'De-risk your roadmap before committing engineering budget.',
    deliverables: [
      'Product discovery, commercial framing & prioritized PRD',
      'Legacy bottleneck audit & target system architecture',
      'AI workflow design: data boundaries & human-in-the-loop',
      'Interactive functional prototype for stakeholder alignment',
      'Fixed quote & phased plan for implementation',
    ],
    cta: 'Book a Blueprint Call',
    ctaId: 'tier-blueprint',
    featured: true,
  },
  {
    index: '02',
    name: 'Production Pilot / Regulated MVP',
    term: '6 Weeks',
    price: 'From $24,000',
    priceValue: 24000,
    pitch: 'Go from validated blueprint to a working, compliant system.',
    deliverables: [
      'Dedicated Product Ownership (sprint planning, QA sign-off)',
      'Full-stack build (React/Angular/TS, .NET Core/Node, SQL/Postgres)',
      'Secure LLM/Agent integration inside your cloud (BYOK)',
      'Role-based access, auditability & clean handoff to your team',
    ],
    cta: 'Discuss a 6-Week Build',
    ctaId: 'tier-pilot',
  },
  {
    index: '03',
    name: 'Fractional Product & Tech Retainer',
    term: 'Monthly · Min. 3 Mo',
    price: '$9,500',
    priceValue: 9500,
    priceUnit: '/ mo',
    pitch: 'Ongoing product direction and senior execution, without $400k+ of executive overhead.',
    deliverables: [
      'Predictable 2-week release cycles',
      'Roadmap ownership, AI workflow tuning & legacy retirement',
      'Async-first collaboration + 2x-weekly executive syncs',
    ],
    note: 'Capped at 2 active clients simultaneously.',
    cta: 'Check Availability',
    ctaId: 'tier-retainer',
  },
];

export const cases = [
  {
    id: 'collections',
    title: '0→1 AI-Driven B2B Collections MVP',
    sector: 'FinTech · Paris → Y Combinator',
    metric: '50%',
    metricLabel: 'early collection rate',
    challenge: 'SMBs needed a compliant, automated way to recover unpaid invoices without manual follow-ups.',
    execution: 'Owned the full 0→1 product lifecycle: concept, B2B compliance flows, MVP delivery, early user validation, and hiring the initial tech team.',
    outcome: 'Early 50% collection rates with initial SMB customers, forming the product traction behind Y Combinator backing.',
    led: 'Oleksandr',
  },
  {
    id: 'lending',
    title: 'Enterprise Lending, Broker Portal & High-Load CRM',
    sector: 'FinTech · Sydney',
    metric: 'Best CRM',
    metricLabel: 'Provider 2025 · Best Portfolio Software 2024',
    challenge: 'Scaling SME asset finance, broker operations, KYC/AML, and business credit cards across web and mobile.',
    execution: 'Partnered with CEO, CPO, and CTO to drive product vision, launch the nationwide broker portal, and align multi-product growth.',
    outcome: 'Best Portfolio Management Software (2024) & Best CRM Provider (2025); featured in Forbes 100 to Watch.',
    led: 'Oleksandr',
  },
  {
    id: 'modernization',
    title: 'Legacy Enterprise Modernization & Core Banking',
    sector: 'Logistics & Banking · EU & UA',
    metric: '.NET → AWS',
    metricLabel: 'microservices & micro-frontends',
    challenge: 'Legacy ASP.NET and core banking systems blocking delivery speed, multi-team scaling, and digital workflows.',
    execution: 'Led migration of a major logistics platform to .NET Core microservices + Angular on AWS, architected React micro-frontends (SingleSpa), and built Internet Banking & e-signature systems from scratch.',
    outcome: 'Removed the legacy release bottleneck, let several teams ship in parallel, and digitized paper-heavy banking operations.',
    led: 'Andriy',
  },
];

export const principles = [
  { title: 'Scope Lock', text: 'Fixed deliverables and dates agreed before kickoff. No open-ended billing.' },
  { title: 'Async-First', text: 'A live shared workspace, written decisions, and two interactive demos a week instead of status meetings.' },
  { title: 'Your Cloud, Your Keys', text: 'Built inside your repos and AWS/Azure/GCP perimeter. Data never touches agency servers.' },
  { title: 'Zero Lock-In', text: '100% IP transfer, clean code, and documentation your internal engineers can own on day one.' },
];

export const faq = [
  {
    q: 'How is this different from hiring a dev agency or freelancers?',
    a: 'Agencies bill hours and expect you to manage scope. We bring executive Product Ownership and Principal Architecture as one accountable unit: the two people who scope the work are the two people who ship it, against a fixed deliverable list and a fixed price.',
  },
  {
    q: 'Where are you based, and how do you handle US, EU, and APAC time zones?',
    a: 'We work remotely from Kyiv, Ukraine (UTC+2), with years of uninterrupted delivery for Sydney, Europe, and US East Coast leadership teams. We run full power and connectivity redundancy and keep overlapping live windows with every client.',
  },
  {
    q: 'How do you handle AI data privacy and regulated compliance?',
    a: 'Exclusively BYOK and client-hosted deployments. Your data never trains public models, and every AI step includes human-in-the-loop controls and an audit trail.',
  },
  {
    q: 'Who owns the code, specs, and intellectual property?',
    a: '100% yours upon milestone payment. No proprietary licenses or runtime dependencies on us.',
  },
  {
    q: 'Can you work alongside our internal engineering or product team?',
    a: 'Yes. Half our work is partnering with an internal CTO or VP of Product to unblock a legacy migration or ship a new AI module they later scale in-house.',
  },
];

export const objectives = ['Legacy Modernization', 'AI Workflow Integration', '0→1 Regulated MVP', 'Advisory'];
export const budgets = ['<$10k', '$10k–$25k', '$25k–$50k', '$50k+'];
