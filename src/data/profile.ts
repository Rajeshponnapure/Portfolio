export interface EngagementItem {
  organization: string;
  role: string;
  period: string;
  summary: string;
  deliverables: string[];
}

export const PROFILE = {
  fullName: 'Gnana Rajeswara Reddy',
  shortName: 'Rajesh Reddy',
  monogram: 'GR',
  title: 'AI Systems & Full-Stack Engineer',
  headline: 'Autonomous agents and production web systems.',
  subheadline:
    'I engineer AI voice and video agents, corporate web ecosystems, and client commerce platforms from architecture to launch.',
  currentLocation: 'Hyderabad, India',
  nativeLocation: 'Jammalamadugu, Andhra Pradesh',
  email: 'gnanarajeswarareddy1607@gmail.com',
  links: {
    github: 'https://github.com/rajeshponnapure',
    linkedin: 'https://www.linkedin.com/in/gnanarajeswarareddy/',
  },
  portraits: {
    hero: '/portraits/Hero.png',
    editorialWarm: '/portraits/me-1.png',
    editorialSketch: '/portraits/me-5.png',
    editorialMono: '/portraits/me-4.png',
  },
  story: {
    heading: 'Storyteller by instinct, systems engineer by craft.',
    paragraphs: [
      'Originally from Jammalamadugu, Andhra Pradesh and currently based in Hyderabad, I build production software where reliability and clarity matter equally.',
      'Before writing software, I spent years writing original fiction in Telugu. That habit of structuring pacing, intent, and reader clarity now shapes every architecture diagram, admin workflow, and user interface I ship.',
      'Today my focus sits at the intersection of practical AI automation and real business platforms: multilingual voice telecalling agents, autonomous video and publishing pipelines, institutional web ecosystems, and retail operations dashboards.',
    ],
  },
  engagements: [
    {
      organization: 'Tecksodo Solutions LLP',
      role: 'Full-Stack & AI Product Engineer',
      period: 'Active',
      summary:
        'Built the parent corporate web platform uniting five initiatives alongside Akashavani voice AI, Edofix campus SaaS, and Mana Vaartha media.',
      deliverables: [
        'Akashavani Telugu & English AI voice platform',
        '24-route Next.js 16 corporate website',
        'Edofix SaaS & Mana Vaartha newsroom',
      ],
    },
    {
      organization: 'Client Commerce & Admin Builds',
      role: 'Independent Full-Stack Developer',
      period: '2025 to Present',
      summary:
        'Delivered customer storefronts and operational owner dashboards for Indian retail, consulting, and nonprofit organizations.',
      deliverables: [
        'Satya Stores (Vasavi Enterprises)',
        'Sree Sai Krishna Collections Supplier OS',
        'SKM Trust NGO & Unity Consult CRMs',
      ],
    },
    {
      organization: 'Autonomous AI & Media Agents',
      role: 'Systems Architect & Builder',
      period: '2025 to Present',
      summary:
        'Designed human-in-the-loop multi-agent pipelines for video production, automated Instagram publishing, and local-first desktop execution.',
      deliverables: [
        'Ads Studio & Remotion 4 Video Director',
        'AI Instagram Email-to-Post Agent',
        'TOM Desktop Agent & Content Guru',
      ],
    },
  ] as EngagementItem[],
} as const;
