# E2-005 — Wet-paper battlefield and ink-native controls

**Status:** Design study, not production-approved.  
**Branch:** `easel-2`  
**Owner direction:** smoother ink, richer water texture, fewer conventional HTML-style buttons and dropdown menus.

## Intent

Make the battlefield feel like a living painted tabletop. Water should read as layered pigment and reflected light; orders and controls should feel drawn onto the same paper rather than placed in a separate web interface.

## Visual rules

- **Water is a wash, not a flat fill:** layer broad translucent bands, soft edge blooms, a few restrained ripples and subtle bank variation. Keep names, objective markers and touch targets clear.
- **Ink has a hand:** use smooth continuous curves, tapered terminals, varied pressure and restrained pooling. Avoid jagged polylines, uniform heavy strokes and decorative splatter that competes with orders.
- **Commands live on the map:** prefer one painted ribbon or short fan of visible contextual choices over rows of rounded rectangles and dropdown menus.
- **State is drawn, not boxed:** show selection with a pressure stroke, underline, small seal or a change in line weight. Do not rely on color alone.
- **Keep the field dominant:** map first, names second, controls third. The contextual fan is illustrative; do not make critical commands discoverable only through hidden gestures.
- **Motion is quiet:** draw ink in one continuous stroke; water drifts slowly. Honor reduced-motion preferences with static marks and washes.

## Acceptance checks for a future implementation

1. At phone and desktop sizes, river texture remains legible but never obscures objective names, squad tokens, order paths or hit areas.
2. Ink paths appear smooth at common zoom levels and do not show visibly angular joins or abrupt thickness changes.
3. A player can identify the selected command without relying only on hue.
4. Primary commands remain discoverable and reachable by touch, mouse and keyboard; no gesture-only critical action.
5. Dropdowns and generic button chrome are removed only where the replacement is clearer. Keep conventional controls where accessibility, long lists or precision make them the better choice.
6. Reduced-motion mode disables drift/draw animation without removing state feedback.

## Scope boundary

This is visual direction only. It does not change order semantics, gameplay, fog-of-war, server authority, balance, or runtime code. The four supplied Claude artifact links could not be inspected here; this study is based on the written direction and existing Ink Skirmish visual language, not a claim to reproduce those artifacts.
