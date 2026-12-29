# Battle in Motion — documentary HUD treatment

**Status:** presentation proposal for Claude review. No live game files changed by this draft.

## Repository findings

Apply this art direction to the existing HUD, not as a second overlay.

- `docs/game/hud.js` already creates `#htop`, `#hdock`, `#hmore`, and `#hrow`.
- `docs/game/hud-render.js` fills `#htop` from the current parchment sheet text and renders existing Attack, Ready, Defend, Units, and Options controls.
- `docs/game/hud-style-a.js` through `hud-style-c.js` own the parchment skin. Attack/Ready/Defend buttons are already 52px tall, above the requested 44px minimum.
- `docs/game/hud-duck.js` already detects the active pen pointer and collapses the drawer. `docs/game/tap.js` owns pen creation and the actual stroke lifecycle.
- `docs/game/msgs.js` receives server radio lines in `m.line` and appends them to `log`; the Radio menu already renders that log.
- `docs/game/files.js` already registers the HUD modules. A new `doc-hud.js` initializer would duplicate existing responsibilities.

## Proposed visual system

1. **Top-center field label.** Reformat existing `#htop` as a floating serif masthead with a fine gold rule. Keep it compact, respect `safe-area-inset-top`, and avoid covering the battlefield's important top edge. The location/scenario label must come from actual match/map metadata; “THE STONE BRIDGE” is sample copy only.
2. **Faction counters.** Show comparable, server-authoritative values for both sides. Do not infer alive units from `team.length`, `battle.orders.length`, or objective-control arrays. Identify the canonical count source and its meaning before binding. Pulse the changed number in `#d4af37`; honor `prefers-reduced-motion`.
3. **Bottom thumb controls.** Restyle the existing `#hrow` Attack, Ready, and Defend buttons as compact vellum pills. Keep 44px as a hard minimum; the current 52px height is suitable. Preserve selected-state emblems, focus visibility, and touch behavior. Do not create duplicate controls or change callbacks.
4. **Tactical subtitle.** Use one restrained serif caption for the latest authoritative radio line. `log`/`m.line` is an existing candidate source. Do not fabricate “Flank link active” or infer tactical events in the client. Keep the full Radio log accessible in its current drawer.
5. **Pen ghosting.** When the actual pen stroke begins, apply a transient drawing class: masthead opacity 0.28 and action-row opacity 0.35, with the 180ms `cubic-bezier(.22,1,.36,1)` transition. Remove it on the matching pointer's up/cancel/lost-capture path. Reuse existing `pen` lifecycle and drawer ducking; do not add a second document-wide pointer listener. The bottom row must remain operable when no stroke is active.

## Data contract to resolve before implementation

- Scenario/spot label: canonical active map/scenario display value.
- Faction names/colors: canonical team identity, not assumed red/blue player order.
- Counts: exact server-authoritative remaining-squad or alive-unit metric, including how wounds, retreats, and disconnected players are treated.
- Round/phase: authoritative current round or resolution index; do not label animation steps as rounds.
- Subtitle: most recent server radio line, with a fallback when no line exists.

The review prototype exposes `InkDocHud.mount(root, view, snapshot, onAction)` and a returned `update(snapshot)` method to demonstrate the presentation contract. It only renders explicitly supplied values; it is not a proposed runtime API.

## Acceptance checks

- At 390px portrait and landscape, map remains dominant and no labels overlap map controls or playback.
- Attack, Ready, Defend still invoke original callbacks exactly once; no command limits, lock-in, or selection rules change.
- Buttons remain at least 44px high and keyboard focus remains visible.
- Scoreboard and action row ghost only during a real active pen stroke, then restore after pointer-up, pointer-cancel, or lost capture.
- Faction values come from verified match state and update only on authoritative changes.
- Radio subtitle is traceable to a received line; the full log remains available.
- No second HUD DOM tree, second drawing listener, or new boot loader registration is introduced.
- Validate on actual phones in portrait and landscape before considering the release gate complete.

## Claude handoff

Inspect existing `hud.js`, `hud-render.js`, `hud-style-a.js` through `hud-style-c.js`, `hud-duck.js`, `tap.js`, and `msgs.js`. Implement the approved documentary treatment inside those existing modules. Keep Attack/Ready/Defend callbacks and order mechanics unchanged. Before binding counters, identify the server-authoritative squad-count field and document its semantics. Do not add a second `doc-hud.js` overlay or initializer; the existing HUD loader already owns this UI.
