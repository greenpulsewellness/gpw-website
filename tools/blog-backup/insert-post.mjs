/**
 * Insert or update one blog post (JSON file) as a DRAFT in content.blog_posts.
 *   node --env-file=.env.local tools/blog-backup/insert-post.mjs <post.json> [--date YYYY-MM-DD] [--status draft|published]
 * Checks that every /blog/ and /products/ link and related id exists first. Creates the editorial author if missing.
 */
import { readFile } from "node:fs/promises";
const [file] = process.argv.slice(2);
const arg = (n, d) => { const i = process.argv.indexOf(n); return i > 0 ? process.argv[i + 1] : d; };
const url = process.env.NEXT_PUBLIC_SUPABASE_URL, key = process.env.SUPABASE_SERVICE_ROLE_KEY;
const H = (schema, extra = {}) => ({ apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json", "Accept-Profile": schema, "Content-Profile": schema, ...extra });
const get = async (t, q) => (await fetch(`${url}/rest/v1/${t}?${q}`, { headers: H("content") })).json();
const post = JSON.parse(await readFile(file, "utf8"));

const slugs = new Set((await get("blog_posts", "select=slug")).map((r) => r.slug));
const { products } = await import("../../data/home.ts").catch(() => ({ products: null }));
const text = JSON.stringify(post);
const bad = [];
for (const m of text.matchAll(/\]\(\/blog\/([a-z0-9-]+)\)/g)) if (!slugs.has(m[1])) bad.push(`/blog/${m[1]}`);
for (const s of post.related_slugs ?? []) if (!slugs.has(s)) bad.push(`related ${s}`);
if (products) {
  const ids = new Set(products.map((p) => p.id));
  for (const m of text.matchAll(/\]\(\/products\/([a-z0-9-]+)\)/g)) if (!ids.has(m[1])) bad.push(`/products/${m[1]}`);
  for (const s of post.related_product_ids ?? []) if (!ids.has(s)) bad.push(`product ${s}`);
}
if (bad.length) { console.error("Broken references:\n  " + bad.join("\n  ")); process.exit(1); }

const pillar = (await get("blog_pillars", `select=id&slug=eq.${post.cluster}`))[0]?.id;
if (!pillar) { console.error(`No pillar for cluster ${post.cluster}`); process.exit(1); }
await fetch(`${url}/rest/v1/authors?on_conflict=id`, { method: "POST", headers: H("content", { Prefer: "resolution=merge-duplicates,return=minimal" }),
  body: JSON.stringify([{ id: "greenpulse-editorial-team", name: "GreenPulse Editorial Team", role: "GreenPulse Wellness", avatar_url: "/og-logo.png", bio: "The GreenPulse Wellness editorial team writes practical, plain-English guides on recovery and wellness equipment." }]) });
const { cluster, ...rest } = post;
const row = { ...rest, pillar_id: pillar, author_id: "greenpulse-editorial-team", status: arg("--status", "draft"), published_at: arg("--date", post.published_at ?? "2026-12-07"), is_pillar: false, featured: false };
const res = await fetch(`${url}/rest/v1/blog_posts?on_conflict=slug`, { method: "POST", headers: H("content", { Prefer: "resolution=merge-duplicates,return=minimal" }), body: JSON.stringify([row]) });
console.log(res.ok ? `Saved ${post.slug} as ${row.status}, date ${row.published_at}` : `Failed: ${res.status} ${await res.text()}`);
