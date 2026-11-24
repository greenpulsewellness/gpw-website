# Archived images

Photos and source files kept for later but not part of the live website. Nothing in this folder is
deployed or served (see `.vercelignore`).

- `public/GreenPulse/<product>/`: photo sets for products archived in the November 2026 catalogue
  refresh (the ids listed in `hiddenProductIds` in `data/home.ts`).
- `public/GPW Product mockup/`: mockups of those archived products.
- `public/Logo AW/`: logo master files (.ai, .pdf, .png, .jpg).

To bring a product back, move its folder back to the same path under `/public` and remove the
product from `hiddenProductIds`.
