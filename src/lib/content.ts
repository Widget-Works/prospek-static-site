import { getCollection, type CollectionEntry } from 'astro:content';

type Kind = 'blog' | 'use-cases';

// The one place that decides what is public: drafts never reach dist/.
export async function published<K extends Kind>(kind: K): Promise<CollectionEntry<K>[]> {
  const all = await getCollection(kind, ({ data }) => data.draft !== true);
  return all.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

const fmt = new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Jakarta' });
export const formatDate = (d: Date) => fmt.format(d);
