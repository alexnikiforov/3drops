// Single source of truth for copy, pricing and people.
// Used by the pages, JSON-LD, /llms.txt and the OG card.

export const principals = [
  {
    id: 'oleksandr',
    name: 'Alex Nikiforov',
    initials: 'AN',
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
    tags: ['System architecture', 'Legacy modernisation', 'AI and API integration', '.NET, React, AWS'],
    knowsAbout: ['System architecture', 'Legacy modernisation', '.NET', 'React', 'Angular', 'AWS', 'Micro-frontends', 'Core banking', 'AI integration'],
  },
];

// Team size drives the copy ("Two principals", "both principals"), so a third partner is a data change.
const numberWords = ['No', 'One', 'Two', 'Three', 'Four', 'Five'];
const firstNames = principals.map((p) => p.name.split(' ')[0]);
export const team = {
  count: principals.length,
  Word: numberWords[principals.length] ?? String(principals.length),
  word: (numberWords[principals.length] ?? String(principals.length)).toLowerCase(),
  all: principals.length === 2 ? 'both' : 'all',
  names: firstNames.length > 1 ? `${firstNames.slice(0, -1).join(', ')} and ${firstNames.at(-1)}` : firstNames[0],
};

// Engagement timeline: change here and every page, FAQ and the OG card follow.
export const weeks = { blueprint: 3, pilot: 9, live: 12 };

export const site = {
  name: '3drops',
  legalName: '3drops',
  url: 'https://3drops.agency',
  domain: '3drops.agency',
  email: 'hello@3drops.agency',
  title: '3drops · We re-route the workflows Australian lenders run on',
  description:
    `${team.Word} principals, product and architecture, rebuild one tangled workflow at an Australian lender or fintech into a traceable production system in your cloud. A ${weeks.blueprint}-week Blueprint, then a ${weeks.pilot}-week Pilot: live ${weeks.live} weeks from kickoff. Fixed scope, fixed price, from A$10,000 ex GST.`,
  tagline: 'Your workflow, re-routed.',
  // Shown in the footer and the continuity block. Change here when a Sydney presence exists.
  location: 'Kyiv, Ukraine · Working with Sydney',
  // AU first. Other markets stay in structured data only, not in page copy.
  areaServed: ['AU', 'NZ', 'GB', 'EU', 'US'],
  currency: 'AUD',
  priceNote: 'All prices in AUD, excluding GST.',
  // Real availability, set by hand. Set slotMonth to null to hide the line.
  // bookedMonth: optional fully booked month shown before the open one.
  // slotMonthKey (YYYY-MM) opens the booking calendar on that month.
  bookedMonth: null as string | null,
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
    note: 'Enterprise modernisation',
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
    figure: '64%',
    text: 'of Australian banking leaders say legacy infrastructure holds back what they can deliver to customers.',
    source: 'AFR Intelligence, 2025',
  },
  {
    figure: '58%',
    text: 'of Australian financial institutions surveyed plan to modernise or replace their loan servicing systems.',
    source: 'Pennant Lending Modernisation Survey, 2025',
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
    week: `Week 0 to ${weeks.blueprint}`,
    title: 'Blueprint',
    text: 'We map one workflow end to end, measure where time and risk go, and agree the number the Pilot has to move. You get the target architecture, a clickable prototype and a fixed quote.',
  },
  {
    week: `Week ${weeks.blueprint} to ${weeks.live}`,
    title: 'Pilot',
    text: 'We build the re-routed workflow inside your cloud and put it in front of real users. Every AI step ends in a human decision and a log entry.',
  },
  {
    week: `Week ${weeks.live} onward`,
    title: 'Retainer, if you want it',
    text: 'We tune what shipped, take on the next workflow and retire the legacy pieces around it, or hand everything to your team.',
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
    term: `${weeks.blueprint} weeks`,
    price: 'From A$10,000',
    priceValue: 10000,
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
    term: `${weeks.pilot} weeks`,
    price: 'From A$40,000',
    priceValue: 40000,
    pitch: 'One re-routed workflow, live in your cloud with real users, measured against the number from the Blueprint.',
    deliverables: [
      'Product ownership: sprint planning, QA and release sign-off',
      'Full-stack build: React or Angular, .NET Core or Node, Postgres or SQL Server',
      'LLM and agent steps inside your cloud, with your keys',
      'Role-based access, audit log and a clean handoff to your team',
      'Your SDLC: pull requests your team reviews, IaC, automated tests, LLM evals and runbooks',
    ],
    cta: 'Discuss a Pilot',
    ctaId: 'tier-pilot',
  },
  {
    index: '03',
    name: 'Principal Retainer',
    term: 'Monthly, 3-month minimum',
    price: 'A$15,000',
    priceValue: 15000,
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

export const pricingNote = `No account managers, no bench and no sales team to fund. ${team.Word} principals, a fixed scope, and a price you see before the first call.`;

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
    title: 'Legacy modernisation and core banking',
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
  { title: 'Your cloud, your keys', text: 'We build inside your repositories and your AWS, Azure or GCP account, in your Australian region. Your data never sits on our servers or trains a public model.' },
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
  text: 'We have delivered from Kyiv for Australian lenders for years without a break, including through the AFR Fast 100 growth years at Dynamoney. Power and connectivity are redundant. And because every line of code, ticket and document lives in your repositories and cloud from day one, nothing about your project depends on our office.',
};

export const faq = [
  {
    q: `Is ${weeks.live} weeks to production realistic for a regulated company?`,
    a: 'For one workflow, yes: one quarter from kickoff to real users. The Blueprint keeps the scope to a single workflow and fixes the target number, and your vendor onboarding and security review run alongside it. The clock starts once access to your cloud and data is in place, and public holidays and the Christmas shutdown do not count against it. What takes longer is usually the rollout across teams, and that is a decision you make with a working system in hand.',
  },
  {
    q: `How do ${team.word} people ship a production Pilot in ${weeks.pilot} weeks?`,
    a: 'By keeping it narrow. The Blueprint fixes one workflow, the systems it touches and the number it has to move, so nothing is discovered mid-build. We reuse proven patterns for integration, review queues and audit logs instead of designing them from scratch, and we use AI-assisted engineering under the same review as any other code. What the Pilot does not include is written into the quote: no core replacement, no second workflow, no rollout beyond the first users.',
  },
  {
    q: 'How is this different from a dev agency or freelancers?',
    a: `Agencies bill hours and leave you to manage scope. We bring product ownership and principal architecture as one accountable unit: the ${team.word} people who scope the work are the ${team.word} people who ship it, against a fixed deliverable list and a fixed price.`,
  },
  {
    q: 'Do you only work with lenders?',
    a: 'No. Regulated fintech is where we have the deepest experience: non-bank lending, asset and equipment finance, broker platforms, banking and collections. We also take on workflow and legacy work in WealthTech, PropTech and logistics, where the same problems show up.',
  },
  {
    q: 'Where are you based, and how do you handle time zones?',
    a: 'We work remotely from Kyiv, Ukraine, and keep overlapping live hours with Sydney. Power and connectivity are redundant, and all work lives in your systems from day one.',
  },
  {
    q: 'How do you handle AI data privacy and compliance?',
    a: 'Deployments run in your cloud with your keys. Your data never trains public models, every AI step ends in a human decision, and every step is written to an audit log your compliance team can read. We design for the obligations you already carry, from your Australian Credit Licence to AML/CTF programs under AUSTRAC, so the workflow produces the evidence your auditors ask for.',
  },
  {
    q: 'We are bound by the Australian Privacy Principles. How do you access our data from offshore?',
    a: 'Your data stays in your cloud, in your Australian region. We work through accounts and access controls you issue and can revoke, on masked or synthetic data by default. Access to production personal information is granted by you, for a named purpose and a set period, and is logged, so cross-border disclosure under APP 8 stays a decision you make and can evidence.',
  },
  {
    q: 'Who do we contract with?',
    a: 'Each engagement runs under a master services agreement and a statement of work, with an NDA signed before any data is shared and a data processing agreement aligned to the Australian Privacy Principles. Contracting entity, insurance certificates and security questionnaire answers are provided during vendor onboarding, which runs alongside the Blueprint.',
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

// /partners: unlisted page for conversations with a prospective Australian co-founder.
// Public repo: model and roles only. Terms are discussed in person.
export const partner = {
  title: 'Sydney-led. Kyiv-built.',
  lede: 'We are looking for a third principal in Australia: the co-founder our clients meet, trust and sign with, backed by principal-level product and architecture on every engagement.',
  why: [
    { title: 'The offer is ready', text: 'A fixed-scope Blueprint and Pilot, prices on the page, a delivery process and a track record built inside an Australian lender.' },
    { title: 'Buyers want someone local', text: 'Australian lenders buy from people they can meet, call in their own hours and contract with under Australian law. From Kyiv alone, that is the first objection on every call.' },
    { title: 'You lead, we build', text: 'Your time goes into the client and the judgement calls on risk and AI. Discovery, architecture and the build sit with principals who have shipped inside Australian lenders.' },
  ],
  roles: [
    {
      who: 'Principal, Australia',
      sub: 'Client lead · Risk and AI',
      owns: ['The face of 3drops in Australia: first conversations and executive relationships', 'Commercial lead: proposals, pricing, contracts', 'The Australian entity, procurement and vendor onboarding', 'Senior judgement on credit risk, data and AI governance, where the client needs it'],
    },
    {
      who: 'Alex',
      sub: 'Product',
      owns: ['Workflow discovery and the Blueprint', 'Product ownership through the Pilot', 'Regulatory framing: KYC/AML, human review gates', 'Prototypes for stakeholder sign-off'],
    },
    {
      who: 'Andriy',
      sub: 'Architecture',
      owns: ['Target architecture and legacy touchpoints', 'Full-stack build inside the client’s cloud', 'LLM steps, evals, audit logs', 'Handoff into the client’s SDLC'],
    },
  ],
  gets: [
    { title: 'Principals behind every conversation', text: 'Whatever you open, two principals scope and deliver it. No juniors to manage, no bench to keep busy.' },
    { title: 'A firm, not a contract', text: 'A co-founder’s stake in the business you help build in Australia.' },
    { title: 'One client at a time', text: 'We take on a single engagement at a time, so the work fits alongside what you already run and never outgrows the team.' },
    { title: 'Experience that compounds', text: 'Our playbooks, patterns and the lessons from every engagement, shared across the three of us.' },
  ],
  fit: [
    'Senior operator in Australian financial services: you have run product, technology, risk or data at a lender or fintech',
    'Trusted by COOs, CTOs and CROs, and able to open a conversation with them',
    'Comfortable leading a commercial conversation, not only a technical one',
    'Wants a stake in a firm, not a contract',
  ],
  notFit: [
    'A sales agent on commission',
    'A name on the website without a role in the work',
    'Hourly staff augmentation or reselling offshore capacity',
  ],
  economics: {
    lede: 'One client, following the route on the main page. Prices in AUD, excluding GST.',
    lines: [
      { label: 'Blueprint', term: `${weeks.blueprint} weeks`, value: 'A$10,000' },
      { label: 'Production Pilot', term: `${weeks.pilot} weeks, less the Blueprint credit`, value: 'from A$30,000' },
      { label: 'Principal Retainer', term: '3-month minimum', value: 'A$45,000' },
    ],
    total: { label: 'First six months with one client', value: 'from A$85,000' },
    note: 'The Blueprint fee is credited in full against the Pilot, so the Pilot line shows what the client pays on top. We run one client at a time.',
  },
  first90: [
    { when: 'Days 1 to 30', text: 'Shape the Australian offer together: positioning, target accounts, the entity and contracting path.' },
    { when: 'Days 31 to 60', text: 'First conversations with buyers in your network, with Alex and Andriy on the calls.' },
    { when: 'Days 61 to 90', text: 'First Blueprint signed, with you as the client’s senior point of contact.' },
  ],
  terms: 'Equity, the Australian entity and how we split the work are discussed in person, not on a web page.',
};

export const objectives = ['Re-route a workflow', 'AI step in a workflow', 'Legacy modernisation', 'Advisory'];
export const budgets = ['Under A$15k', 'A$15k to A$40k', 'A$40k to A$80k', 'A$80k+'];
