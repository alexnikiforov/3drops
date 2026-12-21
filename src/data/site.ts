// Single source of truth for copy, pricing and people.
// Used by the pages, JSON-LD, /llms.txt and the OG card.

export const site = {
  name: '3drops',
  legalName: '3drops',
  url: 'https://3drops.agency',
  domain: '3drops.agency',
  email: 'hello@3drops.agency',
  title: '3drops · We re-route the workflows regulated fintech runs on',
  description:
    'Two principals, product and architecture, rebuild one tangled workflow into a traceable production system in your cloud. A 2-week Blueprint, then a 6-week Pilot: live 8 weeks from kickoff. Fixed scope, fixed price, from $6,500.',
  tagline: 'Your workflow, re-routed.',
  location: 'Kyiv, Ukraine (UTC+2)',
  areaServed: ['US', 'AU', 'GB', 'EU'],
  // Real availability, set by hand. Set slotMonth to null to hide the line.
  // bookedMonth: optional fully booked month shown before the open one.
  // slotMonthKey (YYYY-MM) opens the booking calendar on that month.
  bookedMonth: 'January' as string | null,
  slotMonth: 'February' as string | null,
  slotMonthKey: '2027-02' as string | null,
  slotsOpen: 1,
  // Cal.com event: a collective event with both principals as hosts.
  calLink: '3drops/30min',
  calOrigin: 'https://app.cal.com',
  callLength: '30-min',
  // Umami Cloud analytics: set to null to disable.
  umamiWebsiteId: 'b3b381db-848c-42f5-bae0-c0bdb46449c0' as string | null,
  linkedinCompany: 'https://www.linkedin.com/company/3dropsagency/',
};

export const nav = [
  { href: '/#where-it-breaks', label: 'Problem' },
  { href: '/#how-it-works', label: 'How it works' },
  { href: '/#pricing', label: 'Pricing' },
  { href: '/#track-record', label: 'Track record' },
  { href: '/#principals', label: 'Principals' },
  { href: '/#faq', label: 'FAQ' },
];

// Facts about companies our principals worked at. These are the companies' results, not ours.
// Kept unnamed on purpose: the work, the scale and the outcome, not the logos.
export const credibility = [
  {
    figure: '#1',
    note: 'SME lending · Australia',
    label: 'Product lead at the lender that topped the AFR Fast 100',
    text: 'Senior Partner running product for a lender’s broker portal and lending platform, through #1 in the AFR Fast 100 (2021) and top 10 in the FT Asia-Pacific High-Growth ranking in 2022 and 2023.',
  },
  {
    figure: 'YC',
    note: 'AI collections · Europe',
    label: 'An AI agent in a regulated money flow, from zero',
    text: 'Early product lead on AI-driven B2B debt collection: compliance flows, MVP and first customers. The company went on to Y Combinator and now reports about half of overdue invoices recovered within 20 days.',
  },
  {
    figure: '19+',
    note: 'Years in banking systems',
    label: 'Internet banking and e-signature, built from scratch',
    text: 'Architecture across core banking, internet banking and e-signature systems that took paper-heavy bank operations digital.',
  },
  {
    figure: '.NET→AWS',
    note: 'Enterprise modernization',
    label: 'Legacy cores moved to the cloud while the business ran on them',
    text: '.NET and Oracle platforms rebuilt as cloud microservices and React micro-frontends, so several teams could ship in parallel.',
  },
];

// Where workflows break: the faults the hero diagram resolves.
export const faults = [
  { title: 'Intake by inbox', text: 'Documents arrive as attachments and get typed into the system of record by hand.' },
  { title: 'Re-keying', text: 'The same data is entered two or three times, by different teams, in different tools.' },
  { title: 'Approvals in chat', text: 'Decisions live in email and Slack threads, so nobody can show who approved what, or why.' },
  { title: 'A core nobody touches', text: 'A .NET or Oracle system that new tools cannot safely talk to, so work routes around it.' },
  { title: 'The sidecar AI pilot', text: 'A demo that runs next to the workflow instead of inside it, so it never reaches production.' },
];

// External evidence for the problem statement. Keep the sources attached.
export const evidence = [
  {
    figure: '12%',
    text: 'of North American lenders in a McKinsey and IACPM study had deployed a generative AI use case in credit.',
    source: 'McKinsey and IACPM, 2025',
  },
  {
    figure: '68%',
    text: 'of US lenders in Celent’s survey named a core system that cannot connect to new data and decisioning as their top reason to invest.',
    source: 'Celent, 2025',
  },
];

export const workflows = [
  { name: 'Document intake', replaces: 'Downloading attachments and re-typing them', measure: 'Minutes from receipt to a structured record' },
  { name: 'Team-to-team handoff', replaces: 'Email chains and status calls between sales, ops and credit', measure: 'Touches per case, time in queue' },
  { name: 'Decision preparation', replaces: 'Copy and paste from five systems into a memo', measure: 'Analyst hours per case' },
  { name: 'Policy and exception checks', replaces: 'Checklists kept in spreadsheets', measure: 'Exceptions caught before human review' },
  { name: 'Collections and follow-up', replaces: 'Manual reminder schedules', measure: 'Days to first contact, recovery rate' },
  { name: 'Legacy integration layer', replaces: 'Point-to-point scripts around the core', measure: 'Integration lead time, release frequency' },
];

export const route = [
  {
    week: 'Week 0 to 2',
    title: 'Blueprint',
    text: 'We map one workflow end to end, measure where time and risk go, and agree the number the Pilot has to move. You get the target architecture, a clickable prototype and a fixed quote.',
  },
  {
    week: 'Week 2 to 8',
    title: 'Pilot',
    text: 'We build the re-routed workflow inside your cloud and put it in front of real users. Every AI step ends in a human decision and a log entry.',
  },
  {
    week: 'Week 8 onward',
    title: 'Retainer, if you want it',
    text: 'We tune what shipped, take on the next workflow and retire the legacy pieces around it, or hand everything to your team.',
  },
];

export const principals = [
  {
    id: 'oleksandr',
    name: 'Alex Nikiforov',
    initials: 'ON',
    role: 'Co-Founder, Product Director & Principal Product Owner',
    shortRole: 'Product Director',
    photo: '/img/team/oleksandr.jpg',
    linkedin: 'https://www.linkedin.com/in/nkfrv/',
    bio: '12+ years leading complex B2B and regulated financial products, from 0 to 1 and at scale. Former Senior Partner at Dynamoney (formerly Grow Finance, Sydney), where he led product for the broker portal and lending platform, and early product lead at Respaid (Paris, Y Combinator). Also US healthcare and APAC wealth platforms. Pairs commercial product strategy and regulatory framing (KYC/AML) with hands-on prototyping.',
    tags: ['Product strategy', 'Product ownership', 'Regulated workflows', 'Prototyping'],
    knowsAbout: ['Product strategy', 'Product ownership', 'KYC/AML workflows', 'Regulated financial products', 'Lending platforms', 'Prototyping'],
  },
  {
    id: 'andriy',
    name: 'Andriy Zherdiy',
    initials: 'AZ',
    role: 'Co-Founder, Principal Systems & Full-Stack Architect',
    shortRole: 'Principal Architect',
    photo: '/img/team/andriy.jpg',
    linkedin: 'https://www.linkedin.com/in/andriy-zherdiy',
    bio: '19+ years in software engineering across core banking, enterprise logistics and high-scale web platforms (GlobalLogic, Lohika, Luxoft, UNITY-BARS). Specialist in moving legacy .NET and Oracle systems to cloud-native microservices, architecting React and Angular micro-frontends, and taking AI integrations from first prototype to production.',
    tags: ['System architecture', 'Legacy modernization', 'AI and API integration', '.NET, React, AWS'],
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
    name: 'Blueprint',
    term: '2 weeks',
    price: 'From $6,500',
    priceValue: 6500,
    pitch: 'Know exactly what to build, what it will move and what it will cost, before you commit an engineering budget.',
    deliverables: [
      'Workflow map with time and risk measured at every handoff',
      'The target number for the Pilot, agreed in writing',
      'Target architecture: legacy touchpoints, data boundaries, human review gates',
      'Clickable prototype for stakeholder sign-off',
      'Fixed quote and plan for the Pilot',
    ],
    cta: 'Book a Blueprint call',
    ctaId: 'tier-blueprint',
    featured: true,
  },
  {
    index: '02',
    name: 'Production Pilot',
    term: '6 weeks',
    price: 'From $24,000',
    priceValue: 24000,
    pitch: 'One re-routed workflow, live in your cloud with real users, measured against the number from the Blueprint.',
    deliverables: [
      'Product ownership: sprint planning, QA and release sign-off',
      'Full-stack build: React or Angular, .NET Core or Node, Postgres or SQL Server',
      'LLM and agent steps inside your cloud, with your keys',
      'Role-based access, audit log and a clean handoff to your team',
    ],
    cta: 'Discuss a Pilot',
    ctaId: 'tier-pilot',
  },
  {
    index: '03',
    name: 'Principal Retainer',
    term: 'Monthly, 3-month minimum',
    price: '$9,500',
    priceValue: 9500,
    priceUnit: '/ mo',
    pitch: 'Senior product and architecture leadership for the next workflows, without hiring two executives.',
    deliverables: [
      'Releases every two weeks',
      'Roadmap ownership, AI workflow tuning and legacy retirement',
      'Async by default, two live sessions a week',
    ],
    note: 'Two clients at a time, at most.',
    cta: 'Check availability',
    ctaId: 'tier-retainer',
  },
];

export const pricingNote = 'No account managers, no bench and no sales team to fund. Two principals, a fixed scope, and a price you see before the first call.';

export const cases = [
  {
    id: 'lending',
    title: 'SME lending platform and broker portal',
    sector: 'Dynamoney (formerly Grow Finance), Sydney',
    metric: '5 min',
    metricLabel: 'broker deal submission for regular users, per Dynamoney (2025)',
    challenge: 'A fast-growing SME and asset finance lender had to scale broker operations, KYC/AML and new products, including a business credit card, across web and mobile.',
    execution: 'Worked with the CEO, CPO and CTO on product direction, launched the nationwide broker portal and kept the lending products aligned as the business grew.',
    outcome: 'Dynamoney reports 5-minute submissions for regular broker users. The company was #1 in the AFR Fast 100 (2021) and top 10 in the FT Asia-Pacific High-Growth ranking in 2022 and 2023.',
    led: 'Alex',
  },
  {
    id: 'collections',
    title: 'AI-driven B2B collections, 0 to 1',
    sector: 'Respaid, Paris · Y Combinator',
    metric: '0 to 1',
    metricLabel: 'concept, compliance flows, MVP and first team',
    challenge: 'SMBs needed a compliant, automated way to recover unpaid invoices without manual follow-ups.',
    execution: 'Owned the early product lifecycle: concept, B2B compliance flows, MVP delivery, validation with first users, and hiring the initial tech team.',
    outcome: 'The product went on to Y Combinator. Respaid publicly reports 50% of invoices collected within 20 days.',
    led: 'Alex',
  },
  {
    id: 'modernization',
    title: 'Legacy modernization and core banking',
    sector: 'Logistics and banking, EU and Ukraine',
    metric: '.NET to AWS',
    metricLabel: 'microservices and micro-frontends',
    challenge: 'Legacy ASP.NET and core banking systems were blocking delivery speed, multi-team work and digital workflows.',
    execution: 'Led the move of a major logistics platform to .NET Core microservices and Angular on AWS, architected React micro-frontends (single-spa), and built internet banking and e-signature systems from scratch.',
    outcome: 'Removed the legacy release bottleneck, let several teams ship in parallel, and took paper-heavy banking operations digital.',
    led: 'Andriy',
  },
];

export const principles = [
  { title: 'Your cloud, your keys', text: 'We build inside your repositories and your AWS, Azure or GCP account. Your data never sits on our servers or trains a public model.' },
  { title: 'A human decides', text: 'AI drafts, extracts and checks. A named person makes every decision that matters, and each step is logged with who, what and when.' },
  { title: 'Fixed scope, fixed price', text: 'Deliverables, dates and price are agreed in writing before kickoff. No hourly billing.' },
  { title: 'All IP is yours', text: 'Code, specs and documentation transfer to you on payment, with nothing that runs on us.' },
];

export const turnDown = [
  'Hourly staff augmentation',
  'Landing pages, branding or consumer apps',
  'AI that makes credit or eligibility decisions with no human in the loop',
  'Projects with no owner on your side',
  'Fixed bids on an undefined scope. That is what the Blueprint is for.',
];

export const continuity = {
  title: 'Based in Kyiv. Built for continuity.',
  text: 'We have delivered from Kyiv for teams in Australia, Europe and the US for years without a break. Power and connectivity are redundant. And because every line of code, ticket and document lives in your repositories and cloud from day one, nothing about your project depends on our office.',
};

export const faq = [
  {
    q: 'Is 8 weeks to production realistic for a regulated company?',
    a: 'For one workflow, yes. The Blueprint keeps the scope to a single workflow and fixes the target number, and your vendor onboarding and security review run in parallel with it. What takes longer is usually the rollout across teams, and that is a decision you make with a working system in hand.',
  },
  {
    q: 'How is this different from a dev agency or freelancers?',
    a: 'Agencies bill hours and leave you to manage scope. We bring product ownership and principal architecture as one accountable unit: the two people who scope the work are the two people who ship it, against a fixed deliverable list and a fixed price.',
  },
  {
    q: 'Do you only work with lenders?',
    a: 'No. Regulated fintech is where we have the deepest experience: lending, broker platforms, banking, collections. We also take on workflow and legacy work in logistics, PropTech and HealthTech, where the same problems show up.',
  },
  {
    q: 'Where are you based, and how do you handle time zones?',
    a: 'We work remotely from Kyiv, Ukraine (UTC+2), and keep overlapping live hours with Sydney, Europe and the US East Coast. Power and connectivity are redundant, and all work lives in your systems from day one.',
  },
  {
    q: 'How do you handle AI data privacy and compliance?',
    a: 'Deployments run in your cloud with your keys. Your data never trains public models, every AI step ends in a human decision, and every step is written to an audit log your compliance team can read.',
  },
  {
    q: 'Who owns the code, specs and IP?',
    a: 'You do, in full, on milestone payment. No proprietary licenses and no runtime dependencies on us.',
  },
  {
    q: 'Can you work alongside our internal team?',
    a: 'Yes. Much of our work is with an internal CTO or VP of Product: we unblock a legacy migration or ship a new AI workflow that their team then owns and scales.',
  },
];

export const objectives = ['Re-route a workflow', 'AI step in a workflow', 'Legacy modernization', 'Advisory'];
export const budgets = ['Under $10k', '$10k to $25k', '$25k to $50k', '$50k+'];
