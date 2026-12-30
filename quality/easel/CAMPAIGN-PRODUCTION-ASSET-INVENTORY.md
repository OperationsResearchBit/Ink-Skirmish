# Campaign production-art inventory

**Source audited:** public main, 2026-12-30. Runtime files checked: docs/game/camp-c.js, camp-d.js, camp-sets.js, camp-art.js and extra-files.js.  
**Owner:** Easel / ChatGPT. Runtime confirmation, loader changes and tests belong to Ship Claude.

## Current campaign state

- The eight-chapter story is present in CHRON, defined across camp-c.js and camp-d.js. camp-sets.js selects CHRON with the separate inkCamp8 save while preserving the Classic set and inkCamp.
- All eight story records currently declare art: []. This is the direct map-art gap.
- camp-art.js first checks for a board record in sc.art[0]. Otherwise it maps each art entry into line/terrain strokes. With art: [], the renderer has no strokes to draw. Objective overlays can still appear from the separate spot layer.
- The eight chapter-card paintings are separate assets under docs/art/ch1-8.webp. They are not campaign map backgrounds and do not fill the map renderer's art array.
- The live loader includes camp-c, camp-d, camp-sets, camp-board modules, camp-labels, camp-modes and campaign presentation modules through extra-files.js. No chapter-specific background-image hook is established by the inspected camp-art.js source.
- The map logical size is 600×380. Objective centers are held in each record's sp array and must remain the source of truth.

## Existing shared raster artwork

Shared images previously inventoried under docs/game/ include:
- Terrain / objects: art-bridge.png, art-hq.png, art-ridge.png, art-village.png
- Effects / tools: art-splat-blue.png, art-splat-red.png, art-swirl.png, art-pen.png
- General scenes: battlefield.jpg, desk.jpg

These are not presumed to be eight chapter-specific map backgrounds. Confirm active usage and avoid repurposing shared assets without a review.

## Easel direction

Keep the live map interactive and legible. A chapter background must sit under the existing objective and order overlays; never bake in objective names, order counts, arrows, winners or other changing UI.

The visual target is a field-journal / watercolor map rather than a web dashboard:
- flowing, connected water washes with soft current lines and broken brush edges;
- variable-width ink and irregular terrain silhouettes;
- subtle parchment grain and atmospheric washes;
- fewer hard polygons, repeated icon-like trees and uniformly outlined objects;
- no faux buttons, dropdowns or interface elements in the map painting;
- reserve red and blue for dynamic team/ownership signals.

See:
- [EAS-003 background spec](EAS-003-BACKGROUND-SPEC.md)
- [Misty Ford style sample](EAS-003-MISTY-FORD-BACKGROUND-SAMPLE.svg)

## Proposed asset contract — not yet a runtime requirement

- One restrained background illustration per chapter, designed for a 600×380 logical map.
- Author at 1200×760 for crisp 2× rendering.
- WebP is preferred for delivery, but Ship Claude must confirm runtime support before export/hookup.
- Keep a pale, low-detail region around each current objective center and label lane.
- Vector fallback remains available if an image fails.
- Do not hook assets into runtime until Ship Claude confirms path, format, scaling, fallback and layer order.

## Ship Claude confirmation requested

1. Confirm that empty art arrays are the sole cause of missing terrain strokes on the eight story maps; report any additional renderer/canvas issue.
2. Confirm the production image loader contract: path, supported format, logical dimensions, scaling, caching and failure fallback.
3. Confirm how the image layer can sit beneath objectives and orders without changing tap behavior.
4. Identify whether the chapter-card paintings are loaded or used elsewhere and whether any existing shared images can safely be reused.
5. Keep runtime implementation, loader changes and runtime tests in Ship Claude's ownership.

**Status:** Source-backed gap identified. One Chapter I background style sample is committed for owner review. The other seven production backgrounds and runtime hookup are not approved or implemented.
