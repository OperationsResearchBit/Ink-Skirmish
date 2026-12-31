# TICKET EAS-029 — Concept battlefield art (P2)

**Status:** ready. Owner approved if guardrails pass; see
[gate](EAS-029-GATE.md). Preview: `field-board.html`.

- Ship it behind `?field=1`; without the switch nothing changes.
- Keep the live river (`river.js`, EAS-016). Take the rest from
  `field-art.js`: paper, bridge, compass, with `scenery-art.js`.
- `token-art.js` draws one token per dot.
- Keep the river horizontal and all spots, hitboxes and pointer mapping.
- Token is 60 canvas units wide; keep the current tap area.
- The game has no spear, bow or rider types. Call `TOKEN_ART` with no
  kind: every dot gets the helmet. Do not invent troop types.
- Banner, tabs and wakes are other tickets (030, 025).
- Test Quick Play, both fallback and WebGL, at 320x568 and sideways.
