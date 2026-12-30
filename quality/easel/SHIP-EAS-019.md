# TICKET EAS-019 — Seal buttons (P2)

**Status:** ready after 018. Owner approved if guardrails pass; see
[gate](EAS-019-GATE.md). Not done until device checks are marked.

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

Owner may change the look: [concept compare](EAS-019-CONCEPT-DIFF.md).
