# Campaign production-art inventory

**Source audited:** `main` at `9825127bf661dcebe83133fbb159b6b9122ef4e1` (2026-12-29).  
**Owner:** Easel / ChatGPT. Runtime confirmation and any asset-loader changes belong to Ship Claude.

## What the current runtime supports

- The loaded campaign data contains the four Classic missions only: chapters 1–2 in `docs/game/camp-a.js`, chapters 3–4 appended by `docs/game/camp-b.js`.
- `docs/game/camp-menu.js` and `camp-play.js` iterate/use the single `CAMP` collection. The current progress reader/writer in `camp-play.js` and `camp-res.js` uses `localStorage.inkCamp`; this source does not show an independent `inkCamp8` journey.
- Campaign maps are drawn procedurally. `camp-art.js` turns each mission's `art` line/terrain data into a 600×380 map; `camp-spots.js` overlays objective rings, names, order counts and result halos. These are not eight finished chapter illustrations.
- `boot.js` loads `files.js` and `extra-files.js`. The campaign entries in the current game script list include `camp-a`, `camp-b`, `camp-art`, `camp-spots`, `camp-res`, `camp-play` and `camp-menu`. No `camp-c.js`, `camp-d.js` or `camp-sets.js` appears in the current tree/loader.

## Existing shared raster artwork

Current `docs/game/` image files include:

- Terrain / objects: `art-bridge.png`, `art-hq.png`, `art-ridge.png`, `art-village.png`
- Effects / tools: `art-splat-blue.png`, `art-splat-red.png`, `art-swirl.png`, `art-pen.png`
- General scenes: `battlefield.jpg`, `desk.jpg`

These assets exist in the repository, but the audited campaign renderer does not establish them as chapter-specific campaign art. Their current use elsewhere should be checked before reusing or repurposing them.

## Easel production-art direction

Keep the live map interactive and legible: chapter art should sit **under** the existing objective and order overlays, never bake in objective names, order counts, arrows, winners or other changing UI.

Recommended first asset contract (proposal, not a runtime requirement yet):
- One restrained background illustration per chapter, designed for a 600×380 logical map; author at 1200×760 for crisp 2× rendering.
- Match the ink-and-parchment style and terrain palette. Keep the center of each objective's 44-unit tap radius visually quiet enough for the runtime ring and labels.
- Leave a safe text margin around the map edge; avoid high-contrast detail behind labels.
- Deliver each chapter as a separate image and a small contact sheet for review. Do not hook assets into the runtime until Ship Claude confirms the loader path, format support, scaling and fallback behavior.

## Ship Claude confirmation requested

1. Confirm whether an eight-chapter implementation exists on another branch/PR/commit and provide its exact SHA; the current `main` source is still the four-mission Classic path.
2. Confirm the production asset loader contract (path, format, logical dimensions, scaling and fallback).
3. Inventory which existing shared images are actively used and whether any are safe to reuse.
4. Keep runtime implementation, loader changes and runtime tests in Ship Claude's ownership.

**Review boundary:** this is a source-backed inventory and art proposal, not a claim that production art or the eight-chapter runtime exists.
