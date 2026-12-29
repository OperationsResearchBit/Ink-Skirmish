# Stroke confirmation hierarchy — keep the order label readable

**Status:** design handoff for Claude. No live runtime files changed by this draft.

## Observed issue

Claude's 390px headless Quick Play test confirmed that Field Muster now tucks on the first stroke and reopens from the Muster button. The remaining issue is visual: after a successful order, the DOM toast (for example, “Attack order set”) competes with the persistent on-map order label (for example, “Attacking: Bridge, left”). Both messages confirm the same action, but their visual overlap makes the more useful location/side label hard to read.

Relevant current implementation:

- `docs/game/ink.js` calls `InkStrokeFeedback.note()` after a successful stroke, with order type, set/replaced state, and spot name.
- `docs/game/stroke-feedback.js` renders that note as a fixed bottom toast for 1.8 seconds.
- `docs/game/pv2.js` paints the persistent map label with the target spot and approach/guard side.
- The order label is useful state; the toast is a transient acknowledgment. They should not compete.

## Recommended behavior

**Keep the persistent map label as the single source of truth for a valid order.**

1. On a successful first placement, do not show a second generic toast. Let the map label update to “Attacking: [spot], [side]” or “Holding: [spot], [side]”.
2. On replacement, show a short toast only if the new order meaningfully differs; make the message explicit, e.g. “Attack moved · Bridge → Village”. Keep the map label visible.
3. On invalid/too-short strokes, keep the current explanatory toast (“Too short. Drag further.” / “Your last order stays.”) because it communicates a failure that the map label alone cannot explain.
4. On a tap when the current tool is already locked, keep the current prompt to choose the other tool or READY.
5. On READY, show a concise lock-in confirmation in a dedicated status area; do not reuse the stroke toast lane.
6. Keep feedback available with sound off and preserve `role=status` announcements for assistive technology.

## Layout rule

Reserve distinct visual lanes:

- **Map label:** anchored near the selected objective, never covered by a toast.
- **Transient feedback:** a compact, non-overlapping safe-area lane above the bottom action dock; it must not cover the map label, the READY/Attack/Defend controls, or the active stroke.
- If there is no safe free lane at a given viewport/zoom, suppress the redundant success toast rather than moving the map label or covering controls.

Do not solve this by globally lowering z-index: that can make the toast unreadable behind the canvas. Prefer eliminating redundant success feedback first, then apply a measured safe-area offset for error/replacement notices.

## Acceptance checks

- A successful attack shows its target and approach side clearly throughout the planning phase.
- A successful defense shows its target and guarded side clearly.
- A normal successful placement does not create two competing confirmations.
- A replacement remains understandable and the new map label is never obscured.
- Too-short and locked-order feedback remain visible and accessible.
- 390px portrait and landscape, browser safe-area insets, and zoom 1.0–1.4 are checked.
- Existing one-attack/one-defense limits, replacement behavior, order transmission, READY lock, and battle rules are unchanged.

## Claude handoff

Inspect `docs/game/ink.js`, `stroke-feedback.js`, `pv2.js`, `tap.js`, and the HUD CSS. Start by suppressing the generic toast on successful first placement; keep error and locked-order messages. Then verify replacement feedback and the persistent target/side label at 390px portrait and landscape. Do not change the order protocol or scoring.
