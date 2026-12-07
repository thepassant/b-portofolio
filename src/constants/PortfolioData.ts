import {
  getAboutPageUrl,
  getCommunityPageUrl,
  getContactPageUrl,
  getExperiencePageUrl,
  getProjectsPageUrl,
  getSkillsPageUrl,
} from '@/routing/routingConstants/AppUrls';

/**
 * All the portfolio content lives in this file, so updating the site
 * never means digging through components.
 * Empty strings are optional values: the UI hides whatever is left empty.
 */

export type IconName =
  | 'user'
  | 'layers'
  | 'briefcase'
  | 'chart'
  | 'users'
  | 'send'
  | 'github'
  | 'linkedin'
  | 'mail'
  | 'arrowDown'
  | 'arrowLeft'
  | 'arrowRight'
  | 'download'
  | 'mapPin';

export interface LevelInterface {
  id: string;
  number: string;
  title: string;
  url: string;
  icon: IconName;
  color: string;
  lightColor: string;
  summary: string;
  cta: string;
}

export interface SkillGroupInterface {
  title: string;
  subtitle: string;
  items: string[];
  inProgress?: boolean;
}

export interface ProjectInterface {
  name: string;
  tag: string;
  description: string;
  stack: string[];
  link: string;
  linkLabel: string;
  status?: 'In progress';
  featured?: boolean;
}

export interface ExperienceInterface {
  period: string;
  title: string;
  organisation: string;
  highlights: string[];
  color: string;
}

export interface CommunityInterface {
  name: string;
  description: string;
}

export interface TalkInterface {
  title: string;
  where: string;
  link: string;
}

export const profile = {
  name: 'Bassant Ahmed',
  firstName: 'Bassant',
  initials: 'BA',
  role: 'Software Engineer & AI Builder',
  location: 'Nicosia, Cyprus',
  tagline: 'I build backends that hold up under load, and AI tools that put them to work.',
  availability: 'Open to backend, .NET and AI engineering roles, in Cyprus or remote.',
  // add your email to show it in the footer and on the contact page
  email: '',
  github: 'https://github.com/thepassant',
  githubHandle: 'thepassant',
  linkedin: 'https://linkedin.com/in/ipayman',
  linkedinHandle: 'in/ipayman',
  // e.g. '/assets/files/Bassant-Ahmed-CV.pdf' (put the file in /public/assets/files)
  cvUrl: '',
};

export const levels: LevelInterface[] = [
  {
    id: 'about',
    number: 'Level 1',
    title: 'About me',
    url: getAboutPageUrl(),
    icon: 'user',
    color: 'var(--violet)',
    lightColor: 'var(--violet-light)',
    summary:
      'Software & data engineer from Egypt, based in Nicosia, Cyprus. 3+ years shipping C#/.NET and Python in production at KPMG (2022–2026), now levelling up in distributed systems and production AI.',
    cta: 'See more about me',
  },
  {
    id: 'skills',
    number: 'Level 2',
    title: 'Skills',
    url: getSkillsPageUrl(),
    icon: 'layers',
    color: 'var(--sky)',
    lightColor: 'var(--sky-light)',
    summary: 'The tools in my inventory, and the ones I am training right now.',
    cta: 'See all skills',
  },
  {
    id: 'projects',
    number: 'Level 3',
    title: 'My work',
    url: getProjectsPageUrl(),
    icon: 'briefcase',
    color: 'var(--gold)',
    lightColor: 'var(--gold-light)',
    summary: 'RAG assistants, agent workflows and backend services: treasure from the journey.',
    cta: 'See all projects',
  },
  {
    id: 'experience',
    number: 'Level 4',
    title: 'Experience',
    url: getExperiencePageUrl(),
    icon: 'chart',
    color: 'var(--mint)',
    lightColor: 'var(--mint-light)',
    summary:
      'KPMG, 2022 to 2026: led a peak-hours incident and cut response time by 60%. Led a banking client project and mentored interns.',
    cta: 'See the full journey',
  },
  {
    id: 'community',
    number: 'Level 5',
    title: 'Community',
    url: getCommunityPageUrl(),
    icon: 'users',
    color: 'var(--pink)',
    lightColor: 'var(--pink-light)',
    summary:
      'Part of the GDG Cyprus backend group and a regular at AWS community meetups, where I talk backend architecture.',
    cta: 'See my community',
  },
  {
    id: 'contact',
    number: 'Level 6',
    title: "Let's connect",
    url: getContactPageUrl(),
    icon: 'send',
    color: 'var(--violet)',
    lightColor: 'var(--ink)',
    summary:
      "Hiring for backend, .NET or AI engineering? Or just want to talk systems? Let's build something together.",
    cta: 'Contact me',
  },
];

export const questMap = [
  { step: 'Design', detail: 'Systems & APIs' },
  { step: 'Build', detail: 'Code, tests & tools' },
  { step: 'Ship', detail: 'Deploy & monitor' },
  { step: 'Share', detail: 'Talks & community' },
];

export const about = {
  headline: 'I like systems that stay calm when the traffic does not.',
  paragraphs: [
    'I spent 3+ years at KPMG as a software and data engineer, building C#/.NET services and Python data projects. When I took over new codebases I used AI tools to understand them quickly, which sparked my interest in building AI tools myself.',
    "I'm originally from Egypt. I moved to Cyprus without knowing anyone and built my network from scratch through GDG Cyprus and the AWS community. Today I am going deeper on distributed systems, async architecture and production AI.",
  ],
  facts: [
    { label: 'Work style', value: 'Flexible', detail: 'Open to on-site, hybrid or remote roles' },
    {
      label: 'Education',
      value: 'BSc, 2017',
      detail: 'Business Information Systems, Capital University',
    },
    {
      label: 'Happy to talk about',
      value: 'Systems & AI',
      detail: 'Backend architecture, RAG, MCP agents',
    },
    { label: 'Now learning', value: 'Greek', detail: 'B1 in progress' },
  ],
  mainQuest:
    'Grow into engineering leadership at an international company, and one day run training programmes that help graduates close the gap between university and their first engineering job.',
};

export const skillGroups: SkillGroupInterface[] = [
  {
    title: 'Backend',
    subtitle: 'My day-to-day toolkit',
    items: ['C# / .NET', 'Python', 'FastAPI', 'asyncio', 'REST APIs', 'Microservices'],
  },
  {
    title: 'Data',
    subtitle: 'From queries to pipelines',
    items: ['BigQuery', 'SQL', 'Data modelling', 'Statistics'],
  },
  {
    title: 'AI & ML',
    subtitle: 'LLM apps and deep learning',
    items: [
      'RAG & hybrid search',
      'MCP servers & clients',
      'Function calling',
      'Structured outputs',
      'Agent workflows',
      'TensorFlow',
      'PyTorch',
    ],
  },
  {
    title: 'Cloud & DevOps',
    subtitle: 'Shipping and running it',
    items: ['Azure', 'Azure DevOps', 'AWS', 'Docker', 'CI/CD'],
  },
  {
    title: 'Currently levelling up',
    subtitle: 'Skills I am training through courses and side projects',
    items: [
      'Go',
      'RabbitMQ',
      'PostgreSQL',
      'Redis',
      'gRPC',
      'Kubernetes',
      'Terraform',
      'TDD',
      'DDD',
      'Event-driven design',
    ],
    inProgress: true,
  },
];

export const projects: ProjectInterface[] = [
  {
    name: 'Productivity Advisor',
    tag: 'Featured · RAG',
    description:
      'A hybrid-search RAG assistant that answers productivity questions from a curated knowledge base. My LLM Zoomcamp capstone, covering retrieval, evaluation and monitoring.',
    stack: ['Python', 'Hybrid search', 'LLM evaluation'],
    link: 'https://github.com/thepassant/productivity_advisor',
    linkLabel: 'View the repo',
    featured: true,
  },
  {
    name: 'Job-Search Agent',
    tag: 'Featured · Agents',
    description:
      "A multi-step agent that connects Claude to Zapier's MCP server to search for roles and apply on LinkedIn and Indeed, with the model calling tools in sequence and little manual input.",
    stack: ['MCP', 'Tool calling', 'Automation'],
    link: '',
    linkLabel: 'Case study coming soon',
    featured: true,
  },
  {
    name: 'API Gateway',
    tag: 'Backend',
    description:
      'A Python gateway with a rate limiter and RabbitMQ, built to practise distributed-systems patterns.',
    stack: ['Python', 'RabbitMQ'],
    link: 'https://github.com/thepassant',
    linkLabel: 'See my GitHub profile',
    status: 'In progress',
  },
  {
    name: 'asyncio Toolkit',
    tag: 'Concurrency',
    description: 'Small, tested building blocks for async Python services.',
    stack: ['Python', 'asyncio'],
    link: 'https://github.com/thepassant',
    linkLabel: 'See my GitHub profile',
    status: 'In progress',
  },
  {
    name: 'Vision & Sentiment',
    tag: 'Deep learning',
    description:
      'Image classification on a Kaggle dataset with TensorFlow, and review-sentiment analysis with PyTorch.',
    stack: ['TensorFlow', 'PyTorch'],
    link: 'https://github.com/thepassant',
    linkLabel: 'See my GitHub profile',
  },
];

export const experience: ExperienceInterface[] = [
  {
    period: '2022–2026',
    title: 'Software & Data Engineer',
    organisation: 'KPMG',
    highlights: [
      'Built and maintained C#/.NET backend services, with Python for selected data projects.',
      'Led incident response when a backend failed at peak hours for thousands of users, then shipped an optimisation that cut response time by 60%.',
      'Worked with the product manager to secure a maintenance window and present the business case.',
      'Led a banking client project: owned the project plan and presented demos to the client.',
      'Mentored interns over a summer.',
    ],
    color: 'var(--mint)',
  },
  {
    period: '2026',
    title: 'Courses & certifications',
    organisation: 'DataTalksClub',
    highlights: [
      'LLM Zoomcamp: completed, with the Productivity Advisor capstone.',
      'ML Zoomcamp: in progress (deep learning, serverless, Kubernetes).',
    ],
    color: 'var(--sky)',
  },
  {
    period: '2017',
    title: 'BSc Business Information Systems',
    organisation: 'Capital University',
    highlights: [],
    color: 'var(--violet)',
  },
];

export const community: CommunityInterface[] = [
  {
    name: 'GDG Cyprus',
    description:
      'Member of the backend group, where we dig into backend architecture. Working towards a bigger role in organising and speaking.',
  },
  {
    name: 'AWS Community Cyprus',
    description:
      'A regular at local AWS community gatherings, swapping notes on cloud, infrastructure and what teams are actually shipping.',
  },
];

// add your talks and posts here; the section stays hidden while it is empty
export const talks: TalkInterface[] = [];

// anchor id for a project card, so the home page can link straight to it
export const projectAnchor = (name: string) =>
  `project-${name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')}`;
