import type {
  Project,
  Skill,
  NavItem,
  Certification,
  ExperienceItem,
  ToolPill,
} from './types';

// ─── Navigation ──────────────────────────────────────────────────────────────
export const NAV_ITEMS: NavItem[] = [
  { label: 'Projects', href: '#work' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export const STATS = [
  { value: '59,820', label: 'Articles in dataset' },
  { value: '94.08%', label: 'Test set accuracy' },
  { value: '4', label: 'Businesses managed' },
  { value: '60%', label: 'Less prospecting time' },
];

export const PROJECTS: Project[] = [
  {
    id: 'cipher-sentinel',
    title: 'Cipher Sentinel',
    description: 'An English news classifier that highlights the words behind each prediction. It reached 94.08% accuracy on 5,998 held-out articles.',
    tags: ['Python', 'scikit-learn', 'Flask'],
    category: 'ml',
    github: 'https://github.com/Namanrai1222/Fake-news-detection-using-BERT',
    live: 'https://fake-news-detection-using-nlp-seven.vercel.app/',
    preview: '/cipher-sentinel.jpg',
  },
  {
    id: 'just-one-more',
    title: 'Just One More',
    description: 'A browser platformer with 40 levels of shifting floors and hidden traps. Players can use a keyboard or touch controls to find the exit.',
    tags: ['TypeScript', 'Browser game'],
    category: 'web',
    github: 'https://github.com/Namanrai1222/Try-one-more',
    live: 'https://try-one-more.vercel.app/',
    preview: '/just-one-more.jpg',
  },
  {
    id: 'repo-radar',
    title: 'RepoRadar',
    description: 'Maps the files and dependencies in a public GitHub repository and generates a guide for developers joining the project.',
    tags: ['Next.js', 'TypeScript', 'Supabase'],
    category: 'web',
    github: 'https://github.com/Namanrai1222/Reporadar',
  },
  {
    id: 'nexus-forum',
    title: 'Nexus Forum',
    description: 'A community forum with threaded discussions, live vote counts and notifications for new replies.',
    tags: ['React', 'Express', 'PostgreSQL'],
    category: 'web',
    github: 'https://github.com/Namanrai1222/Nexus',
  },
  {
    id: 'auto-saas-builder',
    title: 'Auto SaaS Builder',
    description: 'Schedules jobs, coordinates workers and automates deployments across separate client environments.',
    tags: ['Node.js', 'Axios', 'GitHub Actions'],
    category: 'automation',
    github: 'https://github.com/Namanrai1222/auto-saas-builder',
  },
  {
    id: 'indevaa-crm',
    title: 'Indevaa Lead Pipeline',
    description: 'Collects prospect details in Notion and triggers personalized outreach. The workflow cut manual prospecting time by 60%.',
    tags: ['Apify', 'n8n', 'Notion'],
    category: 'automation',
  },
];

// ─── Skills ──────────────────────────────────────────────────────────────────
export const SKILLS: Skill[] = [
  // Languages
  { name: 'Python', level: 90, group: 'languages' },
  { name: 'JavaScript', level: 75, group: 'languages' },
  { name: 'SQL', level: 70, group: 'languages' },
  { name: 'PHP', level: 60, group: 'languages' },
  // ML & DS
  { name: 'Scikit-learn', level: 85, group: 'ml' },
  { name: 'Pandas / NumPy', level: 80, group: 'ml' },
  { name: 'TF-IDF / LIME', level: 80, group: 'ml' },
  // Web
  { name: 'Flask', level: 75, group: 'web' },
  { name: 'Node.js / Express', level: 70, group: 'web' },
  { name: 'REST APIs', level: 80, group: 'web' },
];

// ─── Tools ───────────────────────────────────────────────────────────────────
export const TOOLS: ToolPill[] = [
  { name: 'Git' },
  { name: 'GitHub' },
  { name: 'Docker' },
  { name: 'Apify' },
  { name: 'n8n' },
  { name: 'PostgreSQL' },
  { name: 'Postman' },
  { name: 'Jupyter' },
  { name: 'Axios' },
  { name: 'Notion API' },
  { name: 'LangChain' },
  { name: 'FastAPI' },
];

// ─── Experience ───────────────────────────────────────────────────────────────
export const EXPERIENCE: ExperienceItem[] = [
  {
    company: 'Alambrix',
    role: 'Software Engineer',
    period: 'Sep 2026 – Present',
    location: 'Internship, remote',
    bullets: [
      'Build React and TypeScript screens for inventory, purchasing and point-of-sale billing in Arthiq AI.',
      'Prevented duplicate sales and preserved carts across refreshes and network failures. Tested checkout with Vitest.',
      'Integrated REST APIs with TanStack Query and preserved purchase form entries during navigation.',
    ],
  },
  {
    company: 'Indevaa Studio',
    role: 'Social Media Marketing Manager',
    period: 'Nov 2025 – Present',
    location: 'Full-time, remote for a Dehradun-based agency',
    bullets: [
      'Plan Instagram and LinkedIn content for four businesses, from short video scripts to carousel layouts.',
      'Manage client outreach, onboarding and proposals. Built an Apify and n8n workflow that cut manual prospecting time by 60%.',
    ],
  },
  {
    company: 'HV Technologies',
    role: 'Software Development Intern',
    period: 'Aug 2026 – Sep 2026',
    location: 'Internship, remote',
    bullets: [
      'Worked on DFHPL ERP, an internal system built with React, TypeScript and Supabase to manage inventory, production, purchasing and sales.',
    ],
  },
];

// ─── Certifications ───────────────────────────────────────────────────────────
export const CERTIFICATIONS: Certification[] = [
  { issuer: 'Oracle Academy', title: 'Database Programming with SQL' },
  { issuer: 'Infosys Springboard', title: 'Data Analytics Bundle' },
  { issuer: 'Infosys Springboard', title: 'MS SQL Server' },
  { issuer: 'Infosys Springboard', title: 'Computational Problem Solving' },
  { issuer: 'Infosys Springboard', title: 'Python Fundamentals' },
  { issuer: 'Infosys Springboard', title: 'Next Gen Technologies' },
];

// ─── Social Links ─────────────────────────────────────────────────────────────
export const SOCIAL = {
  github: 'https://github.com/namanrai1222',
  linkedin: 'https://www.linkedin.com/in/namanrai1204',
  email: 'mailto:namanrai1204@gmail.com',
  resume: '/resume.pdf',
};

export const FILTER_TABS = [
  { label: 'All', value: 'all' },
  { label: 'ML', value: 'ml' },
  { label: 'Web', value: 'web' },
  { label: 'Automation', value: 'automation' },
] as const;

// ─── Testimonials ─────────────────────────────────────────────────────────────
export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Client, D2C Skincare Brand',
    role: 'Founder',
    text: 'Naman mapped our entire content strategy in a week. The growth roadmap he built actually made sense — not just generic advice.',
    avatar: 'S',
  },
  {
    id: 't2',
    name: 'Client, Fashion Startup',
    role: 'Marketing Lead',
    text: 'The lead pipeline he automated saved us 15 hours a week. I didn\'t know that was even possible without a full dev team.',
    avatar: 'R',
  },
  {
    id: 't3',
    name: 'Peer, NIET Hackathon',
    role: 'Team Lead',
    text: 'His NLP pipeline was the most production-ready student project I\'ve seen. The LIME explainability layer was a genuinely clever touch.',
    avatar: 'A',
  },
];

// ─── Type declarations for new entities ──────────────────────────────────────
export interface Testimonial {
  id: string;
  name: string;
  role: string;
  text: string;
  avatar: string;
}
