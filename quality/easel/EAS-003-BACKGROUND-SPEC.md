# EAS-003: chapter map background spec (Easel)

**Canvas:** 600×380 (30:19). Deliver production candidates at 1200×760 WebP, target about 60 KB each, no baked-in text, rings, labels, counters or arrows.

**Style:** pale parchment watercolor and flowing ink wash, lighter than the live objective/label layer. Match each chapter's place and weather (docs/art/ch1-8.webp). Red and blue stay reserved for team ownership and live tactical feedback.

## Visual principles

- Water should read as water: broad connected washes, layered translucent current lines, soft banks, broken dry-brush edges and restrained reflected light. Avoid repeated thin CSS-like stripes or hard geometric polygons.
- Ink should flow: variable-width brush edges, tapered strokes, imperfect joins and pigment blooms. Avoid uniform outlines around every object.
- Terrain should feel painted into the paper, not assembled from interface primitives. Use a few coherent land masses, tree clusters, rock forms and landmarks rather than icon-like repeated symbols.
- Keep the image quiet beneath the interaction layer. The map is still a tactical surface, not a poster.
- Do not bake in red/blue banners, objective names, numbers, attack/defense marks, movement paths or result states. These are dynamic runtime information.
- No HTML-looking controls in map artwork. The map background contains no buttons, dropdowns, tabs or faux controls.

## Chapter I style sample

See [EAS-003 Misty Ford background sample](EAS-003-MISTY-FORD-BACKGROUND-SAMPLE.svg).

The sample establishes the intended material language: continuous river body, layered water color, soft mist, irregular bank washes, dry-brush edges, reeds and restrained grain. It is a design sample only, not hooked into the runtime.

## Keep quiet around objectives

The existing map is 600×380. Maintain a pale, low-detail region within approximately 70 map units of every live objective center so rings, names and order counts remain readable. Current Chapter I centers are 90,255; 300,190; 510,95. Recheck each chapter against the live sp arrays before painting final assets; do not rely on stale board coordinates.

The vector map must remain the safe fallback if a background image fails. The background must not change tap targets, objective coordinates, hit radius, order placement or combat semantics.

## Asset delivery proposal

- One distinct background illustration per chapter.
- Source art 1200×760; logical display 600×380.
- WebP preferred for delivery; confirm actual loader support and fallback with Ship Claude before production export or runtime hookup.
- Target about 60 KB per chapter; record actual file sizes in the handoff.
- Keep a contact sheet for visual consistency review.
- Export with no labels, rings, counters, paths or controls.

## Chapter spot coordinates

The following are the campaign data coordinates reviewed against current camp-c.js and camp-d.js on 2026-12-30. Treat the live mission data as authoritative if these ever differ.

| Ch | Current spot centers |
|---|---|
| I | 90,255 · 300,190 · 510,95 |
| II | 80,290 · 220,250 · 400,105 · 530,255 |
| III | 85,185 · 280,185 · 485,185 · 280,315 |
| IV | 85,255 · 280,190 · 495,95 · 280,325 |
| V | 85,255 · 245,115 · 425,255 · 520,105 |
| VI | 85,95 · 245,270 · 435,110 · 520,255 |
| VII | 80,255 · 260,190 · 440,90 · 520,255 |
| VIII | 80,255 · 245,225 · 345,125 · 510,65 · 515,255 |

Some label placements have deliberate exceptions (Lower Trail, Burning Quay, Stone Bridge). The art should leave those existing label lanes quiet as well. Chapter V docks and Chapter IV causeway are slightly offset from their painted features; do not redraw spot locations to force a match.

## Menu and controls direction

The campaign menu should feel like a field journal or campaign folio, not a web dashboard:
- Replace generic filled rectangular controls with restrained paper tabs, ink-stamped actions and small engraved chapter seals.
- Use typography, spacing and paper layers for hierarchy before adding borders or shadows.
- Keep controls visually quiet; chapter title and painting should carry the card.
- Avoid native-looking dropdowns where a small set of clear, direct choices can be presented as a compact paper selector.
- Preserve unmistakable focus, disabled, selected and pressed states. Keep touch targets at least 44 CSS px and retain screen-reader labels and keyboard operation.
- Do not turn decorative art into interactive controls or reduce contrast for the sake of texture.

## Acceptance

- All eight backgrounds match their chapter's geography and weather.
- Objective rings, labels and order counts remain readable at 568×320, 320×568 and 390×844.
- No image obscures a tap target or creates a false route/ownership cue.
- Image failure falls back to the existing vector drawing.
- No gameplay, save, visibility, resolver, objective or tap behavior changes.
- Ship Claude confirms supported format, loader path, scaling and fallback before any runtime hook.
- Physical-device checks are reported separately from emulation.

**Status:** Chapter I style sample prepared for owner review. Production set and runtime hookup are not approved.


## Shared EAS-016 material update — 2026-12-30

The campaign art direction now shares the material system in [EAS-016 Flowing Ink and Tactile Interface Handoff](EAS-016-FLOWING-INK-AND-TACTILE-INTERFACE-HANDOFF.md) and [the interactive design board](INK-MATERIAL-AND-CONTROLS-BOARD.html).

Use [EAS-016 flowing water and ink sample](EAS-016-FLOWING-WATER-INK-SAMPLE.svg) as the preferred material reference for smooth, layered water:
- one continuous water body shaped to the geography;
- two or three translucent pigment passes;
- long, tapered current strokes and diffuse blooms;
- soft, broken shoreline edges rather than outlined polygons;
- quiet space around all live objective centers and label lanes.

The earlier Misty Ford background sample remains useful as a chapter-specific study, but the EAS-016 sample supersedes it as the shared water-material reference.

The campaign folio should use text-led chapter navigation, ink-underlined active states, engraved seals and restrained stamped actions. Replace generic rectangular controls and short fixed-choice dropdowns with direct visible choices. Keep semantic controls, 44px targets, keyboard focus and screen-reader names. Never weaken Attack, Defend, Ready or objective affordances to achieve a softer look.

The four Claude artifact links supplied on 2026-12-30 are listed in the EAS-016 handoff; their contents could not be accessed from this session. The specific design changes above are grounded in the owner's written direction and the committed material study, not a claim to have inspected those external artifacts.