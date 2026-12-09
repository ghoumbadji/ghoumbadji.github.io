import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { SITE } from '../data/site';
import { getPublishedBlogEntries } from '../utils/content';

export async function GET(context: APIContext) {
  const entries = await getPublishedBlogEntries();

  return rss({
    title: SITE.name,
    description: SITE.description,
    site: context.site ?? 'https://ghoumbadji.github.io',
    items: entries.map((entry) => ({
      title: entry.data.title,
      pubDate: entry.data.date,
      description: entry.data.description,
      link: `/blog/${entry.id}/`,
      categories: entry.data.tags,
    })),
    customData: `<language>en-us</language>`,
  });
}
