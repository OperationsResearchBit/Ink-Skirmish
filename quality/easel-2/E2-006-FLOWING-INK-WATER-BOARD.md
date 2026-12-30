# E2-006 — Flowing ink and water visual language

**Status:** Design study; not production-approved.  
**Branch:** `easel-2`  
**Owner direction:** smoother ink, richer water textures, fewer conventional HTML buttons and dropdowns.

## Deliverable

`E2-006-FLOWING-INK-WATER-BOARD.svg` is a visual direction board that extends E2-004 and E2-005. It explores a more expressive river surface, soft pigment blooms, tapered continuous order marks, physical tabletop squad tokens, handwritten annotations, and a painted command ledger.

## Design intent

The battlefield should feel like one continuous painted object. Water, terrain, squads, orders and commands should share the same paper-and-pigment material language rather than looking like separate layers from a web application.

### Water
- Build water from broad translucent washes with overlapping color bands, soft edge blooms, subtle sediment variation and a few high-value ripples.
- Keep the river's silhouette readable at a glance; texture must never compete with squad tokens, names, objectives or order paths.
- Avoid repeating wave patterns, hard vector outlines, glossy gradients or noisy decorative splatter.

### Ink and orders
- Use smooth cubic curves with tapered starts/ends, slight pressure variation, restrained pooling and a faint dry-brush edge.
- Keep the path legible over both land and water; use a restrained shadow only when contrast requires it.
- Motion should feel like a single brush gesture, not a dotted progress animation. Reduced motion must retain a clear static state.

### Squads and battlefield pieces
- Treat squad tokens as small physical tabletop pieces with a visible base, painted face and soft contact shadow.
- Preserve silhouette differences and allegiance readability. Do not add detail that collapses at phone scale.
- Terrain, objective markers and miniatures should share a coherent illustrated perspective and material treatment.

### Controls without generic chrome
- Prefer a painted command ledger, short contextual fan or handwritten map annotation over rows of rounded rectangles, pills and dropdowns.
- Keep primary choices visible and labelled. Do not hide essential actions behind gestures or hover.
- Retain standard controls where long lists, accessibility, precision or platform conventions make them clearer.
- Painted controls still require dependable hit areas, keyboard focus, screen-reader names and non-color-only selected states.

## Future runtime acceptance checks

1. River texture is visible at desktop and phone scale but never obscures labels, objectives, squads, paths or touch targets.
2. Order paths have no visibly angular joins or abrupt width changes at common zoom levels.
3. Selected/active commands are identifiable by line weight, underline or seal as well as color.
4. Primary actions remain discoverable and operable by touch, mouse and keyboard.
5. The visual hierarchy remains battlefield first, labels second, controls third.
6. Reduced-motion mode disables drifting water and stroke-draw animation without removing state feedback.
7. Squad tokens retain clear silhouettes and adequate touch targets at the smallest supported viewport.

## Scope and evidence

- Design-only. No runtime, gameplay, server, balance, map logic or production asset files are changed.
- The four supplied Claude artifact URLs were attempted but are not accessible to this environment. This study is based on the owner's written direction and existing E2-004/E2-005 work, not a claimed inspection or reproduction of those artifacts.
- This is a concept board, not an approved final UI or a claim that the artwork is ready to integrate.
