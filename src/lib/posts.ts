import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

/** Published posts, newest first. Drafts never leave this function. */
export async function getPublishedPosts(): Promise<Post[]> {
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/** URL slug without slashes: "2026/02/17/eo-ml-series-overview" (the old Jekyll permalink). */
export function postSlug(entry: Post): string {
  const m = entry.id.match(/^(\d{4})-(\d{2})-(\d{2})-(.+)$/);
  if (!m) throw new Error(`Post id must start with YYYY-MM-DD-: ${entry.id}`);
  return `${m[1]}/${m[2]}/${m[3]}/${m[4]}`;
}

export const postPath = (entry: Post): string => `/blog/${postSlug(entry)}/`;
