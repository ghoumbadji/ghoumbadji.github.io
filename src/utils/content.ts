import { getCollection, type CollectionEntry } from 'astro:content';

export interface AdjacentEntry {
  id: string;
  title: string;
}

async function getPublishedCollection<T extends 'blog' | 'thoughts'>(
  collection: T
): Promise<CollectionEntry<T>[]> {
  return (await getCollection(collection, ({ data }) => !data.draft)).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf()
  );
}

export const getPublishedBlogEntries = () => getPublishedCollection('blog');
export const getPublishedThoughts = () => getPublishedCollection('thoughts');

export function getAdjacentEntries<T extends { id: string; data: { title: string } }>(
  entries: T[],
  index: number
): { prev: AdjacentEntry | null; next: AdjacentEntry | null } {
  const nextItem = index > 0 ? entries[index - 1] : null;
  const prevItem = index < entries.length - 1 ? entries[index + 1] : null;

  return {
    prev: prevItem ? { id: prevItem.id, title: prevItem.data.title } : null,
    next: nextItem ? { id: nextItem.id, title: nextItem.data.title } : null,
  };
}
