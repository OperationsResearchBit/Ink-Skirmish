# TICKET EAS-029 — Concept battlefield art (P2)

**Status:** owner to approve the look. Preview: `field-board.html`.

- `field-art.js` paints the 660x500 field: paper, river on the game's
  RIVER path, bridge, compass. `token-art.js` draws one token per dot.
- Keep the river horizontal and all spots, hitboxes and pointer mapping.
- Token is 60 canvas units wide; keep the current tap area.
- Map each dot type to a figure; extra types need new figures.
- Banner, tabs and wakes are other tickets (030, 025).
- Test Quick Play, both fallback and WebGL, at 320x568 and sideways.
