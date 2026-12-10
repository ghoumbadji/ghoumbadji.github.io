export interface SocialLinks {
  github: string;
  linkedin: string;
}

export const SITE = {
  name: 'Georges Houmbadji',
  description:
    'Personal website, technical blog, research, talks, and thoughts by Georges Houmbadji, AI Engineer in Paris.',
  socials: {
    github: 'https://github.com/ghoumbadji',
    linkedin: 'https://www.linkedin.com/in/ghoumbadji',
  } satisfies SocialLinks,
  nav: [
    { label: 'About', href: '/' },
    { label: 'Blog', href: '/blog' },
    { label: 'Research', href: '/research' },
    { label: 'Talks', href: '/talks' },
    { label: 'Thoughts', href: '/thoughts' },
  ],
} as const;
