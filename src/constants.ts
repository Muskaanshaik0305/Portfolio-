import { Project, Skill, Experience } from './types';

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Lumina Dashboard',
    description: 'A high-performance analytics platform for SaaS companies, focusing on real-time data visualization and user behavior tracking.',
    tags: ['React', 'TypeScript', 'D3.js', 'Tailwind'],
    image: 'https://picsum.photos/seed/lumina/800/600',
    link: '#'
  },
  {
    id: '2',
    title: 'Ethereal Commerce',
    description: 'A luxury e-commerce experience built with a focus on minimalist design and fluid micro-interactions.',
    tags: ['Next.js', 'Framer Motion', 'Stripe'],
    image: 'https://picsum.photos/seed/ethereal/800/600',
    link: '#'
  },
  {
    id: '3',
    title: 'Nexus OS',
    description: 'A conceptual web-based operating system interface designed for creative professionals.',
    tags: ['React', 'Three.js', 'Web Audio API'],
    image: 'https://picsum.photos/seed/nexus/800/600',
    link: '#'
  }
];

export const SKILLS: Skill[] = [
  { name: 'React / Next.js', category: 'Frontend', level: 95 },
  { name: 'TypeScript', category: 'Frontend', level: 90 },
  { name: 'Tailwind CSS', category: 'Frontend', level: 98 },
  { name: 'Node.js', category: 'Backend', level: 85 },
  { name: 'PostgreSQL', category: 'Backend', level: 80 },
  { name: 'UI/UX Design', category: 'Design', level: 88 },
  { name: 'Figma', category: 'Design', level: 92 },
  { name: 'Docker', category: 'Tools', level: 75 }
];

export const EXPERIENCES: Experience[] = [
  {
    company: 'Stellar Labs',
    role: 'Senior Frontend Engineer',
    period: '2022 — Present',
    description: 'Leading the design system team and architecting core product features for our flagship analytics suite.'
  },
  {
    company: 'Aura Design Agency',
    role: 'Full Stack Developer',
    period: '2020 — 2022',
    description: 'Developed high-end digital experiences for international clients in the fashion and luxury sectors.'
  },
  {
    company: 'Inception Tech',
    role: 'Junior Developer',
    period: '2018 — 2020',
    description: 'Contributed to the development of a cloud-based collaboration tool used by over 50k users.'
  }
];
