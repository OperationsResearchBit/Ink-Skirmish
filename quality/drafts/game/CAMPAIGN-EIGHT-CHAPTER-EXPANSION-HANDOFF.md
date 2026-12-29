# Eight-Chapter Campaign — expansion handoff

**Status:** Planning / approval gate only. No runtime implementation.  
**Prepared:** 2026-12-29  
**Purpose:** Convert the eight-chapter concept into a source-compatible, progress-safe implementation plan for Easel and Ship Claude.

## Decision recommendation

Use an **append-only expansion** as the default implementation strategy:

- Preserve the four existing Campaign records at indexes 0–3, in their current order and with their current mission data.
- Add four new records at indexes 4–7 only after the chapter order, map/spot design, and art direction have been approved.
- Do not rename, reorder, replace, or retheme the existing records as a shortcut. `inkCamp` stores stars by numeric mission index, so changing the meaning of indexes can silently reassign players' saved progress.
- Treat the eight Gemini scene titles as proposed story/art direction, not as a finalized mapping to the live missions. Several proposed scenes overlap existing terrain, and some location names do not exist in current mission data.

This approach preserves existing saves. It does not, by itself, settle the final story sequence or guarantee that all eight proposed scenes can be represented by the current four map layouts.

## Verified current Campaign structure

The source files currently define four playable records:

| Index | Current mission | Existing spots |
|---:|---|---|
| 0 | Dawn at the Bridge | Ford, Bridge, Village |
| 1 | Orchard Crossroads | Mill, Orchard, Crossroads, Barn |
| 2 | Night Harbour | Dock, Warehouse, Lighthouse, Pier, Customs |
| 3 | Winter Ridge | Pass, Cabin, Lake, Summit, Mine, Fort |

The data contract is a record with these fields:

- `n`: mission name.
- `t`: briefing text.
- `a`, `d`: player's attack and defense order counts.
- `ea`, `ed`: rival attack and defense counts, one entry per spot.
- `sc`: scout-information mode.
- `sp`: objective spots as [name, x, y] coordinates on a 600 × 380 map.
- `art`: hand-drawn map primitives.

The `ea` and `ed` arrays must each align with the mission's `sp` array. The player spends the `a` and `d` pools by tapping spots. The result is resolved by comparing attacks against the opposing defense at each spot and then counting captured spots.

Other source facts that matter:

- `camp-a.js` declares the initial `CAMP` array; `camp-b.js` appends the third and fourth records.
- `files.js` currently loads `camp-a` and `camp-b` before `camp-art`, `camp-spots`, `camp-res`, `camp-play`, and `camp-menu`.
- `camp-menu.js` loops over `CAMP` to create the chapter cards and reel buttons. It also calculates wins from the saved star array.
- `camp-play.js` uses the mission index for the play flow and next-chapter action.
- `camp-res.js` writes the best star count to `localStorage.inkCamp` at the same index.
- Unlocking is sequential: the first mission is open; a later mission opens after the previous mission has a nonzero star result.
- Campaign uses local tap-to-place orders. It is not the same control flow as live 5v5 drawing.
- The current menu creates text cards; the current mission data has no dedicated image/banner field. The `art` field is the animated map drawing, not a chapter-card banner.

## Proposed scene-to-map alignment — candidates, not approvals

Use this table to guide Easel's visual review. It intentionally does not assign final mission numbers or promise that an existing map can serve every scene unchanged.

| Proposed scene | Closest current map/spot basis | Fit and open issue |
|---|---|---|
| The Misty Ford | Dawn at the Bridge: Ford, Bridge, Village | Strong geographic fit. Keep objective labels and tap locations readable through fog effects. |
| The Sunlit Ridge | No exact Ridge spot. Orchard Crossroads has Mill, Orchard, Crossroads, Barn; Winter Ridge has Pass, Summit, Mine, Fort. | No direct match. Easel should recommend either an orchard/high-ground interpretation using existing labels or a distinct new map/spot set. |
| Hold the Timber Span | Dawn at the Bridge: Bridge, Ford, Village | Strong bridge basis, but it reuses the first map. Decide whether this is a deliberate rematch/variant or needs a distinct crossing layout. |
| Crimson Banners at Dusk | Dawn at the Bridge: Ford, Bridge, Village | Could be a late battle for the same crossing, but needs a distinct tactical layout/briefing so it is not just a palette swap. |
| The Lantern Harbor | Night Harbour: Dock, Warehouse, Lighthouse, Pier, Customs | Strong fit. Lighthouse and Pier should remain visible as distinct objectives. |
| Harbor in Flames | Night Harbour: same five named spots | Same geography can support a sequel battle, but it needs a materially different tactical problem and map art, not only a fire overlay. |
| The Frozen Pass | Winter Ridge: Pass, Cabin, Lake, Summit, Mine, Fort | Strong fit. Preserve all six objective locations and avoid snow effects obscuring their labels. |
| Siege of the Iron Peak | Winter Ridge: Summit, Mine, Fort are possible starting points | "Iron Peak" is not a current spot. Easel should decide whether to reinterpret the existing fortress/mountain geography or propose a new objective layout (for example, a named gate/keep) requiring a new map. |

**Do not implement this table as mission data.** It is a design alignment aid. Final maps must specify every spot name, coordinate, rival order array length, and objective relationship.

## Easel handoff — visual design owns the visual files

**Request to Easel:**

Prepare an eight-scene Campaign visual alignment board based on the candidate table above. For each scene, show:

1. Proposed scene title and one-sentence story beat.
2. Whether it reuses one of the four existing map geometries, modifies a geometry, or requires a new map.
3. Exact proposed objective-spot names and approximate 600 × 380 coordinates.
4. Which visual landmarks are terrain decoration versus clickable objectives.
5. A distinct tactical identity for repeated Bridge and Harbor settings.
6. Banner/card-art treatment, if desired, as a separate layer from the playable map.

Design constraints from the current runtime:

- The playable map is a 600 × 380 canvas, scaled responsively.
- Tap detection is within a 44-pixel radius of each objective coordinate. Do not cluster objective centers so closely that taps become ambiguous.
- Objective labels and the player's order counts are drawn around each spot. Keep enough clear space around each objective for both.
- Existing art primitives are drawn progressively. New art should retain the hand-drawn map language and must not obscure objective hit areas.
- Eight chapter cards may need their own scrollable menu treatment on mobile. The current Campaign dialog sets a width but does not explicitly set a max-height or internal vertical overflow.
- If chapter banners are proposed, specify them as a separate card-art feature. Do not assume a new `banner` property will render: the current schema/menu has no such field.
- Record intended image dimensions, format, total transfer budget, and whether assets should be lazy-loaded. Eight 45 KB banners would total up to 360 KB; an all-eight 150 KB budget means an average below 18.75 KB per banner.

**Easel owns its visual boards and tickets.** This request is a copy-ready handoff only; do not edit Easel-owned files from this draft.

## Ship Claude handoff — source audit first, implementation after approval

**Request to Ship Claude (self-contained):**

Please audit the Campaign expansion against the current `main` source and this handoff. Do not implement yet. Report:

1. Confirm the current `main` HEAD and whether the four current Campaign records or loader have changed since this handoff was prepared.
2. Confirm that an additive `camp-c.js` loaded immediately after `camp-b.js` is the smallest safe way to append four records to `CAMP`; verify script loading order and global scope.
3. Confirm that the existing menu, chapter unlock flow, Next chapter action, star calculation, and `inkCamp` save format work for indexes 4–7 without changing existing indexes 0–3.
4. Inspect the Campaign dialog's behavior with eight cards plus drill/reel controls on narrow/tall mobile viewports. Recommend the smallest scroll/max-height adjustment if required.
5. Identify any other runtime touchpoints that would need a change. In particular, confirm whether adding four data records plus loader registration is enough for mission content when no chapter banner field is requested.
6. Specify focused regression tests for an existing save with four missions completed, a partially completed save, a fresh save, a loss, a tie, a win, Retry, Next chapter, locked chapters, and all eight missions.
7. Report the client-size impact and any asset-loading budget risks once the proposed map data/art sizes are known.

Do not change `lessons.js` (tutorial), `msgs.js` (network messages), Campaign battle rules, or live 5v5 behavior for this expansion. Do not invent bot archetype behavior; the current Campaign rival is represented by fixed `ea`/`ed` arrays plus the scout hint mode.

Wait for Easel's approved spot maps and the final chapter order before implementing new records. Preserve the first four records and the meaning of their save indexes.

## Runtime acceptance checklist after approval

- [ ] Eight playable records appear in the intended order.
- [ ] Original records at indexes 0–3 are unchanged.
- [ ] New records occupy indexes 4–7; `inkCamp[0..3]` retain their prior meanings and values.
- [ ] Every mission has all required fields; `ea.length === ed.length === sp.length`.
- [ ] Every spot has a unique, usable tap target and readable label/order counts.
- [ ] Player order pools can be spent exactly; Ready remains disabled until the required orders are assigned.
- [ ] Win, tie, loss, retry, next, and chapter selection behave correctly.
- [ ] The next mission unlocks only after the prior mission is won.
- [ ] The eight-card menu is usable on a narrow mobile viewport, including access to the last chapter and Close control.
- [ ] Chapter card art, if added, is independently loaded and within the approved size budget.
- [ ] Existing four-chapter saves load without migration or loss.
- [ ] No unrelated storage keys, tutorial behavior, multiplayer behavior, or combat rules change.
- [ ] Run the focused Campaign checks and the full relevant test suite on the exact final commit SHA.

## Current completion state

- **Source review:** complete in `CAMPAIGN-EIGHT-CHAPTER-EXPANSION-REVIEW.md`.
- **Expansion handoff:** this document; planning only.
- **Easel visuals:** not yet approved/verified.
- **Ship Claude runtime audit:** not yet reported.
- **Eight-chapter implementation:** not implemented or tested.
- **Facebook use:** the eight-scene artwork is suitable as a roadmap teaser, not as proof that eight playable missions are live.

## Boundaries

ChatGPT owns this coordination draft. Easel owns visual design and its files/tickets. Ship Claude owns runtime implementation, tests, and implementation commits. This document does not update Campaign code, mission data, player saves, art assets, or UI.
