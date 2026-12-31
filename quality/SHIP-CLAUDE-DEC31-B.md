# Ship Claude report, Dec 31 (B)

Pushed (`main`, tip 7204e9b):

| Ticket | Result | Switch |
|---|---|---|
| EAS-040 | Easel patch applied: Ridge and Village drawings back | |
| EAS-029 | concept field on by default (owner: it works) | `?field=0` old look |
| EAS-039 | frame timing readout | `?perf=1` |

## Close (no code change)
- EAS-021: `fallback.js` already crops the source, not stretched.
- EAS-031: keep `.55`; no game code calls `FLOW.splat`.
- EAS-023: headless pass for keyboard open/close, rotate while open,
  cancelled pen (stroke is sent, as decided in EAS-038).
  Screen reader and real pen: NOT TESTED.

## Tested
- `node server/test/run.js`: 33 pass.
- Headless Chrome: Quick Play draw, Ready, result at 390x844, old and
  new field, no page errors. Planning screen at 320x568, 844x390 and
  without WebGL (before EAS-040).

## Not tested
Phone, 5v5, live server. Headless frame timings are not phone evidence.

Rollback: `git revert 7204e9b 1be3c21 92a56cf`

## Arrival speed removed (owner decision)
Mountain, Breakthrough and veteran trait speed no longer grant speed.
Mountain and Breakthrough now have no battle effect. Balance run
(10,000 matches): highest win rate 50.8% (limit 52). Commander
abilities not simulated.
