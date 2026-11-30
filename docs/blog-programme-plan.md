# GreenPulse Blog Programme: plan

Status (2026-12-01): batch 1 written, covered and scheduled: 15 posts, one live per day at 05:35 IST from 1 to 15 Dec. All 30 older covers refreshed. Next: report 2 around 5 Jan 2027, then batch 2.

## Principles
- **Every post lives in the database** (`content.blog_posts`), written as a draft with a future `published_at`, one per day.
  `data/blog-posts` holds only the original 30 (fallback and seed).
- **Backed up nightly** to a private repo (see Backup). Posts are never database-only.
- Byline: GreenPulse Editorial Team. No prices. GPW product codes only, no supplier model numbers. Oxygen/medical
  wording stays careful (no treatment claims); named expert review is the optional paid add-on.
- Written like an editor, then passed through `unslop-text`, then `seo-content` (E-E-A-T, answer-engine readiness).

## Evidence (report, 1-8 Nov 2026)
21 visitors, 1,471 impressions, 10 clicks. Judge posts on impressions, position and indexing, not clicks.
Existing pages shown but not clicked: red-vs-near-infrared-light-wavelengths (364 imp, 0 clicks),
hyperbaric-chamber-single-vs-double-vs-portable (146, 0), recovery-suites-for-hotels-and-resorts (64, 1).
New posts must not duplicate these: each takes a distinct angle and links to the existing page.

## Batch 1: 15 new posts
| # | Cluster | Post | Target query / reason |
|---|---|---|---|
| 1 | Oxygen | High-pressure oxygen chambers for wellness centres | quick win, position 6.5 |
| 2 | Oxygen | Portable hyperbaric chambers: what they do and don't do | 40 imp, position 45 |
| 3 | Oxygen | 1.3 ATA vs 2 ATA: soft shell vs hard shell | 2 ATA queries |
| 4 | Oxygen | Two-person hyperbaric chamber for clinics and families | 13 imp, position 67 |
| 5 | Heat | Infrared sauna vs traditional sauna | comparison intent |
| 6 | Heat | What happens in an infrared sauna session, minute by minute | "infrared sauna session", 18 imp |
| 7 | Light | What is the wavelength of red light? Red and near-infrared in plain terms | 3 wavelength queries, positions 11-24 |
| 8 | Recovery | Choosing a massage chair for a small apartment | "serene massage chair", position 7.7 |
| 9 | Cold | Cold plunge at home in a hot Indian summer | chiller, temperature |
| 10 | Light | Red light therapy for skin: what the evidence supports | skin |
| 11 | Light | Red light for muscle recovery after training | recovery |
| 12 | Recovery | Compression boots for runners, flights and desk jobs | use cases |
| 13 | Business | Setting up a recovery studio: space, staff, insurance | business cluster |
| 14 | Heat | How much space and power does an infrared sauna need at home? | "infrared sauna sizes", 13 imp |
| 15 | Ageing | First wellness equipment for senior living | ageing cluster |
Posts 6, 7 and 14 sit close to existing posts; each takes a narrower angle and links to the pillar.

## Per-post workflow
1. Brief (`seo-content-brief`): query, intent, outline, internal links (pillar, 3+ siblings, relevant products), FAQ.
2. Draft (editor voice, specifics, honest limits).
3. `unslop-text` lint and check, then `seo-content` review.
4. Cover image (see Images).
5. Insert as draft in `content.blog_posts` with future `published_at` (one per day); related slugs and product ids set.
6. Weekly skim by the owner before the posts go live.
7. After insert, run the backup so the repo copy is current.

## Images
Covers are finished images made by ChatGPT (owner's Go plan, driven through Chrome, no API cost), 3:2, cropped to 1600x900.
- **Text covers (about a third of posts):** ChatGPT renders the headline in the image: bold condensed all-caps sans
  (Anton or Bebas style), white, left-aligned, 2 stacked lines, 2-4 word hook, small spaced kicker "GREENPULSE / TOPIC",
  no colour box, placed in a clear area away from faces. Exported and used as is. Spelling is checked on every one.
- **Photo covers (the rest):** realistic candid scenes of the post's subject, not the product in an empty room.
- **People:** faces allowed (fictional, Indian context, modest clothing, no swimwear). Medical and results posts use hands
  or from behind only. No logos or brand marks anywhere.
- **Products:** real product photo attached flat on white as reference; hero products are checked against the real photo;
  background products are shown generic.
- **Process:** generate, inspect (logos, hands, text spelling, product fidelity), contact sheet for the owner, then save
  to `public/blog/<slug>.jpg`, deploy the batch before its posts go live.
- `tools/blog-covers/` (Anton font, OFL) holds a code-based text overlay kept only as a fallback.

## Backup
Vercel and git hold the code, not database rows, so database-only posts need their own copy.
- `npm run backup:blog` writes content.authors, blog_pillars and blog_posts to `backups/blog/` (JSON, deterministic,
  skips if nothing changed). Run after every batch of inserts or edits and The folder is git-ignored because the client remote (gpw) is a PUBLIC repo and the backup holds unpublished drafts. Keep a dated copy (for example in iCloud or Drive) after each batch.
- `npm run restore:blog` previews; add `-- --apply` to upsert, `-- --only content.blog_posts` for one table.
- Tools: `tools/blog-backup/`. CRM enquiries are deliberately not backed up (personal data).
- To keep history in git, push the folder to the private `origin` only, never to `gpw`.

## Report 2 (about 5 Jan 2027, after batch 1 has been live 2-3 weeks)
Fresh Search Console and GA4 data (`seo-google`, `growth-review`): per post and per cluster impressions, position,
indexing, plus the three underperforming existing pages. Decide: double down, retitle, merge or drop. Write batch 2
(15 posts) from that. Include a fix for any post that is indexed but stuck below position 20.

## Timeline
- 30 Nov-6 Dec: briefs, drafts, images for all 15.
- 7-21 Dec: one post live per day.
- About 5 Jan: report 2, then batch 2.
