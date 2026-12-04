import { afterEach, describe, expect, it, vi } from "vitest";
import { clearDexCache, fetchPost, fetchPosts, sanitizeContent } from "../lib/dex.server";

const post = { id: "1", slug: "acne", title: "Acne", featured_image: null, category: null, author: null, published_at: "2026-10-14T12:00:00.000Z" };

afterEach(() => { vi.restoreAllMocks(); clearDexCache(); });
process.env["DEX_API_KEY"] = "test";

describe("Dex blog", () => {
  it("lists posts", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(new Response(JSON.stringify({ posts: [post], page: 1, per_page: 12, total: 1, total_pages: 1 })));
    const r = await fetchPosts(1);
    expect(r.posts[0]!.title).toBe("Acne");
  });
  it("returns a sanitized post", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(new Response(JSON.stringify({ post: { ...post, content: { html: "<h2>Oi</h2><script>x()</script>" } } })));
    const p = await fetchPost("acne");
    expect(p?.content?.html).toBe("<h2>Oi</h2>");
  });
  it("unknown slug is null (404)", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(new Response(JSON.stringify({ code: "not_found" }), { status: 404 }));
    expect(await fetchPost("nada")).toBeNull();
  });
  it("body images are lazy", () => {
    expect(sanitizeContent('<img src="a.jpg">')).toContain('loading="lazy"');
  });
});
