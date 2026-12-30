# Easel review: EAS-022 and EAS-033 (Dec 30, 2026)

Source review of ee8db76, 114c5e6 and Ship's report
(`quality/SHIP-CLAUDE-EAS-015-024.md`, e94dfa1). Easel ran the server suite
and client module guard; no browser run.

## EAS-022 watercolor wash — built; screen review open
- `docs/game/pixi-wash-texture.js` is the easel prototype copied byte for byte
  (1,990 B); `extra-files.js` loads it first. `pixi-wash.js` (1,754 B) keeps
  the `?pixi=1` gate, adds a 660x500 canvas texture with a Pixi sprite
  (`pointer-events:none`, multiply blend), an 80 ms redraw limit and a
  try/catch fail-closed path. Static, uses only the public front line.
- Ship: default off and blocked Pixi stay unchanged. Note: "It tints result
  cards slightly." Easel's ticket asks that result plaques stay readable.
  Decision: hide the wash in `done`, or accept the tint after a screen check.
- Open: phone, 5v5, real reduced-motion setting, screen check in all states.

## EAS-033 dot reports respect Sneak — built; review open
- `near.js` now takes terrain and uses the same silence rule as `war.js`:
  Sneak is never heard; forest cover hides unless the team has forest
  affinity. `resolve.js` passes `r.terrain`. No request is raised without a
  report. Tests added to `near.test.js`; no other rule changes.
- Source matches the ticket. Needs a live check that a Sneak or forest attack
  stays silent in the game, and a Render deploy.
