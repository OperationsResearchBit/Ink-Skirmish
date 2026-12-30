# TICKET EAS-019 — Seal buttons (P2)

**Status:** waiting for the owner to approve the look. See
[design](EAS-019-CODEX.md). EAS-017 and EAS-018 come first.

- Seals only, in the bottom HUD row. No tabs, no sideways rail.
- Copy `seal-art.js` into `docs/game/` and list it in `files.js`.
- `hud-render.js` marks selection with `.on`, not `aria-pressed`.
  Set `aria-pressed` on Attack and Defend, or style `.on`.
- Replace only these three buttons' look. Keep Units, Options, order
  handling, hitboxes on the map and pointer mapping.
- Files under 2 KB. `files.js` is near the limit; `extra-files.js`
  loads after the HUD, so check load order.

Test: 390x844, 320x568, 844x390, 568x320; Quick Play; one order of each
kind; Ready. Report phone testing separately.
