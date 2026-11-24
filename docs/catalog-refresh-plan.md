# Catalogue refresh plan: archive struck products, add new ones, cut combos to 9

**Status (2026-11-20): website build done (steps 1–5), including the Supabase product-copy refresh.** All decisions
below are agreed with the owner. The client's sheet is unchanged (step 6 is a message to the client).

## Source

> **Round 2 (2026-11-21):** the working sheet is now **GreenPulse_Combo_Master_Website Update.xlsx (working copy)**
> (file id `1eVRIRzpd9Cnm37PzsSzyTPTymTqTV7we`), tab **"CORRECTIONS ONLY - PRODUCT "** (trailing space in the
> tab name). See [Round 2](#round-2-corrections-sheet-2026-11-21) at the end. Same rules: never edit it, read it
> via the Drive connector + openpyxl. Its column letters differ from the old sheet: final price is now
> column **W**, notes are columns **J** ("NOTES 19/11/2026") and **K**, photo links are column **G**.

- Client's sheet (round 1): **GreenPulse_Combo_Master.xlsx** on Google Drive (file id `1Wwgb8TM8MBjCVCrjakJXpoi-gcUov-Av`,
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
  `npm run seed:supabase -- --force --products-only` instead. Run 2026-11-20: 79 products (47 published,
  32 draft), matching `data/`.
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

---

## Round 2: final corrections sheet (2026-11-21)

**Source:** tab "CORRECTIONS ONLY - PRODUCT " (rows 5–84) in GreenPulse_Combo_Master_Website Update.xlsx (working copy).
The owner confirmed this tab is the final list. Status: **plan agreed, nothing built yet.**

**Archive rule:** a product is archived if it is struck out in this tab *or* in `Product_Names`, or if its row
is no longer in this tab. Every other row must be live on the site. The "HOLD" / "REMOVE" marker in column R
(supplier cost) lines up with the struck rows, with three exceptions noted below.

### Final list in sheet order

| Row | Code | Product | Final status | Site now | Work |
|---|---|---|---|---|---|
| 5 | HT-01 | Halo 1 | Live | Live | None (keep original) |
| 6 | HT-06 | Halo 1A (YG) | Live | Live | Photos from the site visit; specs per FBG-1T11A catalogue image |
| 7–8 | HT-02 | Halo 2 (existing) | Live | Live | **None.** Owner (2026-11-21): leave old products as they are |
| 9 | HT-03 | Halo 3 | Live | Live | None |
| 10 | HT-04 | Halo Hybrid 2 | Live | Live | None |
| 11 | HT-05 | Halo Hybrid 3 | Live | Live | None |
| 12 | HT-07 | **Halo 2A** (YG FBG-281, 2-person cabin) | Live | **Missing** | **Add**. No price in sheet; specs from image |
| – | HT-08 | **Halo 2B** (MSTAR 2-seater) | Live | **Missing** | **Add** as a new product (not a change to Halo 2). Photo: MSTAR 2-seater actual photo; specs per price-sheet image (catalogue pg 5); price 1,69,785 |
| 13 | HT-09 | **Halo 4A** (MSTAR FRB-4T3, 4-person, black) | Live | **Missing** | **Add**. No price in sheet; specs from image |
| 14 | CD-01 | Arctic Ring | Live | Live | None |
| 15 | NEW | AIRCORE S, rectangle, single, foldable | Live | Live as "Arctic Oval (Single Person)" | **Rename** (new rectangle name; can't reuse "Arctic Fold"), say foldable, photos |
| 16 | NEW | AIRCORE D, octagon, group, foldable | Live | Live as "Arctic Octa (2 Person)" | Change "2 Person" to group, say foldable, photos |
| 17 | NEW | SS oval tub (ARMOS-O) | Live | Live as "Arctic Steel" | ARMOS-O photo only. Keep "Arctic Steel" (sheet's "Arctic Tub" name is taken) |
| 18 | CD-02 | Arctic Tub | Live | Live | None |
| 19 | CD-03 | Arctic Fold | Archived | Archived | None |
| 20–21 | NEW | Drum (steel) / Drum (wood) | Live | Live as one "Arctic Barrel (Steel or Wood)" | Photos for both finishes (keep one product unless the client wants two) |
| 22 | CD-04 | Arctic Zero | **Archived** (struck in Product_Names, HOLD) | Archived | None |
| 23–25 | CD-05–07 | Arctic Chill / One / Ultra | Archived | Archived | None |
| 26 | NEW | Arctic Cube (GUO, curved) | Live | Live | Photos (specs in folder) |
| – | – | Arctic Pod (GUO cryo mini) | **Archived** (row removed) | **Live** | **Archive**, 301 → Arctic Cube |
| 27 | LT-01 | Luma Stand | Archived | Archived | None |
| 28 | LT-02 | Luma Stand Pro | Live | Live | Images and specs from folder |
| 29–30 | LT-03–04 | Luma Cocoon / Cocoon Pro | Live | Live | None |
| 31 | LT-05 | Luma Dome | Archived | Archived | None |
| 32–33 | AR-01–02 | Oxa Cube Solo / Duo | Live | Live | Fix distorted images (our fix) |
| 34–35 | AR-04–05 | Oxy 1 / Oxy 2 | Archived | Archived | None |
| 36 | RX-01 | Serene Mid | Live | Live | None (₹3,07,230 still looks odd, not shown on site) |
| 37 | RX-02 | Serene Elite | Live | Live | Remove 2nd image; replace images from folder |
| – | – | Serene Classic (old row 33) | **Archived** (row removed) | **Live**, in live combos C05, C21 | **Archive**, 301 → Serene 360 Swivel; swap in combos |
| 38 | NEW | Serene Lounge Lite | Live | Live | Photo + spec sheet from folder |
| 39–40 | RX-03–04 | Serene Lounge / Serene 360 | Archived | Archived | None |
| 41 | NEW | Serene 360 Swivel | Live | Live | Photos |
| 42 | RX-05 | Serene Comfort | Archived | Archived | Redirect now points at Serene Classic: repoint → Serene Lounge Lite |
| 43 | CP-01 | PulseWave Go | Live | Live | None |
| 44 | CP-02 | PulseWave Pro 6 | Archived | Archived | None |
| 45 | CP-03 | PulseWave Pro 8 | Live | Live | None |
| 46–49 | CP-04–07 | PulseWave Glow / Ease / Charge / Recover | Archived | Archived | None |
| 50 | NEW | HIGHTOP recovery system | Live | Live as "PulseWave Restore" | Sheet calls it "PulseWave Recover": **ask** (Q2) |
| 51 | CP-08 | PulseWave Max | Live (not struck) | Live | Column R says HOLD and there's no price: **ask** (Q3) |
| 52–53 | CP-09–10 | PulseWave 4 / 4 Plus | Live | Live | None |
| 54–55 | CP-11–12 | PulseWave 4 Direct / 5 | Archived | Archived | None |
| 56–58 | TH-01–03 | Thrum Lite / Pro / Deep | Live | Live | None |
| 59–60 | NEW | Thrum Mini / Mini Sonic | Live | Live | Photos (folder link not given yet) |
| 61–62 | BL-01–02 | Ember Wrap / Aurora Wrap | Live | Live | None |
| 63 | TP-01 | Frostfire Pad | Live | Live | None |
| 64 | TP-02 | Frostfire Joint Wrap | Archived | Archived | None |
| 65–67 | LS-01–03 | Luma Go 500 / 1000 / 1500 | Live | Live | None |
| 68–70 | LS-04–06 | Luma Tower / Spot / Panel | Archived | Archived | None |
| 71–72 | LS-07–08 | Luma Beam Quad / Wand | Live | Live | None |
| 73 | LS-09 | Luma Beam Crown | Live | Live | New images (no link yet) |
| 74 | LS-10 | Luma Mask Duo | Live | Live | Images from folder (specs already match: 105 + 114 LEDs) |
| 75 | LS-11 | Luma Shell | **Archived** (struck; still has a price) | **Live**, in live combo C18 | **Archive**, 301 → Luma Mask Duo; swap in C18 |
| 76 | LS-12 | Luma Shell 2 | **Archived** (struck, HOLD) | **Live** | **Archive**, 301 → Luma Mask Duo |
| 77–84 | MB-01–08 | Glide and Rise wheelchairs | Archived | Archived | None |

Oxa Mini isn't in the sheet and stays archived.

### Combo knock-on

| Live combo | Has | Proposed swap |
|---|---|---|
| C05 Spa Serenity Suite | Serene Classic | Serene 360 Swivel (closest price, 66k vs 57k) |
| C21 Evergreen Care | Serene Classic | Serene 360 Swivel (swivel suits senior living) |
| C18 Glow Bar Starter | Luma Shell | 2× Luma Mask Duo (no new device type; Luma Beam Crown is the alternative but is a laser device) |

Archived combos using archived products (C09, C26 Arctic Pod; C19 Luma Shell 2; C20, C23 Serene Classic): swap
too, so they stay valid if revived. Update the `P` map in `data/combos.ts`.

### Scope agreed with the owner (2026-11-21)

**This round is the new products only. Old products stay as they are** (no photo or spec changes to Halo 2,
Luma Stand Pro, Serene Elite, Oxa Cube, Luma Beam Crown; those notes are parked for a later round). The only
change to old products is archiving the struck ones (Luma Shell, Luma Shell 2).

**New-product list (final):**

| Code | Sheet row | Site product | Action |
|---|---|---|---|
| HT-06 | HALO 1.A, YG FBG-1T11A | Halo 1A (live) | Photos (Drive link; visit photos later), specs per catalogue image |
| HT-07 | HALO 2.A, YG FBG-281 2-person cabin | **Halo 2A** (new) | Add: name, copy, specs from image, photo |
| HT-08 | HALO 2.B, MSTAR 2-seater | **Halo 2B** (new) | Add: MSTAR actual photo, specs per price-sheet image (catalogue pg 5) |
| HT-09 | HALO 4.A, MSTAR FRB-4T3 black, 4-person | **Halo 4A** (new) | Add: specs from image, photo |
| NEW | AIRCORE S, rectangle, single, foldable | Arctic Oval (live) | Rename to a rectangle name, foldable, photo |
| NEW | AIRCORE D, octagon, group, foldable | Arctic Octa (live) | "2 Person" → group, foldable, photo |
| NEW | SS oval tub, ARMOS-O | Arctic Steel (live) | ARMOS-O photo; keep name (sheet's "Arctic Tub" is taken) |
| NEW | Drum (steel) + Drum (wood) | Arctic Barrel (live) | Photos for both finishes (assumed: the two "NEW" lines the owner listed above Cryo Cube) |
| CD-04 NEW | Cryo Cube, GUO, curved | Arctic Cube (live) | Photos, specs from folder. Sheet gives it code CD-04 (Arctic Zero's old code); codes aren't shown on the site |
| NEW | Lounge SL, Hightop "cute" chair | Serene Lounge Lite (live) | Photo + spec sheet |
| NEW | Lounge 360, Medior | Serene 360 Swivel (live) | Photos |
| NEW | HIGHTOP compression, removable lining | PulseWave Restore (live) | Name question (Q1); mention removable lining |
| NEW | Thrum mini, 5 attachments (Healthpal) | Thrum Mini (live) | Photos when folder arrives |
| NEW | Thrum mini sonic (MSTAR) | Thrum Mini Sonic (live) | Photos when folder arrives |
| LS-10-NEW | Luma Mask Duo | Luma Mask Duo (live) | New images and specs from folder |

New products from round 1 that are **not** in this list, so they get archived: Arctic Pod, Serene Classic.

**Owner answers (2026-11-21):** HIGHTOP unit is named **PulseWave Recover**; PulseWave Max stays live; AIRCORE D
(octagon) = 56,595, so AIRCORE S (rectangle) = 36,456; no prices for Halo 2A/2B/4A; Halo specs come from the
downloaded catalogue images (`~/Downloads/PRODUCT IMAGES/SAUNA`); cold plunge specs later.

### Open questions for the client (answered above, kept for reference)

1. **HIGHTOP recovery system:** keep our name "PulseWave Restore", or use "PulseWave Recover"?
2. **PulseWave Max:** column R says HOLD and there's no price, but the row isn't struck. Keep live? (Kept for now.)
3. **AIRCORE:** both notes say "white oval tub in folder", and both rows list 36,456 / 56,595. Which photos and
   which price go with the rectangle and the octagon?
4. **Halo 2A / 2B / 4A:** spec sheets instead of reading specs off images? Prices for 2A and 4A?
5. Combo swaps above OK?

### Build steps (round 2)

- [x] 1. Status: archive Arctic Pod, Serene Classic, Luma Shell, Luma Shell 2 (`hiddenProductIds`); redirects
  in `next.config.ts` (new four, plus repoint `cryo-mini-cryome` → Arctic Cube and `comfort-sl-massage-chair`
  → Serene Lounge Lite so no redirect points at an archived page); combo swaps and `P` map; knock-on clean-up
  (spotlight, details related-lists, solutions/industries, MEDIA_NEEDED); grep for the four ids.
- [x] 2. Copy: Arctic Oval renamed **Arctic Flex** (`arctic-flex-foldable-cold-plunge`, rectangle, foldable), Octa
  is group + foldable, Barrel copy already covered both finishes. HIGHTOP unit renamed **PulseWave Recover** and moved
  to `/products/pulsewave-recover-air-compression-recovery-system`; the archived DJ M2001 model's id became
  `pulsewave-recover-dj-m2001-air-compression-recovery-system`. Old addresses 301 to the new ones.
- [x] 3. Added Halo 2A (FBG-281), Halo 2B (MSTAR 2-seater, real photos) and Halo 4A (FRB-4T3); 2A and 4A on the
  placeholder frame. Specs from the catalogue pages and price sheet.
- [ ] 4. Photos for the new-product list: download Drive links into an untrusted-files folder, check for other
  brands' logos, 4:3 WebP, wire in.
- [x] 5. Specs from folders/images: Halo 2A/2B/4A added; Halo 1A, Arctic Cube and Serene Lounge Lite already match
  their folders; Luma Mask Duo rewritten to the new 3D copper mask set (540 LEDs, 4 wavelengths, rechargeable), same
  web address. Cold plunge specs: later, per the owner. Its photos still show the old model, so they wait for step 4.
- [ ] 6. Build passes; Supabase re-seeded (`--force --products-only`, 82 rows) and the orphan rows
  `arctic-oval-cold-plunge` and `pulsewave-restore-…` set to draft (2026-11-21); changelog entries written.
  **Commit and push wait for the photos (owner, 2026-11-21).** Re-seed again after the photos go in.
- [x] 7. Blog (2026-11-21): four light posts rewritten in Supabase and in `data/blog-posts` (Mask Duo specs, archived
  Luma Stand/Tower/Spot/Panel/Dome/Shell/Shell 2 swapped for live products). Pre-edit copies in the session scratchpad.
  Live pages hadn't refreshed: the local `REVALIDATE_SECRET` doesn't match production, and the webhook may not be set up.
- [ ] 8. Thirteen other posts still mention products archived in round 1 (wheelchairs, Oxy 1/2, Oxa Mini, PulseWave
  Pro 6/Glow/Ease/5/4 Direct, Serene Lounge/360/Comfort, Arctic Zero, Arctic Fold, Luma Tower/Panel/Spot/Stand).

Steps 1–3 can go now; 4–5 need the Drive files (I can download them through the Drive connector).
