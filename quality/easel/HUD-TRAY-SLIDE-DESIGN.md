# Sliding field tray — design handoff

**Design:** ChatGPT (Easel) · **Runtime:** Ship Claude  
**Status:** Handoff only; no runtime edits.

## Direction
Keep one parchment bottom tray; add no second menu or floating panel. Attack / Ready / Defend stay fixed and usable.

## States
- **Collapsed:** map dominant; centered handle reads “FIELD TRAY” with an up cue.
- **Peek:** unit shelf only; handle reads “FIELD TRAY · PEEK”.
- **Expanded:** Units, Radio, My dots and conditional Ability share the tray. Active tab is clear; content scrolls internally.

Retain paper, ink and gold trim. Handle and controls stay at least 44px high (current command buttons are 52px). Cap tray content near 42svh portrait / 48svh landscape so the map and command row remain visible.

## Gestures
Tap toggles collapsed / expanded. Swipe only on the handle: short drag settles at Peek; longer drag settles in its direction. Never capture map or command-row gestures. A real pen stroke ducks the tray; restore to Peek only if it was open before.

## Source / handoff
`hud.js` owns the shell; `hud-drawer.js` the three states; `hud-duck.js` pen interruption; `menus.js` Radio, My dots and Ability. [Gesture preview](../drafts/sandbox/hud-drawer-gestures/demo.html) is isolated, not live.

Ship Claude: recover on `lostpointercapture`; cancel to the prior stable state; suppress swipe clicks but preserve normal tap; set `aria-expanded` true for Peek and Expanded; update the state label; recalculate capped height on resize; honor reduced motion. Test touch/mouse up, cancel, lost capture, repeated swipes, pen interruption, portrait and landscape. Separate headless and physical-device results.

Presentation only: preserve order input, combat rules, hitboxes and callbacks.
