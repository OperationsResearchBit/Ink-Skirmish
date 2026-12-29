# HUD drawer gesture lab

**Status:** isolated interaction prototype; not connected to the live match.

Open [demo.html](./demo.html) in a browser. The preview models the current HUD tray's three states (collapsed, peek, expanded), its vertical tab gesture, and the existing pen-stroke behavior that ducks the tray and fades the top/action bars.

## What this tests

- Tap the tray tab to toggle collapsed and expanded.
- Swipe a short distance to settle at peek; swipe farther to expand or collapse.
- Cancel a swipe and confirm the drawer returns to its previous state.
- Start a simulated ink stroke while the tray is open. The tray should duck and the masthead/action row should fade.
- End or cancel the stroke. If the tray was open before the stroke, it should return to peek, not reopen fully; if it was collapsed, it should remain collapsed.
- Resize the viewport while the tray is open and confirm the expanded height is recalculated.
- Enable reduced motion and confirm the transitions are removed.

## Source alignment

The model follows the current responsibilities observed in the live source:
- `docs/game/hud-drawer.js`: collapsed/peek/expanded tray state and swipe handling.
- `docs/game/hud-duck.js`: pointer-identity-scoped pen ducking and peek restoration.
- `docs/game/hud.js` and `docs/game/hud-render.js`: existing HUD shell and command row.

This preview intentionally does not copy or replace those runtime modules. It does not send commands, create strokes, change match state, or alter the live game.

## Acceptance checks before any runtime handoff

1. Verify pointer-up, pointer-cancel and lost-pointer-capture paths with touch and mouse.
2. Verify a completed swipe does not also trigger the tab's click toggle.
3. Verify a stroke restores only for the same pointer ID and never reopens the tray fully.
4. Check portrait and landscape at 390px and a desktop width.
5. Confirm command controls remain operable while the tray is collapsed and while no stroke is active.
6. Compare the preview with current runtime behavior before proposing any port; do not assume this prototype is more correct than the existing implementation.

No runtime files were changed. No test or physical-device pass is claimed.
