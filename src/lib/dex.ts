// Client-safe types and helpers for Dex SEO blog posts.
export const SITE_URL = "https://www.sgdermatologia.com.br";
export const PER_PAGE = 12;

export type DexImage = { url: string; alt_text?: string | null; width?: number | null; height?: number | null };
export type DexCategory = { id: string; slug: string; name: string; count?: number };
export type DexPost = {
  id: string;
  slug: string;
  title: string;
  description?: string | null;
  excerpt?: string | null;
  url?: string | null;
  featured_image: DexImage | null;
  category: DexCategory | null;
  author: { name: string } | null;
  published_at: string;
  modified_at?: string | null;
  updated_at?: number | null;
  seo?: { title?: string | null; description?: string | null } | null;
  json_ld?: string | null;
  content?: { html: string; text?: string } | null;
};
export type DexPostList = { posts: DexPost[]; page: number; per_page: number; total: number; total_pages: number };

export const postUrl = (slug: string) => `${SITE_URL}/blog/${slug}`;

export function formatDate(iso: string) {
  try {
    return new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(iso));
  } catch {
    return iso;
  }
}
