export interface SocialLinks {
  github: string;
  linkedin: string;
}

export const SITE = {
  handle: 'georges.houmbadji',
  name: 'Georges Houmbadji',
  title: 'georges.houmbadji',
  description:
    'Personal blog, projects, and thoughts by Georges Houmbadji, AI Engineer specializing in Search, Recommendation Systems, and Generative AI.',
  role: 'AI Engineer',
  socials: {
    github: 'https://github.com/ghoumbadji',
    linkedin: 'https://www.linkedin.com/in/ghoumbadji',
  } satisfies SocialLinks,
  nav: [
    { label: 'About me', href: '/about' },
    { label: 'Posts', href: '/posts' },
    { label: 'Projects', href: '/projects' },
    { label: 'Thoughts', href: '/thoughts' },
  ],
} as const;
