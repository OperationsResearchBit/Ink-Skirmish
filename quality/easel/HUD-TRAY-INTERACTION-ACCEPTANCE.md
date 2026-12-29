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
9. **Color hierarchy:** Units is the tray's strongest visual anchor, using restrained gold/ochre parchment, a clearer edge or header rule and legible dark-ink text. Radio stays muted blue-grey; My dots muted green; Ability stays quiet until available/actionable. Keep inactive sections subdued. Do not change battlefield allegiance colors, and never use color as the only state cue.

## Visual reference

- [Color hierarchy board](HUD-TRAY-COLOR-HIERARCHY.html) shows the intended expanded-tray emphasis.
- [Sliding field tray design](HUD-TRAY-SLIDE-DESIGN.md) defines the three states and gesture behavior.

## Units shelf acceptance

1. The selected squad is the first row and is unmistakable through a gold edge/inset rule plus a text state label; selection is not color-only.
2. Unselected squads remain readable but visually quieter. Do not apply the selected treatment to every row.
3. Every squad exposes a current / total count and a plain-language condition/readiness label. Icons supplement, never replace, the words.
4. Actions are associated with the selected squad inside the Units shelf. Unavailable actions are disabled and expose a concise reason; no extra floating panel is introduced.
5. At narrow widths, names, counts, status and actions remain legible; action targets remain at least 44px high and wrap without covering other content.

## Verification gate

Test pointer up, cancel and lost capture; tap after swipe; repeated quick swipes; pen start/end/cancel; resize while Peek/Expanded; portrait and landscape; keyboard activation and screen-reader state. Check text contrast and that Units remains the first visual read without overwhelming the battlefield. Report automated/headless and physical-device results separately.

**No runtime change or test is claimed by this design review.**