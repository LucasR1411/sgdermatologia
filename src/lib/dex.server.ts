import sanitizeHtml from "sanitize-html";

import type { DexCategory, DexPost, DexPostList } from "./dex";

const BASE = "https://app.getdexseo.com/api/v1";
const TTL_MS = 5 * 60 * 1000;

export class DexNotFound extends Error {}

type Entry = { at: number; value: unknown };
const cache = new Map<string, Entry>();

export function clearDexCache() {
  cache.clear();
}

/** GET from Dex with a 5-minute cache; on failure, serve the last good copy. */
export async function dexGet<T>(path: string): Promise<T> {
  const hit = cache.get(path);
  if (hit && Date.now() - hit.at < TTL_MS) return hit.value as T;
  const key = process.env["DEX_API_KEY"];
  try {
    if (!key) throw new Error("DEX_API_KEY is not set");
    const res = await fetch(`${BASE}${path}`, { headers: { authorization: `Bearer ${key}` } });
    if (res.status === 404) throw new DexNotFound(path);
    if (!res.ok) throw new Error(`Dex ${res.status} for ${path}`);
    const value = (await res.json()) as T;
    cache.set(path, { at: Date.now(), value });
    return value;
  } catch (err) {
    if (err instanceof DexNotFound) throw err;
    console.error(err);
    if (hit) return hit.value as T;
    throw err;
  }
}

const ALLOWED = ["h2", "h3", "p", "ul", "ol", "li", "a", "strong", "em", "blockquote", "table", "thead", "tbody", "tr", "th", "td", "figure", "img", "figcaption", "br"];

export function sanitizeContent(html: string) {
  return sanitizeHtml(html, {
    allowedTags: ALLOWED,
    allowedAttributes: { "*": ["class"], a: ["href"], img: ["src", "alt", "width", "height", "loading"] },
    transformTags: { img: (tagName, attribs) => ({ tagName, attribs: { ...attribs, loading: "lazy" } }) },
  });
}

export async function fetchPosts(page: number, category?: string): Promise<DexPostList> {
  const q = new URLSearchParams({ page: String(page), per_page: "12" });
  if (category) q.set("category", category);
  return dexGet<DexPostList>(`/posts?${q}`);
}

export async function fetchPost(slug: string): Promise<DexPost | null> {
  try {
    const { post } = await dexGet<{ post: DexPost }>(`/posts/${encodeURIComponent(slug)}`);
    return { ...post, content: post.content ? { html: sanitizeContent(post.content.html) } : null };
  } catch (err) {
    if (err instanceof DexNotFound) return null;
    throw err;
  }
}

export async function fetchCategories(): Promise<DexCategory[]> {
  return (await dexGet<{ categories: DexCategory[] }>("/categories")).categories;
}

export async function fetchAllPosts(): Promise<DexPost[]> {
  const all: DexPost[] = [];
  for (let page = 1; ; page++) {
    const r = await dexGet<DexPostList>(`/posts?page=${page}&per_page=100`);
    all.push(...r.posts);
    if (page >= r.total_pages) break;
  }
  return all;
}
