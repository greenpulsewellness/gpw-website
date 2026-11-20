# Catalogue refresh plan: archive struck products, add new ones, cut combos to 9

**Status (2026-11-20): website build done (steps 1–5), except the Supabase product-copy refresh.** All decisions
below are agreed with the owner. The client's sheet is unchanged (step 6 is a message to the client).

## Source

- Client's sheet: **GreenPulse_Combo_Master.xlsx** on Google Drive (file id `1Wwgb8TM8MBjCVCrjakJXpoi-gcUov-Av`,
  owned by the client's greenpulsew account). It's an uploaded .xlsx, not a native Google Sheet.
- **Never edit the sheet.** Read it by downloading it through the Google Drive connector
  (`download_file_content`) and parsing it with openpyxl. Strikethrough is cell formatting, so read the file
  twice: once with formulas (for `font.strike`) and once with `data_only=True` (for values).
- Tabs used: `Product_Names` (products, rows 5–81), `Combos` (C01–C30), `Combo_Lines`, `Rental`.
- Struck-out row = archive. Rows with code `NEW` = new products.
- Prices: column **T "Final customer pricing (before GST), Mid Nov 2026 – Mid Feb 2027"** is the price to use.
  Column U ("First call") = T + 15%, not used. Column R = supplier cost in Rs (used for margins).
  Column J is the old list price, now out of date (the sheet's own Combos tab still uses J).

## Decisions

1. **Archive every struck product**, including all of mobility, Oxy 1/2 and the three Cryome units.
   Archive = add to `hiddenProductIds` in `data/home.ts`. Keep all their data in code so they can come back.
2. **Archived product URLs get permanent (301) redirects** to the nearest replacement (map below), set in
   `next.config.ts` `redirects()`.
3. **Bring back** Halo Hybrid 3 and PulseWave Pro 8 (remove from `hiddenProductIds`).
4. **New products go live now with the placeholder frame** (`MediaSlot` with no `src`). Arsheen will send
   photos later; adding one is a one-line `src` change per product.
5. **Combos: 30 → 9.** The other 21 are archived (kept in `data/combos.ts`, hidden from the site). Combos have
   no pages of their own, so no redirects are needed.
6. **No prices on the website**, products or combos. A separate e-commerce platform comes later and will carry
   prices only for products the client approves for e-com (see [Prices and e-com](#prices-and-e-com)).
7. New product names follow the existing series (Halo, Arctic, Serene, PulseWave, Thrum) and never reuse an
   archived name.

## Products to archive (32)

| Sheet name | Product id | Redirect to |
|---|---|---|
| Arctic Fold | `cold-plunge-foldable-aircore` | Arctic Oval (new) |
| Arctic Zero (Cryo Mini) | `cryo-mini-cryome` | Arctic Pod (new) |
| Arctic Chill | `cryo-chill-cryome-icechill` | Arctic Cube (new) |
| Arctic One | `cryo-one-cryome` | Arctic Cube (new) |
| Arctic Ultra | `cryo-ultra-cryome-pro` | Arctic Cube (new) |
| Luma Stand (M1) | `led-therapy-full-stand` | `led-therapy-full-stand-2` (Luma Stand Pro) |
| Luma Dome (M11) | `led-therapy-full-body-stand-chamber` | `led-therapy-full-body-clam-2-m6l` (Luma Cocoon Pro) |
| Oxy 1 | `oxy-1-hyperbaric-oxygen-chamber-single` | `hbot-single-cube-chamber` (Oxa Cube Solo) |
| Oxy 2 | `oxy-2-hyperbaric-oxygen-chamber-double` | `hbot-double-cube-chamber` (Oxa Cube Duo) |
| Oxa Mini (already hidden) | `hbot-single-mini-komjet` | `hbot-single-cube-chamber` |
| Serene Lounge | `lounge-sl-massage-chair` | Serene Lounge Lite (new) |
| Serene 360 | `lounge-360-massage-chair` | Serene 360 Swivel (new) |
| Serene Comfort | `comfort-sl-massage-chair` | Serene Classic (new) |
| PulseWave Pro 6 | `compression-system-konbest-9690k` | `pulsewave-pro-8-air-compression-recovery-system-8-chamber` |
| PulseWave Glow | `pulsewave-glow-wireless-compression-boots-with-infrared-light` | `compression-boots-dj-sets` (PulseWave Go) |
| PulseWave Ease | `pulsewave-ease-air-compression-leg-massager` | `compression-boots-dj-sets` |
| PulseWave Charge | `pulsewave-charge-rechargeable-air-compression-boots` | `compression-boots-dj-sets` |
| PulseWave Recover (DJ M2001) | `pulsewave-recover-air-compression-recovery-system` | PulseWave Restore (new) |
| PulseWave 4 Direct | `pulsewave-4-direct-air-compression-boots` | `pulsewave-4-air-compression-boots-wireless-app-control` |
| PulseWave 5 | `pulsewave-5-portable-air-compression-boots` | `pulsewave-4-plus-air-compression-boots` |
| Frostfire Joint Wrap | `frostfire-joint-wrap` | `cold-therapy-unit-806pro` (Frostfire Pad) |
| Luma Tower | `led-stand-gy-t320` | `luma-go-1500-portable-red-light-stand` |
| Luma Spot | `led-lamp-focus` | `luma-go-portable-red-light-stand` (Luma Go 500) |
| Luma Panel | `led-bracket-panel-mid` | `luma-go-1000-portable-red-light-stand` |
| Glide Flex | `glide-flex-foldable-electric-wheelchair` | `/solutions/agewell` |
| Glide Trek 1 | `glide-trek-1-electric-wheelchair` | `/solutions/agewell` |
| Glide Trek 2 | `glide-trek-2-electric-wheelchair` | `/solutions/agewell` |
| Glide Core | `glide-core-wheelchair` | `/solutions/agewell` |
| Glide Junior | `glide-junior-pediatric-electric-wheelchair` | `/solutions/agewell` |
| Rise 1 | `rise-1-standing-wheelchair` | `/solutions/agewell` |
| Rise 2 | `rise-2-standing-wheelchair` | `/solutions/agewell` |
| Rise 3 | `rise-3-standing-wheelchair` | `/solutions/agewell` |

**Bring back:** `infrared-sauna-group-combination-mstar` (Halo Hybrid 3),
`pulsewave-pro-8-air-compression-recovery-system-8-chamber` (PulseWave Pro 8).

**Knock-on clean-up from archiving:**
- Remove the "Wheelchairs" type from `data/product-types.ts` (it would list nothing).
- AgeWell solution in `data/solutions-data.ts`: rewrite the wheelchair copy ("From lightweight folding power
  wheelchairs…") and the wheelchair station (`hardwareIds`) around chairs, wraps, compression and Frostfire.
- Senior Living and Hospitals industry content: replace archived product lists.
- Remove archived ids from spotlight, home sections and `data/*-details.ts` related-product lists. The keys in
  `data/blog-posts/helpers.ts` stay (blog source code uses them); links to hidden products render as plain text
  and their equipment cards are dropped.
- Run `npm run build` and grep for every archived id to catch leftovers.

## New products (13)

| Code | Sheet row / description | Name | Product id | Final price (T) |
|---|---|---|---|---|
| HT-06 | r6 single full-spectrum sauna (YG/Eddie) | Halo 1A | `halo-1a-infrared-sauna-single-full-spectrum` | 1,34,211 |
| CD-08 | r12 cold plunge, oval | Arctic Oval | `arctic-oval-cold-plunge` | 36,456 * |
| CD-09 | r12 cold plunge, octagon | Arctic Octa | `arctic-octa-cold-plunge` | 56,595 * |
| CD-10 | r13 stainless steel oval tub | Arctic Steel | `arctic-steel-stainless-steel-cold-plunge-tub` | 1,77,870 |
| CD-11 | r16 cold plunge drum (steel/wood) | Arctic Barrel | `arctic-barrel-cold-plunge-drum` | 2,24,763 |
| CD-12 | r21 Cryo Cube (GUO) | Arctic Cube | `arctic-cube-cryotherapy-chamber` | 12,82,820 |
| CD-13 | r22 Cryo mini chamber (GUO) | Arctic Pod | `arctic-pod-mini-cryotherapy-chamber` | 11,31,900 |
| RX-06 | r33 massage chair (sheet wrongly reuses "Serene Mid") | Serene Classic | `serene-classic-massage-chair` | 56,595 |
| RX-07 | r35 Lounge SL chair, new | Serene Lounge Lite | `serene-lounge-lite-massage-chair` | 23,716 |
| RX-08 | r38 Lounge 360 with swivel | Serene 360 Swivel | `serene-360-swivel-massage-chair` | 66,028 |
| CP-13 | r47 HIGHTOP recovery system, removable lining (sheet wrongly reuses "PulseWave Recover") | PulseWave Restore | `pulsewave-restore-air-compression-recovery-system` | 17,194 |
| TH-04 | r56 mini handheld gun, 5 attachments | Thrum Mini | `thrum-mini-massage-gun` | 2,911 |
| TH-05 | r57 mini handheld gun, sonic head | Thrum Mini Sonic | `thrum-mini-sonic-massage-gun` | 5,821 |

\* Row 12 lists two prices (36,456 / 56,595) for "Oval/octagon", so it's split into two products. Confirm
which price is which shape.

Each needs: entry in `data/home.ts` `products` (name, category, modality, subCategory so the product-type
filters pick it up, description, specs, placeholder `image` MediaSlot), and detail content in the matching
`data/*-details.ts` file or via `synthesizeProductDetail`. Wellness language only, no medical claims.
Cryo (Arctic Cube/Pod) keeps the "trained operator, power and ventilation" site note.

## Combos: keep 9, archive 21

| Customer | Code | Combo id | Price (T, not shown) | Margin |
|---|---|---|---|---|
| Gyms | C02 | `revive-recovery-lab` | 9.26L † | 27% |
| Spas & hotels | C05 | `revive-spa-serenity-suite` | 6.84L | 28% |
| Longevity | C08 | `revive-longevity-core-protocol` | 32.67L | 23% |
| Homes | C10 | `revive-home-heat-chill` | 1.92L | 29% |
| Physio | C14 | `rebound-plus` | 1.58L | 24% |
| Aesthetics | C18 | `glow-bar-starter` | 59k | 23% |
| Senior living | C21 | `evergreen-care` | 1.76L | 29% |
| Corporate | C24 | `revive-executive-recharge-lounge` | 4.57L | 28% |
| Sports teams | C25 | `revive-academy-recovery-room` | 7.62L | 28% |

† C02 contains Serene Mid, whose new price is in doubt (see open questions). If it is wrong, swap Serene Mid →
Serene Classic in C02 (≈ 6.9L).

Prices = sum of T × qty, less tier discount (3 lines Essentials 5%, 4–5 Signature 8%, 6+ Elite 10%), rounded
to Rs 1,000. Margin uses column R as cost. These are for the sheet and sales quotes only.

**Archived (21):** C01, C03, C04, C06, C07, C09, C11, C12, C13, C15, C16, C17, C19, C20, C22, C23, C26,
C27, C28, C29, C30. Add an `archived?: boolean` flag (or an `archivedComboIds` set) in `data/combos.ts`; the
combos page, `combo-explorer`, home `suite-packages`, and the enquiry form's package list show only live
combos. An enquiry link with an archived package id falls back to a general combo enquiry.

**Home page:** `homeComboIds` currently points at C01–C03 (two now archived). Proposed: C02 (featured), C08, C14.

### Product swaps (apply to all 30, so archived combos stay valid if revived)

| Archived product | Replacement in combos |
|---|---|
| PulseWave Pro 6 | PulseWave Pro 8 |
| Luma Stand | Luma Stand Pro in C03, C07; Luma Go 1500 in C02, C12, C15 |
| Arctic Fold | Arctic Oval |
| Arctic Zero | Arctic Pod |
| Serene Lounge | Serene Lounge Lite |
| Serene 360 | Serene 360 Swivel |
| Serene Comfort | Serene Classic |
| Luma Tower | Luma Go 1500 |
| Luma Panel | Luma Go 1000 |
| Luma Spot | Luma Go 500 |
| Serene Mid in C20, C23 | Serene Classic (keeps them budget combos) |

Update the `P` name → id map at the top of `data/combos.ts` with the new short names. Re-check tiers after
swaps (C15 and C19 end up with two Luma Go stands each, which is fine).

## Prices and e-com

- The website stays enquiry-only. Don't add prices to `data/`, Supabase public tables or any page.
- The sheet is the single source of truth for prices (column T).
- Suggest the client adds two columns to `Product_Names`: **"E-com approved" (Y/N)** and **"E-com price"**
  (defaults to T). When the e-com platform is built, only approved products are loaded, with those prices.
  Product pages on this site can then show a "Buy online" link for just those products.
- Suggested e-com candidates (courier-shippable, no install, no regulatory check): Thrum guns and minis,
  PulseWave Go / 4 / 4 Plus / Restore, Luma Go stands, Luma masks, Ember and Aurora wraps, Frostfire Pad.
- Enquiry-only: saunas, plunges, cryo, hyperbaric, LED beds, massage chairs (freight), Luma Beam lasers
  (medical-device regulation).

## Photos

New products launch with the placeholder frame. Add a "Catalogue refresh: photos needed" section to
`MEDIA_NEEDED.md` listing the 13 new products plus the two masks the sheet flags for new images
(Luma Mask Duo, Luma Shell: "change image from SGCROW"), each with its slot id, file path and size, so Arsheen's
photos can be dropped in with a one-line `src` change each.

## Build steps

- [x] 1. Archive the 32 products, add the 32 redirects, bring back Halo Hybrid 3 and PulseWave Pro 8, and do
  the knock-on clean-up (Wheelchairs type, AgeWell, Senior Living, Hospitals, spotlight, details, blog helpers).
- [x] 2. Add the 13 new products (placeholder images, detail content).
- [x] 3. Combos: apply swaps to all 30, archive 21, update combos page, home section (`homeComboIds`,
  `featuredComboId`) and enquiry form.
- [x] 4. Photo checklist in `MEDIA_NEEDED.md`.
- [x] 5. `npm run build`, check redirects and the combos page in the browser, re-sync Supabase copy
  (`npm run seed:supabase -- --force`), changelog entries (Removed / Added / Updated, client-friendly wording),
  commit, push to both remotes (origin and gpw).
  **Supabase:** don't use plain `--force` (it would overwrite blog posts, which are now edited in Supabase). Run
  `npm run seed:supabase -- --force --products-only` instead. Not yet run.
- [ ] 6. Send the client a short list of sheet changes (we don't edit it): "Archived" status column instead of
  strikethrough for products and the 21 combos, new names and codes from the table above, point the Combos tab
  at column T, add the two e-com columns.

## Open questions (don't block the website build)

1. **Serene Mid (MS-607)**: new price 3,07,230 vs old 78,400, while the new row-33 chair is 56,595. Typo or
   swapped rows? Affects C02.
2. **Halo Hybrid 2**: priced the same as Halo 3 (1,85,955) and its verification column says "no".
3. **Luma Shell 2**: no new price in column T.
4. **PulseWave Pro 8**: confirm it's the 8-chamber model (sheet open item). It's now in many combos.
5. **Serene Lounge Lite at 23,716**: very cheap next to the old Lounge (98,800). Is it a full massage chair?
6. **Arctic Oval / Octa**: which of 36,456 / 56,595 is which shape.
