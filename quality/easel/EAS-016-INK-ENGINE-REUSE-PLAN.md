# EAS-016 source reuse plan — Ink Tides, Ink Flow and canvas-led UI

**Prepared:** 2026-12-30  
**Design owner:** ChatGPT / Easel  
**Runtime owner:** Ship Claude  
**Status:** Source audit complete; implementation recommendations only. No runtime files changed.

## Summary

DeepSeek identified two real systems in the repository:

- `docs/ink-tides/` is the existing wet-paper pigment renderer. It already powers the red/blue ink bloom on the home screen and lobbies.
- `docs/ink-flow/` is a small velocity/pressure displacement simulation connected to the banner/cloth shader and the river mask.

These systems should be reused where their actual purpose fits. Do not build a duplicate noise renderer or treat Ink Flow as a drop-in UI animation library. Do not change the existing team palette or let decorative water read as red/blue territorial control.

The live campaign river is currently simpler: `docs/game/r.js` draws a curved path with bank, water and a few dashed current strokes. That is the clearest target for the next water-material exploration.

## Source-verified inventory

### 1. Ink Tides — existing wet-paper pigment renderer

Files:
- `docs/ink-tides/noise.js`
- `docs/ink-tides/pixel.js`
- `docs/ink-tides/ink-tides.js`
- Preview: `docs/ink-tides/index.html`

Verified behavior:
- `noise.js` exposes `TIDE.smooth`, value noise, three-octave `TIDE.fbm`, hashing and color mixing.
- `pixel.js` creates the red/blue ink fronts, violet meeting region and paper-grain modulation.
- `ink-tides.js` renders to an offscreen 2D canvas and exposes `set`, `moving`, `frame` and `paint`. The paint path enables image smoothing and restores the prior context setting.
- The renderer defaults to 120×150 internal pixels and honors `prefers-reduced-motion` unless a caller overrides that setting.

It is not just a dormant demo:
- `docs/game/files.js` loads the Ink Tides modules before game modules.
- `docs/game/dom.js` creates the shared `tides` renderer.
- `docs/game/render.js` changes the target progress according to connection and lobby population.
- `docs/game/r.js` calls `tides.paint(ctx,720,900)` inside `menuFrame()`.
- `docs/game/frame.js` advances the tide on home/lobby frames and marks the source canvas dirty for repaint.

**Design conclusion:** extend or reuse this rendering approach for atmospheric pigment and smooth wet-paper edges. Its current red/blue palette is a team-identity effect, not the neutral river palette.

### 2. Ink Flow — fluid displacement simulation

Files include:
- `docs/ink-flow/grid.js`
- `advect.js`
- `project.js`
- `splat.js`
- `step.js`
- `hand.js`
- `reveal.js`
- `glue.js`
- `glue-frame.js`

Verified behavior:
- `grid.js` creates a 64×80 grid of velocity, pressure, divergence and displacement fields.
- `advect.js` carries fields through the velocity grid using bilinear sampling.
- `project.js` removes divergence from the velocity field.
- `splat.js` pushes velocity along a stroke.
- `step.js` advances and relaxes the fields.
- `glue.js` creates a small texture from a mask based on the game's `RIVER` geometry and connects it to the cloth shader.
- `glue-frame.js` advances the simulation and updates shader uniforms. Its comments describe water-like motion while planning and in battle, with result-state behavior treated separately.
- `hand.js` defines result-screen pointer dragging, an Escape-to-settle behavior, and coordinate unwarping so taps can still reach a displaced control.

**Important wiring caveat:** `docs/game/init.js` visibly calls `FLOW.mount()`; `docs/game/frame.js` calls `FLOW.watch()` and `FLOW.frame(...)`; `docs/game/pick.js` uses `FLOW.unwarp()`. In the current source search, no call to `FLOW.hand()` was found. Treat the pointer-drag handler as a defined hook, not verified live behavior, until Ship Claude traces and tests its invocation. Likewise, do not claim general HTML controls are safely warped by Ink Flow.

**Design conclusion:** keep Ink Flow focused on cloth/page displacement and its existing river mask. Do not attach it wholesale to navigation, drop-downs, or menu hit targets. Any future control distortion requires a separate interaction/focus/hit-testing design and physical-device tests.

### 3. Existing menu rendering — a hybrid canvas/DOM architecture

Verified files:
- `docs/game/dom.js` creates the hidden source canvas context and a `#sheet` DOM container; `box()` returns positioned DOM `div` markup.
- `docs/game/render.js` writes those elements into `sheet.innerHTML`.
- `docs/game/f.js` paints the sheet's computed boxes and text into the 2D fallback canvas.
- `docs/game/fallback.js` assembles menu/background, battlefield, spot rings and strokes.
- `docs/game/frame.js` uploads the source canvas and displays the sheet through the WebGL presentation mesh (with an existing 2D fallback path).

This is a hybrid: the DOM element tree supplies layout/text semantics and pointer-coordinate regions while the canvas renderer paints the visible fallback/presentation. It is not literally HTML embedded inside a canvas.

**Canvas terminology:** Canvas cannot contain real DOM elements. A canvas-painted visual control can have a matching semantic DOM control layered over it (or aligned as a transparent hit/focus target), with keyboard focus and accessibility state reflected visually. Do not replace all controls with an inaccessible bitmap or merely hide inputs without a reliable focus/hit model.

### 4. Actual river rendering target

- `docs/game/r.js` defines the shared `RIVER` path and `drawRiver()`.
- `drawRiver()` currently draws a broad bank stroke, a water stroke and a handful of dashed current lines.
- `docs/ink-flow/glue.js` derives a water/displacement mask from the same `RIVER` coordinates.

This gives the game one shared geometric source for the river's visual path and the flow mask. Preserve that shared geometry. The next water material study should build a filled watercolor body and softer pigment/current layers around this path, then retain a coherent mask so it does not distort banks, objectives or labels.

## Recommended implementation sequence

### Slice A — visual prototype, no runtime edits
1. Produce a river wash sample whose shape follows the existing `RIVER` path, not a generic decorative wave.
2. Reuse the smoothing/noise approach from Ink Tides, but give the river a muted blue-green palette independent of `TIDE.RED` and `TIDE.BLUE`.
3. Keep paper grain, layered translucency, soft irregular shores and long tapered current marks.
4. Preserve a pale low-detail buffer around objectives, labels and order marks.
5. Compare static and animated versions under reduced motion and low-end mobile assumptions.

### Slice B — one controlled runtime test, only after owner approval
1. Ship Claude confirms the current exact loader path and whether `RIVER` can be consumed without creating another geometry source.
2. Add a single additive river-fill prototype behind the existing map layer. Keep the current vector river as fallback.
3. Reuse the existing `TIDE` helpers only through an additive module or safe exported functions; do not mutate the team-color constants.
4. Reuse `FLOW` only for its established page displacement role. No menu-button distortion.
5. Test image/context failure, reduced motion, 320×568, 390×844 and 844×390. Physical-device evidence is separate from emulation.

### Slice C — menu controls
1. First pass is visual restyling: text-led tabs, hand-drawn underlines, engraved choice seals, direct small choice sets and ink-stamped primary actions.
2. Keep existing real DOM buttons, labels, inputs and event semantics while their visual treatment is refined.
3. A canvas-painted control is a separate experiment. Pair it with a focusable semantic DOM control, exact pointer hit area, keyboard operation, screen-reader label and a visible focus representation. Test zoom and device pixel ratio.
4. Do not replace long, data-driven selectors or critical settings with a canvas bitmap until the equivalent accessible interaction has passed review.

## Incorrect assumptions to avoid

- Ink Tides is not the same as river water: it intentionally blends red and blue team inks.
- Ink Flow is not a general UI fluid engine: it is tied to the cloth shader and river mask.
- The repository does not expose an “HTML inside canvas” capability. The current approach is a hybrid DOM/canvas presentation.
- The existence of a helper does not prove every declared interaction is wired; `FLOW.hand()` needs an invocation audit.
- Styling buttons differently must not reduce target size, accessibility, or command clarity.

## Ship Claude requested response

Before touching runtime files, confirm:
1. `FLOW.hand()` invocation status and actual pointer drag behavior.
2. Whether the shared `RIVER` path can drive a filled/soft river surface without breaking the displacement mask.
3. Exact smallest file allowlist for a one-map river prototype.
4. Canvas/DOM semantic-control pairing and mobile focus/hit testing strategy.
5. Loader, performance and reduced-motion evidence.

**Ownership:** Easel owns this source audit, visual studies and design handoff. Ship Claude owns all runtime code under `docs/`, server changes, tests and implementation commits.
