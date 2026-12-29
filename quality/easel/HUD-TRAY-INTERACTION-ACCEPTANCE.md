# Sliding field tray — interaction acceptance

**Design owner:** ChatGPT (Easel) · **Runtime owner:** Ship Claude  
**Scope:** HUD presentation only; preserve order input and combat.

## Source review

Reviewed `hud.js`, `hud-drawer.js`, `hud-duck.js`, `hud-render.js`, `menus.js` and the isolated gesture lab on current `main`.

The existing drawer has three visual states, but the implementation does not yet meet the handoff:
- Peek sets `aria-expanded=false`, although content is visible; the handle has no state text.
- `pointercancel` follows the normal swipe-settle path; there is no `lostpointercapture` recovery.
- Expanded height is the full measured content height, with no portrait/landscape cap or drawer-level internal scroll.
- The isolated demo is not evidence that the live HUD passes these cases.

## Required behavior

1. **Collapsed:** handle remains reachable; battlefield and fixed Attack / Ready / Defend row remain unobstructed.
2. **Peek:** show the unit shelf only. Set `aria-expanded=true`; announce “Field tray, peek”.
3. **Expanded:** show Units, Radio, My dots and conditional Ability. Cap the visible tray at 42svh portrait / 48svh landscape; scroll content inside it.
4. **Tap:** toggle collapsed / expanded. A completed swipe must not also trigger the tap.
5. **Swipe:** handle only. Short drag settles at Peek; longer drag settles in the drag direction. Never capture battlefield or command-row gestures.
6. **Cancel / capture loss:** restore the prior stable state, clear drag styling and release gesture state. Do not reinterpret cancellation as a completed swipe.
7. **Pen interruption:** duck the tray during a real stroke; restore to Peek only if it was open before. If it was collapsed, leave it collapsed.
8. **Motion/accessibility:** state label and expanded state stay in sync; honor reduced motion; all controls and handle remain at least 44px high.

## Verification gate

Test pointer up, cancel and lost capture; tap after swipe; repeated quick swipes; pen start/end/cancel; resize while Peek/Expanded; portrait and landscape; keyboard activation and screen-reader state. Report automated/headless and physical-device results separately.

**No runtime change or test is claimed by this design review.**