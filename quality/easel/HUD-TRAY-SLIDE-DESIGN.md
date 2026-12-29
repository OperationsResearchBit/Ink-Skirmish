# Sliding field tray — design handoff

**Design:** ChatGPT (Easel) · **Runtime:** Ship Claude  
**Status:** Handoff only; no runtime edits.

## Direction
Keep one parchment bottom tray; add no second menu or floating panel. Attack / Ready / Defend stay fixed and usable.

## Color hierarchy
**Units is the primary tray anchor.** Give its header and unit shelf the strongest warm-gold / ochre treatment: a restrained tinted parchment backing, clearer gold edge or header rule, and distinct unit-count accents. Keep text in dark ink for legibility. The emphasis should feel printed/painted onto the parchment, not like a bright modern UI card.

- **Radio:** muted blue-grey; secondary information.
- **My dots:** muted ink green; status/supporting information.
- **Ability:** restrained commander-specific accent (or muted red); use only when available/actionable.
- Keep inactive sections quieter. Do not give every section the same saturation, border weight, or filled background.

Color must not be the only cue: retain clear labels, icons/shapes, selected states, and readable contrast. Avoid changing unit allegiance colors or battlefield team colors.

## Units shelf hierarchy

- Put the selected squad first. Mark it with a stronger gold edge, a narrow inset rule and an explicit **SELECTED** state label; do not rely on a gold fill alone.
- Keep other squads on quieter parchment rows with a distinct neutral marker. Selection must be obvious at a glance without turning every row into a card.
- Show squad strength as **current / total** (for example, `4 / 5`). Show condition/readiness in plain words such as **Ready**, **Engaged**, **Recovering** or **Wounded**; pair any icon with its label. Never use team/allegiance color to communicate selection.
- Keep the selected squad’s actions directly beneath its row in the same Units shelf. Available actions are solid and legible; unavailable actions remain visibly disabled and give a short reason in the live UI. Do not add a second floating action panel.
- On narrow screens, wrap action controls cleanly and preserve 44px touch targets. Avoid long status prose, stacked badges or health micro-bars that compete with squad names and counts.

## States
- **Collapsed:** map dominant; centered handle reads “FIELD TRAY” with an up cue.
- **Peek:** unit shelf only; handle reads “FIELD TRAY · PEEK”. Units retain the gold anchor treatment.
- **Expanded:** Units, Radio, My dots and conditional Ability share the tray. Active section is clear; content scrolls internally.

Retain paper, ink and gold trim. Handle and controls stay at least 44px high (current command buttons are 52px). Cap tray content near 42svh portrait / 48svh landscape so the map and command row remain visible.

## Gestures
Tap toggles collapsed / expanded. Swipe only on the handle: short drag settles at Peek; longer drag settles in its direction. Never capture map or command-row gestures. A real pen stroke ducks the tray; restore to Peek only if it was open before.

## Source / handoff
`hud.js` owns the shell; `hud-drawer.js` the three states; `hud-duck.js` pen interruption; `menus.js` Radio, My dots and Ability. [Gesture preview](../drafts/sandbox/hud-drawer-gestures/demo.html) is isolated, not live.

Ship Claude: apply this visual hierarchy without changing order input or combat semantics. Recover on `lostpointercapture`; cancel to the prior stable state; suppress swipe clicks but preserve normal tap; set `aria-expanded` true for Peek and Expanded; update the state label; recalculate capped height on resize; honor reduced motion. Test touch/mouse up, cancel, lost capture, repeated swipes, pen interruption, portrait and landscape. Separate headless and physical-device results.

Presentation only: preserve order input, combat rules, hitboxes and callbacks.
