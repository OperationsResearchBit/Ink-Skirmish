# EAS-016 — Flowing ink, water material and tactile interface language

**Prepared:** 2026-12-30  
**Design owner:** ChatGPT / Easel  
**Runtime owner:** Ship Claude  
**Status:** Design board and reusable material sample committed; no runtime files changed.

## Owner direction

The requested visual shift is: smoother ink, richer water texture, and fewer HTML-looking buttons and dropdown menus. Apply this as a shared visual language to Campaign, Player vs. / ladder, and future menu surfaces.

Four Claude artifact references were supplied:
1. https://claude.ai/artifact/WEmmb18oUbyCSkYyB1JMiB
2. https://claude.ai/artifact/7cCNqKnoFSoib9SuNLB3vk
3. https://claude.ai/artifact/J6x28oudNk3GYzmq6dV7KL
4. https://claude.ai/artifact/CxxmVRwFgSmV9xB7XFsjbf

**Access note:** those Claude artifact URLs did not expose their contents to this session, so this work does not claim to have inspected their layouts or copied their details. This pass uses the explicit visual direction in the owner's message and records the URLs as references for a later side-by-side review if screenshots or exports become available.

## Deliverables

- [Flowing ink and tactile controls design board](INK-MATERIAL-AND-CONTROLS-BOARD.html) — responsive interactive examples for navigation, visible mode choices, Campaign, Player vs., standings, and map material.
- [Flowing water and ink sample](EAS-016-FLOWING-WATER-INK-SAMPLE.svg) — reusable 900×360 watercolor material study.
- [Updated Player vs. ladder board](PVP-LADDER-BOARD.html) — applies the material pass to the competitive hub.
- [Campaign background specification](EAS-003-BACKGROUND-SPEC.md) — aligns the campaign asset and control language with this shared system.

## Shared material language

### Water

- Treat water as a continuous connected wash following the geography, not a stack of outlined polygons or parallel decorative stripes.
- Build depth with two or three translucent pigment passes, broad soft bodies, long flowing current strokes, and restrained diffuse blooms.
- Use irregular, softened shorelines with occasional broken dry-brush edges.
- Keep the busiest water texture away from objective hit areas and text lanes.
- Water must remain a terrain cue, not a team-control cue. Red and blue remain reserved for live team identity and tactical feedback.

### Ink

- Use smooth Bézier-like flow with variable width, tapered ends and rounded joins.
- Prefer one confident stroke plus a faint pigment echo over multiple jittery outlines.
- Keep the important gameplay stroke crisp and readable above decorative washes.
- Use irregularity in the edge and pigment, not noisy zigzags or wobbling every few pixels.
- Avoid glow, neon, hard vector bevels and uniform cartoon outlines.

### Menus and controls

- Use the field-journal vocabulary: paper, engraved seals, ruled lines, handwritten section headings, stamped actions and underlined ink tabs.
- Replace a set of generic rectangular buttons with text-led navigation and a hand-drawn active underline.
- Replace a small fixed dropdown list with direct visible choices, using a quiet seal or selected underline.
- Use dropdowns only when the choice set is genuinely long or hierarchical.
- Make the primary action feel stamped into the paper, with a slightly irregular edge rather than a default rounded HTML button.
- Keep the hierarchy sparse. Artwork and typography carry the surface; control chrome stays quiet.
- Do not remove semantics: use real buttons/links/radio controls, visible keyboard focus, screen-reader names, disabled-state explanations, reduced-motion support and minimum 44 CSS px interaction targets.

## Applying this to Ink Skirmish

### Campaign

- Continue the chapter-specific 600×380 backgrounds under the live objective/order layer.
- Use the new flowing-water SVG as a material reference, not as a universal background pasted on every map.
- Paint geography appropriate to each chapter: river crossings, ridge contours, bridge approaches, docks, fire-lit harbor, snow pass and fortress.
- Keep objective centers and label lanes quiet. Do not bake in objective names, rings, counters, arrows or result state.
- Chapter selection should feel like turning through an illustrated folio, not operating a row of large dashboard tiles.

### Player vs. / ladder

- Keep the explicit separation between casual Play Now and competitive Player vs.
- Use text-led route tabs for Play Now / Player vs., and fine ink-underlined Standings / Rising / How it works tabs.
- Display the standings as a lightly ruled public roll rather than bordered mini-cards.
- Keep the player's own standing distinct with a restrained pigment wash and one engraved tier seal.
- Make “Find a ranked match” an ink-stamped action. It must still be a real accessible action.
- The current board's names, ratings and movement values remain illustrative, not real data.

### Other menu surfaces

Apply the same design vocabulary when those surfaces are next revised, but do not re-skin unrelated gameplay controls in a way that weakens command clarity. Attack, Defend, Ready and objective interactions must remain instantly recognizable and visually stronger than decorative navigation.

## Asset and implementation boundary

This is an Easel design deliverable. Do not hook the SVG into the runtime merely because it is committed in quality/easel/. Ship Claude owns implementation and tests in docs/ and server/.

For campaign art, confirm image format, loader path, scaling, caching, z-order, objective overlay behavior and image-failure fallback before integration.

For the ladder UI, preserve the current server-authoritative rating model and privacy rules. The material pass must not change match eligibility, Elo, tier thresholds, leaderboard data access or save semantics.

## Review and acceptance

- At 320px and 390px, headings and control choices remain clear without horizontal overflow.
- Keyboard users can operate all tabs and mode selectors; focus is unmistakable.
- Touch controls remain at least 44 CSS px high.
- Disabled, selected, provisional and unranked states are visibly distinct.
- Decorative watercolor remains behind live objective rings, orders, labels and interaction.
- The result still reads as an illustrated tabletop strategy game, not a website wearing a paper texture.
- No runtime/gameplay acceptance is implied by this board.

**Status:** Design direction is committed for owner review. The four supplied Claude artifacts remain uninspected until their contents are made accessible as images/files.


## Repository implementation opportunity — source audit added

DeepSeek supplied repository references to `docs/ink-tides/` and `docs/ink-flow/`. Easel independently checked the current `main` sources and recorded the exact reuse plan in [EAS-016 Ink Engine Reuse Plan](EAS-016-INK-ENGINE-REUSE-PLAN.md).

Verified:
- Ink Tides is already loaded by `docs/game/files.js`, instantiated in `docs/game/dom.js`, given state by `docs/game/render.js`, painted into the menu/lobby backdrop in `docs/game/r.js`, and advanced by `docs/game/frame.js`.
- The renderer's current red/blue/violet blend is team-tide pigment, not neutral water.
- Ink Flow is a 64×80 grid simulation connected to the cloth shader and a mask derived from the shared `RIVER` coordinates. It is not a general-purpose UI-widget engine.
- The current river is drawn in `docs/game/r.js` as bank/water strokes and dashed current lines. This is the best target for the next chapter-map/water material study.
- The game uses a hybrid DOM/canvas presentation: `box()` creates positioned DOM elements, `render.js` writes them into the sheet, and the fallback renderer paints their boxes/text onto the source canvas. Canvas cannot literally contain native HTML elements.

**Pointer interaction caution:** `docs/ink-flow/hand.js` defines a result-screen drag handler, but no invocation of `FLOW.hand()` was found in the current init/load path. Treat this handler as a hook pending Ship Claude's invocation and device check, not as a verified live UI capability.

The design board now includes a live canvas sample running the existing Ink Tides modules, alongside the separate muted blue-green river material study. The existing team palette is left untouched.

The next implementation should reuse TIDE's smooth/noise technique for a separate neutral river palette, keep the shared RIVER path as the single geometry source, and preserve the DOM semantic-control layer. Any canvas-painted controls must retain aligned semantic DOM controls, keyboard/focus behavior, screen-reader labels and 44px touch targets.
