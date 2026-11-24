# Media needed — Home page

Every slot below currently renders a labelled oat/wood placeholder frame.
To go live: drop the file into `/public/media/...` (suggested paths below), then set
`src` (and `poster` for videos) on the matching slot in `data/home.ts`. Slot ids match
the `id` field in that file.

**Art direction:** photograph equipment like premium hardware — clean, warm, calm
light; neutral oat/warm-white/timber backdrops; real spaces over lifestyle posing.
No stock yoga, no gradients or glows added in post, no medical/clinical staging.

**Video specs (all loops):** H.264 MP4 (optionally also WebM), muted (no audio track),
seamless loop, 24–30 fps, keep under ~4 MB for hover loops and ~8 MB for full-bleed.
Every video needs a **poster JPG** = its first frame, same aspect ratio.
Keep the subject centred — full-bleed videos crop to portrait on mobile (375px).

**Images:** JPG/WebP, long edge ≥ 2400px for full-width slots, ≥ 1600px otherwise.
`next/image` generates the responsive sizes.

---

## 0. Brand

| Slot | File | Notes |
|---|---|---|
| Logo | `/public/logo.svg` | **Current file is a placeholder.** Replace with final artwork, same filename. Single-colour deep green (#16392E) — it is auto-inverted to white over the hero/video sections. ~6:1 horizontal lockup. |

## 2. Hero

| Slot id | Type | Aspect | Duration | Suggested path | Brief |
|---|---|---|---|---|---|
| `hero-loop` | Video + poster | 16:9 (safe centre crop to 9:16) | 12–20s seamless loop | `/media/hero/hero-loop.mp4`, `hero-poster.jpg` | Slow dolly / light moving across hero equipment (HBOT, sauna, red-light) in a warm-lit suite. Dark overlay is applied on top — avoid busy detail behind the headline (lower-left). Loads eagerly: keep ≤ 8 MB. |

## 3. Solutions bento (image + hover loop per tile)

Tiles change shape by breakpoint — keep subjects centred.

| Slot id | Type | Aspect | Duration | Suggested path | Brief |
|---|---|---|---|---|---|
| `solution-recover` | Image | 4:3 | — | `/media/solutions/recover.jpg` | Recovery suite: sauna + compression + seating. Largest tile. |
| `solution-recover-hover` | Video + poster | 4:3 | 4–6s loop | `/media/solutions/recover-hover.mp4` | Subtle motion: sauna door opening, steam, light shift. |
| `solution-agewell` | Image | 16:10 | — | `/media/solutions/agewell.jpg` | Senior living residence, mobility equipment / massage chair. |
| `solution-agewell-hover` | Video + poster | 16:10 | 4–6s loop | `/media/solutions/agewell-hover.mp4` | Chair reclining, wheelchair folding. |
| `solution-livewell` | Image | 4:3 | — | `/media/solutions/livewell.jpg` | Clinic / homecare room with equipment. |
| `solution-livewell-hover` | Video + poster | 4:3 | 4–6s loop | `/media/solutions/livewell-hover.mp4` | Equipment being set up at home (rental). |
| `solution-rehabilitate` | Image | 1:1 | — | `/media/solutions/rehabilitate.jpg` | Physio studio with compression boots / analyzer. Smallest tile. |
| `solution-rehabilitate-hover` | Video + poster | 1:1 | 4–6s loop | `/media/solutions/rehabilitate-hover.mp4` | Compression boots inflating. |

The four solution stills are also reused as thumbnails in the mobile menu.

## 4. Equipment rail — product shots

All: **4:5 image**, product on a seamless neutral (warm white / oat) backdrop,
consistent camera height, lighting and shadow across the set so the rail reads as one family.

| Slot id | Suggested path | Product |
|---|---|---|
| `product-infrared-sauna` | `/media/products/infrared-sauna.jpg` | Infrared Sauna Chamber |
| `product-hbot` | `/media/products/hbot.jpg` | HBOT Chamber (Hardshell) |
| `product-cryo` | `/media/products/cryo.jpg` | Cryo Chamber |
| `product-red-light-bed` | `/media/products/red-light-bed.jpg` | Red Light Therapy Bed |
| `product-compression-boots` | `/media/products/compression-boots.jpg` | Compression Boots |
| `product-body-composition` | `/media/products/body-composition.jpg` | Body Composition Analyzer |
| `product-massage-chairs` | `/media/products/massage-chair.jpg` | Massage Chairs |
| `product-wheelchairs` | `/media/products/wheelchair.jpg` | Electric & Foldable Wheelchairs |

## 5. Spotlight (pinned media)

Shown 4:5 on mobile, ~16:11 on tablet, and as a tall pinned panel (~7/12 width,
full viewport height) on desktop — compose for a centred subject with generous margins.

| Slot id | Type | Aspect | Duration | Suggested path | Brief |
|---|---|---|---|---|---|
| `spotlight-hbot` | Video + poster | 4:5 | 8–12s loop | `/media/spotlight/hbot.mp4` | Hero render/footage of the hardshell chamber: slow orbit, door detail. |
| `spotlight-infrared-sauna` | Video + poster | 4:5 | 8–12s loop | `/media/spotlight/infrared-sauna.mp4` | Timber interior, emitters warming up. |
| `spotlight-red-light-bed` | Video + poster | 4:5 | 8–12s loop | `/media/spotlight/red-light-bed.mp4` | Lid closing, red panels glowing in a dim room. |

## 6. Who we equip

All: **4:5 image**, real interiors fitted with equipment (no people required).

| Slot id | Configured path | Status | Setting |
|---|---|---|---|
| `audience-longevity` | `/Target client/audience-longevity.png` | Active | Wellness & longevity centre |
| `audience-hotel-spa` | `/Target client/audience-hotel.jpg` | Active | Hotel spa / residential wellness |
| `audience-gyms` | `/Target client/audience-gyms.jpg` | Active | Premium gym / sports centre recovery zone |
| `audience-physio` | `/Target client/audience-physio.jpg` | Active | Physio / chiropractic clinic |
| `audience-senior-living` | `/Target client/audience-seniorliving.jpg` | Active | Senior living residence |
| `audience-hospitals` | `/Target client/audience-hospital.jpg` | Active | Hospital room / homecare setting |

## 9. Experience it

| Slot id | Type | Aspect | Duration | Suggested path | Brief |
|---|---|---|---|---|---|
| `experience-loop` | Video + poster | 21:9 (safe centre crop to 4:5) | 15–25s loop | `/media/experience/experience-loop.mp4` | Showroom or expo walk-through: visitors trying equipment. Dark overlay applied — keep lower-left calm for the headline. |

## 10. Catalogue refresh (Nov 2026): product photos needed

These products are live on the site. Nine still show the placeholder frame; five use interim supplier photos (marked below). Photos come from Arsheen. Supplier photos showing other brands' logos (ICEWOLF, V7-Asia-Pacific, Medior posters, Sawaking towel) must not be used.

**Format:** WebP, **4:3**, long edge 2048px, product on a neutral backdrop. For each product, save three
shots in `/public/GreenPulse/<folder>/` named `<folder>-1-front.webp`, `<folder>-2-side.webp` and
`<folder>-3-real-use.webp`, then in `data/home.ts` replace that product's
`image: productImage("<id>", "<name>")` line with `...productShots("<id>", "<name>", "<folder>")`
(a one-line change). With only one photo, pass it as the third argument of `productImage` instead.
Run `npm run optimize:images` before committing.

| Slot id | Folder | Product |
|---|---|---|
| `product-halo-1a-infrared-sauna-single-full-spectrum` | `/public/GreenPulse/halo-1a/` | Halo 1A Infrared Sauna (Single Person) — **room photo from client + supplier interior live (Nov 2026); studio shots still wanted** |
| `product-halo-2a-infrared-sauna-2-person-full-spectrum` | `/public/GreenPulse/halo-2a/` | Halo 2A Infrared Sauna (2 Person, FBG-281) — **room photo from client live (Nov 2026); studio shots still wanted** |
| `product-halo-2b-infrared-sauna-2-person-black` | `/public/GreenPulse/halo-2b/` | Halo 2B Infrared Sauna (2 Person, black) — **interim supplier photos live (Nov 2026, front/side/interior); studio shots still wanted** |
| `product-halo-4a-infrared-sauna-4-person-black` | `/public/GreenPulse/halo-4a/` | Halo 4A Infrared Sauna (4 Person, FRB-4T3, black) — **room photo from client live (Nov 2026); studio shots still wanted** |
| `product-arctic-flex-foldable-cold-plunge` | `/public/GreenPulse/arctic-flex/` | Arctic Flex Foldable Cold Plunge (rectangular, single) — **photo from client live (Nov 2026); studio shots still wanted** |
| `product-arctic-octa-cold-plunge` | `/public/GreenPulse/arctic-octa/` | Arctic Octa Foldable Cold Plunge (octagonal, group) — **photo from client live (Nov 2026); studio shots still wanted** |
| `product-arctic-steel-stainless-steel-cold-plunge-tub` | `/public/GreenPulse/arctic-steel/` | Arctic Steel Stainless Steel Cold Plunge Tub (Oval) — **photo from client live (Nov 2026); studio shots still wanted** |
| `product-arctic-barrel-cold-plunge-drum` | `/public/GreenPulse/arctic-barrel/` | Arctic Barrel Wooden Cold Plunge Drum — **four supplier renders live (Nov 2026: front, side, top-angle, overhead; room photo removed at client request); real-use photo still wanted** |
| `product-arctic-barrel-steel-cold-plunge-drum` | `/public/GreenPulse/arctic-barrel-steel/` | Arctic Barrel Steel Stainless Steel Cold Plunge Drum — **photo collage live (Nov 2026); studio shots still wanted** |
| `product-arctic-cube-cryotherapy-chamber` | `/public/GreenPulse/arctic-cube/` | Arctic Cube Cryotherapy Chamber — **interim supplier photo live (Nov 2026); studio shots still wanted** |
| `product-serene-lounge-lite-massage-chair` | `/public/GreenPulse/serene-lounge-lite/` | Serene Lounge Lite Massage Chair — **interim supplier photo live (Nov 2026); studio shots still wanted** |
| `product-serene-360-swivel-massage-chair` | `/public/GreenPulse/serene-360-swivel/` | Serene 360 Swivel Massage Chair — **interim supplier photo live (Nov 2026); studio shots still wanted** |
| `product-pulsewave-recover-air-compression-recovery-system` | `/public/GreenPulse/pulsewave-recover-hightop/` | PulseWave Recover Compression System (HIGHTOP, removable lining) — **photo from client live (Nov 2026); studio shots still wanted** |
| `product-thrum-mini-massage-gun` | `/public/GreenPulse/thrum-mini/` | Thrum Mini Massage Gun — **styled photo from client live (Nov 2026); studio shots still wanted** |
| `product-thrum-mini-sonic-massage-gun` | `/public/GreenPulse/thrum-mini-sonic/` | Thrum Mini Sonic Facial Massager — **four supplier photos live (Nov 2026; supplier's logo removed); studio shots still wanted** |

Archived in round 2 (21 Nov 2026), no photos needed: Arctic Pod, Serene Classic, Luma Shell, Luma Shell 2.

**Replacement images** (the client's sheet says "change image from SGCROW"). Give the new files new names
(e.g. `-v2`) so the old cached copies aren't served, then update the folder/slug in `data/home.ts`:

| Slot id | Current folder | Product |
|---|---|---|
| `product-luma-mask-duo-led-face-neck-mask` | `/public/GreenPulse/luma-mask-duo/` | Luma Mask Duo 3D LED Face & Neck Mask Set — **interim supplier photos of the copper 3D set live (Nov 2026); studio shots and new banners (0, 4, 5 still show the old silicone model) wanted** |

---

**Total:** 1 logo · 1 hero video · 4 solution stills + 4 hover loops · 8 product shots ·
3 spotlight videos · 6 audience images · 1 experience video = **27 assets**
(+ 9 video posters), plus the catalogue-refresh product photos in section 10.

---

# Media needed — About page

| Slot | File | Notes |
|---|---|---|
| Founder portrait | `/public/media/about/arsheen-bukhari-portrait.jpg` | ✅ Supplied 2026-11-24 and live (1017×1280 black-and-white headshot). A higher-resolution copy (≥ 1600px long edge) would look sharper on large screens. |
