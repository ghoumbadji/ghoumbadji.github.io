export interface SocialLinks {
  github: string;
  linkedin: string;
}

export const SITE = {
  handle: 'georges.houmbadji',
  name: 'Georges Houmbadji',
  title: 'georges.houmbadji',
  description:
    'Personal website, technical notes, research, and thoughts by Georges Houmbadji, AI Engineer in Paris.',
  socials: {
    github: 'https://github.com/ghoumbadji',
    linkedin: 'https://www.linkedin.com/in/ghoumbadji',
  } satisfies SocialLinks,
  nav: [
    { label: 'Blog', href: '/blog' },
    { label: 'Research', href: '/research' },
    { label: 'Thoughts', href: '/thoughts' },
  ],
} as const;
