export type ProjectCategory = 'ai-agents' | 'company-web' | 'commerce-admin';

export interface ProjectCaseStudy {
  slug: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  categoryLabel: string;
  featured: boolean;
  year: string;
  status: string;
  clientOrDomain: string;
  role: string;
  summary: string;
  image: string;
  imageAlt: string;
  videoUrl?: string;
  stack: string[];
  outcomes: string[];
  challenge: string;
  architecture: string;
  highlights: string[];
  liveUrl?: string;
  githubUrl?: string;
}

export const CATEGORY_FILTERS: { id: 'all' | ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Work' },
  { id: 'ai-agents', label: 'AI & Agents' },
  { id: 'company-web', label: 'Company & Platforms' },
  { id: 'commerce-admin', label: 'Commerce & Admin' },
];

export const PROJECTS: ProjectCaseStudy[] = [
  {
    slug: 'ads-video-studio',
    title: 'Ads Studio & AI Video Director',
    subtitle: 'Multi-agent video editing, campaign orchestration, and multi-channel publishing studio',
    category: 'ai-agents',
    categoryLabel: 'AI & Agents',
    featured: true,
    year: '2026',
    status: 'Active Build',
    clientOrDomain: 'Heal with Lakshmipriya (Client Studio)',
    role: 'Lead AI Systems & Full-Stack Engineer',
    summary:
      'Turns raw phone clips and 1-sentence campaign briefs into Telugu-English captioned Reels, YouTube videos, and reviewed ad drafts through six specialized agents.',
    image: '/showcase/ads-video-studio.png',
    imageAlt: 'Ads Studio multi-agent advertising workflow interface across desktop and mobile',
    videoUrl: '/showcase/ads-video-studio-demo.mp4',
    stack: ['Remotion 4', 'React', 'Python', 'Sarvam AI', 'NVENC', 'Meta & YouTube APIs'],
    outcomes: [
      'Cuts campaign briefing from 8 manual fields to a single sentence with 6 specialized agents',
      'Renders 9:16 Reels and 16:9 YouTube edits up to 60 minutes with millisecond Telugu-English captions',
      'Enforces strict human approval gates and PAUSED ad drafts before any live spend or publish',
    ],
    challenge:
      'Small wellness and creator brands struggle to turn hours of raw bilingual phone footage into consistent Reels, YouTube episodes, and compliant paid campaigns without an expensive production team.',
    architecture:
      'Built a 6-agent pipeline (Research, Offer, Channel, Creative, Follow-up, Master Coordinator) paired with a Remotion 4 + NVIDIA NVENC video engine, Sarvam AI codemix transcription, automated B-roll insertion, live platform previews, and unified Meta and YouTube publishers.',
    highlights: [
      '5 studio motion archetypes (stat counters, before/after splits, editorial callouts, 3D checklists, quote ribbons) with procedural audio transitions.',
      'Visual preview queue rendering authentic Instagram Reel, Feed, Facebook Page, Meta Ad, and YouTube layouts with live caption editing.',
      'Safety-first owner allow-list authentication and mandatory review confirmation prior to every outbound publish.',
    ],
  },
  {
    slug: 'tecksodo-web-ecosystem',
    title: 'Tecksodo Corporate & Product Websites',
    subtitle: 'Corporate web platform, product launch surfaces, and institutional engineering for Tecksodo Solutions LLP',
    category: 'company-web',
    categoryLabel: 'Company & Platforms',
    featured: true,
    year: '2026',
    status: 'Shipped',
    clientOrDomain: 'Tecksodo Solutions LLP',
    role: 'Full-Stack Web Engineer',
    summary:
      'Architected the 24-route parent corporate website unifying five company initiatives alongside dedicated product launch pages and institutional management modules.',
    image: '/showcase/tecksodo-ecosystem.png',
    imageAlt: 'Tecksodo Solutions LLP corporate website and Edofix launch platform',
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS v4', 'Framer Motion', 'Zod'],
    outcomes: [
      'Unified 5 active business lines (E-Learning, TSDA, Connect, Edofix, Akashavani) under one architecture',
      'Shipped 24 production routes with hardened contact and careers APIs validated via Zod v4',
      'Automated WebP brand pipelines, Open Graph asset generation, and repository security checks',
    ],
    challenge:
      'Tecksodo Solutions LLP needed an authoritative corporate presence and dedicated product sites capable of representing five distinct verticals without disrupting its existing e-learning domain.',
    architecture:
      'Engineered on Next.js 16 App Router with centralized Tailwind v4 design tokens, sanitized Markdown content pipelines, strict Zod-validated server routes, and motion systems respecting user reduced-motion preferences.',
    highlights: [
      'Strict brand token discipline across corporate landing pages, product showcases, careers intake, and legal routes.',
      'Companion builds across the Tecksodo organization including the TSDA training academy site and Edofix launch surfaces.',
      'Automated lint, strict TypeScript typechecking, and security integrity verification scripts.',
    ],
  },
  {
    slug: 'akashavani-news-platform',
    title: 'Akashavani News Platform',
    subtitle: 'Bilingual local and global newsroom spanning web, mobile, and operational admin',
    category: 'company-web',
    categoryLabel: 'Company & Platforms',
    featured: true,
    year: '2026',
    status: 'Active Build',
    clientOrDomain: 'Tecksodo Media Initiative',
    role: 'Full-Stack & Systems Engineer',
    summary:
      'A 3-tier bilingual English and Telugu newsroom covering constituency-level local stories and global feeds, complete with media quarantine, RBAC, and double-entry finance.',
    image: '/showcase/akashavani-news.png',
    imageAlt: 'Akashavani bilingual Telugu and English news platform across desktop and mobile',
    stack: ['Next.js', 'FastAPI', 'React Native (Expo)', 'SQLite', 'RBAC', 'TypeScript'],
    outcomes: [
      'Cleanly separated 3-tier stack serving web readers, Expo mobile clients, and newsroom admins',
      'Constituency, mandal, and village-level coverage across Andhra Pradesh and Telangana',
      'Integrated media quarantine pipeline, creator rewards, and double-entry ledger accounting',
    ],
    challenge:
      'Hyperlocal regional journalism requires bilingual publishing, strict content moderation before publication, and transparent contributor payouts across both web browsers and mobile devices.',
    architecture:
      'Structured as three decoupled services: a Python FastAPI REST core with SQLite persistence, role-based access control, media quarantine, and financial ledgers; a Next.js web publication; and an Expo React Native mobile companion.',
    highlights: [
      'Bilingual English and Telugu newsroom model with constituency-granular taxonomy and English-default global desks.',
      'Built-in creator rewards tracking and double-entry finance controls designed for verifiable contributor settlements.',
      'Mobile-first reading and reporting experience tested directly on physical devices via Expo Go.',
    ],
  },
  {
    slug: 'ai-instagram-email-agent',
    title: 'AI Instagram Email Publishing Agent',
    subtitle: 'Zero-cost autonomous pipeline turning inbox newsletters into published Instagram carousels',
    category: 'ai-agents',
    categoryLabel: 'AI & Agents',
    featured: true,
    year: '2026',
    status: 'Open Source',
    clientOrDomain: 'Autonomous Publishing System',
    role: 'Creator & AI Engineer',
    summary:
      'Polls Gmail every 15 minutes via IMAP, summarizes AI news locally with zero paid APIs, renders structured carousel visuals, and posts automatically to Instagram via an agent.',
    image: '/showcase/ai-instagram-agent.png',
    imageAlt: 'Auto-generated AI news Instagram carousel posts produced by the email publishing agent',
    stack: ['Python', 'IMAP', 'Local LLM', 'GitHub Actions', 'GitHub Pages', 'Instagram Graph API'],
    outcomes: [
      'Operates at $0 monthly infrastructure and API cost using GitHub Actions and local inference',
      'Automates end-to-end ingestion, summarization, carousel rendering, hosting, and API posting',
      'Keeps inbox credentials and article processing private without third-party SaaS lock-in',
    ],
    challenge:
      'Staying consistent with daily AI news carousels manually takes hours of reading newsletters, distilling key takeaways, designing slides, and scheduling posts.',
    architecture:
      'Scheduled GitHub Actions workflows poll Gmail via IMAP every 15 minutes, extract and summarize articles, render multi-slide visual carousels, stage media through GitHub Pages, and publish directly through the Instagram API.',
    highlights: [
      'Smart IMAP filtering and deduplication so every digest publishes cleanly without duplicate posts.',
      'Automated markdown intelligence reports generated alongside visual carousel assets.',
      'Reproducible zero-budget deployment architecture documented for self-hosting.',
    ],
    githubUrl: 'https://github.com/rajeshponnapure/ai_news_instagram_publishing_agent',
  },
  {
    slug: 'satya-stores-commerce',
    title: 'Satya Stores E-Commerce & Admin',
    subtitle: 'Mobile-first electronics storefront and store-owner operations portal for Vasavi Enterprises',
    category: 'commerce-admin',
    categoryLabel: 'Commerce & Admin',
    featured: true,
    year: '2026',
    status: 'Client Build',
    clientOrDomain: 'Vasavi Enterprises',
    role: 'Full-Stack Developer',
    summary:
      'Built a 16-route electronics and home-appliance store with mobile checkout, dual UPI and Razorpay payment flows, and a dedicated store-owner administration dashboard.',
    image: '/showcase/satya-stores-commerce.png',
    imageAlt: 'Satya Stores electronics storefront across desktop and mobile',
    stack: ['Next.js', 'TypeScript', 'Express', 'Supabase PostgreSQL', 'Razorpay', 'Tailwind CSS'],
    outcomes: [
      'Shipped 16 application routes covering discovery, variants, cart, wishlist, checkout, and admin',
      'Engineered dual payment paths (UPI/bank verification and Razorpay) plus dual storage adapters',
      'Designed dedicated 5-destination mobile navigation tailored for Indian retail shoppers',
    ],
    challenge:
      'Regional electronics retailers need a fast mobile storefront that supports local UPI transfer habits alongside online gateways, paired with a straightforward owner dashboard for catalog and order management.',
    architecture:
      'Built with a Next.js storefront and Express API backed by swappable Supabase PostgreSQL or local JSON persistence, complete with customer address books, order status tracking, and authenticated owner controls.',
    highlights: [
      'Product catalog with instant search, category filtering, variant selection, and persistent wishlist/cart.',
      'Store-owner dashboard for managing inventory, verifying payment states, and fulfilling orders.',
      'Configurable local JSON or Supabase PostgreSQL persistence with mobile-first ergonomics.',
    ],
    githubUrl: 'https://github.com/rajeshponnapure/SATYA-STORES',
  },

  /* -------------------------------------------------------------------------
     Archive Projects (Displayed on /work alongside the 5 Home Flagships)
     ------------------------------------------------------------------------- */
  {
    slug: 'sree-sai-krishna-collections',
    title: 'Sree Sai Krishna Collections & Supplier OS',
    subtitle: 'Jewellery storefront paired with a Meesho-inspired seller inventory and dispatch console',
    category: 'commerce-admin',
    categoryLabel: 'Commerce & Admin',
    featured: false,
    year: '2026',
    status: 'Client Build',
    clientOrDomain: 'Sree Sai Krishna Collections',
    role: 'Full-Stack Engineer',
    summary:
      'Full-stack Indian jewellery e-commerce storefront and staff operations panel featuring SKU inventory audit trails, AWB courier dispatch, returns review, and Razorpay checkout.',
    image: '/showcase/ssk-collections.png',
    imageAlt: 'Sree Sai Krishna Collections jewellery storefront in royal navy and gold',
    stack: ['React', 'TypeScript', 'FastAPI', 'MongoDB', 'Razorpay', 'Tailwind CSS'],
    outcomes: [
      'Delivered separate customer storefront and persistent seller operations console',
      'Built immutable audit logs for every SKU inventory adjustment and order state change',
      'Implemented multi-stage fulfillment with carrier and AWB tracking plus return workflows',
    ],
    challenge:
      'Growing jewellery sellers outgrow chat-based ordering quickly and need structured SKU stock control, purity disclosures, coupon rules, and courier tracking.',
    architecture:
      'FastAPI and MongoDB backend powering both a royal-navy branded React storefront and a staff dashboard with KPIs, coupon management, and auditable stock ledgers.',
    highlights: [
      'Instant search suggestions, quick-view modals, guest/authenticated shopping bags, and Razorpay payments.',
      'Mandatory audit trails on inventory updates and multi-stage packing to dispatch tracking.',
    ],
  },
  {
    slug: 'edofix-institution-platform',
    title: 'Edofix Institutional Management',
    subtitle: 'Multi-tenant school and college administration across web, API, and mobile',
    category: 'company-web',
    categoryLabel: 'Company & Platforms',
    featured: false,
    year: '2026',
    status: 'In Development',
    clientOrDomain: 'Tecksodo Solutions LLP',
    role: 'Full-Stack Engineer',
    summary:
      'Multi-tenant academic and institutional operations platform uniting React web administration, FastAPI services, MongoDB data isolation, and an Expo mobile app.',
    image: '/showcase/edofix-platform.png',
    imageAlt: 'Edofix unified campus infrastructure web platform',
    stack: ['React', 'TypeScript', 'FastAPI', 'MongoDB', 'React Native (Expo)'],
    outcomes: [
      'Architected clean separation across web admin, REST backend, and mobile client',
      'Documented authentication boundaries and security policies across institutional tenants',
      'Built dedicated animated launch landing page for institutional onboarding',
    ],
    challenge:
      'Schools and colleges require reliable multi-tenant separation between administrative offices, faculty workflows, and student access.',
    architecture:
      'FastAPI + PyMongo backend paired with a React + Tailwind CSS admin web portal and a React Native Expo mobile application.',
    highlights: [
      'Multi-tenant data modeling for institutional administration and academic records.',
      'Dedicated marketing launch page engineered with smooth motion choreography.',
    ],
  },
  {
    slug: 'tom-local-desktop-agent',
    title: 'TOM Local Autonomous Desktop Agent',
    subtitle: 'Privacy-first personal OS agent with persistent memory and desktop tool execution',
    category: 'ai-agents',
    categoryLabel: 'AI & Agents',
    featured: false,
    year: '2026',
    status: 'Open Source',
    clientOrDomain: 'Personal AI Infrastructure',
    role: 'Creator & Architect',
    summary:
      'Local-first autonomous desktop assistant powered by Ollama and Hindsight long-term memory that executes file, email, document, browser, and voice workflows.',
    image: '/showcase/tom-desktop-agent.png',
    imageAlt: 'TOM local autonomous desktop agent dashboard and tool graph',
    stack: ['Python', 'Ollama', 'Hindsight Memory', 'FastAPI', 'SQLite', 'Voice I/O'],
    outcomes: [
      'Learns workflow corrections persistently through Hindsight long-term memory',
      'Runs reasoning and tool execution locally without shipping private files to cloud APIs',
      'Combines voice commands, browser automation, and plugin-extensible desktop actions',
    ],
    challenge:
      'Chat interfaces forget user preferences every session and cannot safely execute multi-step desktop tasks across local files, browsers, and email.',
    architecture:
      'Python agent runtime backed by Ollama inference, SQLite state, Hindsight memory banks, safety guardrails, and modular desktop/browser tool plugins.',
    highlights: [
      'Correct-once memory loop so recurring preferences persist automatically across runs.',
      'Safety checks and explicit confirmation boundaries before destructive OS actions.',
    ],
    githubUrl: 'https://github.com/rajeshponnapure/TOM',
  },
  {
    slug: 'content-guru-laya-studio',
    title: 'Content Guru & Laya Studio',
    subtitle: 'Zero-spend creator intelligence workspace for research, scripting, and sponsorship ledgers',
    category: 'ai-agents',
    categoryLabel: 'AI & Agents',
    featured: false,
    year: '2026',
    status: 'Active Build',
    clientOrDomain: 'Creator Operations Tooling',
    role: 'Full-Stack AI Engineer',
    summary:
      'Dockerized creator studio collecting arXiv AI announcements, running two-pass local Ollama scripting and editorial review, and managing INR sponsorship invoices and receipts.',
    image: '/showcase/ads-video-studio.png',
    imageAlt: 'Creator workspace and content planning pipeline',
    stack: ['Python', 'FastAPI', 'Celery', 'PostgreSQL', 'Valkey', 'Ollama', 'Docker'],
    outcomes: [
      'Separates drafting and editorial review into two independent local Ollama passes',
      'Tracks INR sponsorships, deliverables, invoice drafts, and payment balances cleanly',
      'Runs isolated local and CI test suites via Docker Compose with disposable databases',
    ],
    challenge:
      'Technical creators juggle research curation, editorial quality control, multi-platform publishing, and brand sponsorship bookkeeping across disconnected spreadsheets.',
    architecture:
      'Loopback-bound Docker Compose stack combining a web workspace, FastAPI service, Celery worker/scheduler, PostgreSQL, Valkey, and local Ollama models.',
    highlights: [
      'Rights-tracked source ingestion via arXiv feeds and authorized CSV imports.',
      'Strict separation between invoice drafts and settled sponsorship balances.',
    ],
  },
  {
    slug: 'paygate-payment-gateway',
    title: 'PayGate Payment Gateway',
    subtitle: 'Modular payment gateway monolith, isolated card vault, and merchant dashboard',
    category: 'company-web',
    categoryLabel: 'Company & Platforms',
    featured: false,
    year: '2026',
    status: 'In Development',
    clientOrDomain: 'Tecksodo FinTech Initiative',
    role: 'Backend & Dashboard Engineer',
    summary:
      'Gradle monorepo separating a Spring Boot payment core, an isolated card vault service, shared domain contracts, and a Next.js merchant operations dashboard.',
    image: '/showcase/tecksodo-ecosystem.png',
    imageAlt: 'Payment gateway and merchant console architecture',
    stack: ['Java', 'Spring Boot', 'Gradle', 'Next.js', 'TypeScript', 'PostgreSQL'],
    outcomes: [
      'Isolated sensitive card vault logic from core merchant transaction workflows',
      'Defined clean API contracts and local developer infrastructure for reproducible testing',
      'Built merchant-facing dashboard shell for payment inspection and settlement review',
    ],
    challenge:
      'Payment infrastructure demands strict service isolation between card tokenization vaults and merchant operational surfaces.',
    architecture:
      'Multi-module Gradle repository containing the core Spring Boot monolith, standalone vault-service, shared Java libraries, and a Next.js merchant UI.',
    highlights: [
      'Strict boundary isolation between vault-service and merchant dashboard.',
      'Operational documentation and API contract specifications maintained alongside code.',
    ],
  },
  {
    slug: 'evergreen-cafe-qr-ordering',
    title: 'Evergreen Cafe QR Ordering & Staff Board',
    subtitle: 'Instant mobile table ordering with signed QR tokens and verified staff fulfillment',
    category: 'commerce-admin',
    categoryLabel: 'Commerce & Admin',
    featured: false,
    year: '2026',
    status: 'Open Source',
    clientOrDomain: 'Hospitality SaaS Build',
    role: 'Full-Stack Engineer',
    summary:
      'Zero-login mobile table ordering where customers scan signed expiring QR codes, pay securely with server-recalculated totals, and route verified orders straight to kitchen staff.',
    image: '/showcase/satya-stores-commerce.png',
    imageAlt: 'Mobile cafe ordering and staff admin board',
    stack: ['Next.js', 'TypeScript', 'Supabase PostgreSQL', 'Docker', 'Webhooks'],
    outcomes: [
      'Eliminated customer login friction while enforcing signed expiring table tokens server-side',
      'Guaranteed zero lost or duplicated orders via webhook verification and idempotency keys',
      'Built authenticated staff admin board for menu CRUD, table QRs, live orders, and analytics',
    ],
    challenge:
      'Table-side QR ordering apps often trust browser prices or drop paid orders when mobile networks fluctuate.',
    architecture:
      'Next.js App Router storefront and staff board backed by Supabase PostgreSQL with Row-Level Security, server-side price recalculation, and payment audit events.',
    highlights: [
      'Server-side validation of table tokens, cart totals, and idempotent payment webhooks.',
      'Containerized Docker deployment ready for single-location or multi-table hospitality teams.',
    ],
    githubUrl: 'https://github.com/rajeshponnapure/cafe',
  },
  {
    slug: 'skm-trust-ngo-platform',
    title: 'SKM Trust NGO Operations Suite',
    subtitle: 'Donation processing, automated 80G tax receipts, and transparency admin portal',
    category: 'commerce-admin',
    categoryLabel: 'Commerce & Admin',
    featured: false,
    year: '2025',
    status: 'Shipped',
    clientOrDomain: 'SKM Trust (NGO)',
    role: 'Full-Stack Developer Intern',
    summary:
      'MERN platform powering Razorpay donations, automated 80G receipt generation, volunteer onboarding, and a transparent public reporting portal for a charitable trust.',
    image: '/projects/skm-trust-ngo.png',
    imageAlt: 'NGO operations and donations platform',
    stack: ['MongoDB', 'Express', 'React', 'Node.js', 'Razorpay', 'JWT Auth'],
    outcomes: [
      'Automated donor 80G tax receipt generation directly after Razorpay verification',
      'Built authenticated admin CMS for campaign publishing and financial transparency',
      'Streamlined volunteer intake and operational record-keeping into one dashboard',
    ],
    challenge:
      'Nonprofit teams lose days every month manually reconciling donations and issuing compliant 80G tax certificates.',
    architecture:
      'MERN full-stack application with role-protected admin APIs, Razorpay payment verification, and structured donor/volunteer workflows.',
    highlights: [
      'End-to-end Razorpay checkout and automated receipt delivery.',
      'Public transparency surface paired with restricted trustee administration.',
    ],
  },
  {
    slug: 'unity-consult-crm',
    title: 'Unity Consult Client Portal & CRM',
    subtitle: 'Consulting storefront, authenticated client portal, and NestJS operations CRM',
    category: 'company-web',
    categoryLabel: 'Company & Platforms',
    featured: false,
    year: '2025',
    status: 'Shipped',
    clientOrDomain: 'Consulting Platform',
    role: 'Full-Stack Developer',
    summary:
      'Production-intent consulting platform combining a public services site, authenticated client portal, NestJS backend API, payment milestones, and post-purchase support CRM.',
    image: '/projects/unity-consult.png',
    imageAlt: 'Consulting client portal and CRM dashboard',
    stack: ['Next.js', 'NestJS', 'TypeScript', 'PostgreSQL', 'Payments', 'CRM'],
    outcomes: [
      'Connected public service onboarding directly to client portal workspaces and admin CRM',
      'Structured modular NestJS APIs covering auth, notifications, billing, and support tickets',
      'Reduced manual handoffs between sales intake and post-purchase delivery teams',
    ],
    challenge:
      'Consulting firms frequently split marketing websites, payment collection, and client support across incompatible tools.',
    architecture:
      'Next.js frontend and modular NestJS backend serving public marketing routes, private client dashboards, and internal CRM operations.',
    highlights: [
      'Unified lifecycle from consultation booking through milestone payments and support.',
      'Clean NestJS modular architecture with strict validation and role permissions.',
    ],
  },
];

export const FEATURED_PROJECTS = PROJECTS.filter((p) => p.featured);

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
