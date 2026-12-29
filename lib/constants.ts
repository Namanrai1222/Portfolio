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
  { value: '10', label: 'Simulated trading years' },
  { value: '40', label: 'Platformer levels' },
  { value: '4', label: 'Businesses managed' },
  { value: '60%', label: 'Less prospecting time' },
];

export const PROJECTS: Project[] = [
  {
    id: 'market-survivor',
    title: 'Market Survivor',
    description: 'Trade fictional stocks through ten years of simulated market events. A seed lets players replay the same events, and the game tracks balances in paise to avoid rounding errors.',
    tags: ['Next.js', 'TypeScript', 'Docker', 'Kubernetes'],
    github: 'https://github.com/Namanrai1222/Market-Survivor',
  },
  {
    id: 'just-one-more',
    title: 'Just One More',
    description: 'Navigate 40 levels of shifting floors and hidden traps with a keyboard or touch controls. Automated tests replay the same inputs to check that movement stays consistent.',
    tags: ['Next.js', 'TypeScript'],
    live: 'https://try-one-more.vercel.app/',
    preview: '/just-one-more.jpg',
  },
  {
    id: 'repo-radar',
    title: 'RepoRadar',
    description: 'Maps dependencies and flags exposed credentials in public GitHub repositories. It generates onboarding guides from masked findings and uses row-level security to keep saved reports private.',
    tags: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL', 'Redis'],
    github: 'https://github.com/Namanrai1222/Reporadar',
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
