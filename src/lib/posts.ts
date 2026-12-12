import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'>;

const pad = (n: number) => String(n).padStart(2, '0');

/**
 * Dates in front matter are written without a time zone (Hexo style) and are
 * parsed as UTC, so read them back in UTC to get exactly what was written.
 */
export function dateParts(d: Date) {
  return {
    year: String(d.getUTCFullYear()),
    month: pad(d.getUTCMonth() + 1),
    day: pad(d.getUTCDate()),
  };
}

export const formatDate = (d: Date) => {
  const { year, month, day } = dateParts(d);
  return `${year}-${month}-${day}`;
};

export function postUrl(post: Post) {
  const { year, month, day } = dateParts(post.data.date);
  return `/${year}/${month}/${day}/${post.id}/`;
}

export async function getPosts() {
  const posts = await getCollection('posts', ({ data }) => import.meta.env.DEV || !data.draft);
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/** URL-safe slug for a tag/category, matching the old Hexo URLs where possible. */
export const termSlug = (term: string) =>
  term === 'C++' ? 'cpp' : term.trim().replace(/[\s/]+/g, '-');

export function groupBy(posts: Post[], key: 'tags' | 'categories') {
  const map = new Map<string, Post[]>();
  for (const p of posts) for (const t of p.data[key]) map.set(t, [...(map.get(t) ?? []), p]);
  return [...map.entries()].sort((a, b) => b[1].length - a[1].length || a[0].localeCompare(b[0]));
}

function plainText(md: string) {
  return md
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/\$\$[\s\S]*?\$\$/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/^#+\s*/gm, '')
    .replace(/[`*_>|~-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Summary for listings: the description, the part before <!--more-->, or the first ~140 chars. */
export function excerpt(post: Post, max = 140) {
  if (post.data.description) return post.data.description;
  const body = post.body ?? '';
  const more = body.search(/<!--\s*more\s*-->/);
  const text = plainText(more >= 0 ? body.slice(0, more) : body);
  return text.length > max ? text.slice(0, max).trimEnd() + '…' : text;
}

/** Rough reading time: ~400 CJK chars or ~200 English words per minute. */
export function readingMinutes(post: Post) {
  const text = plainText(post.body ?? '');
  const cjk = (text.match(/[一-鿿]/g) ?? []).length;
  const words = text.replace(/[一-鿿]/g, ' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(cjk / 400 + words / 200));
}
