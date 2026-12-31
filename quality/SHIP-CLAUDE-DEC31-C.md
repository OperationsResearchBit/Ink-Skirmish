# Ship Claude report, Dec 31 (C)

## Fixed
- Literal `\n` on the training header and result text (`play.js`).
- CI now runs `quality/easel/test.js` (2 KB and copy guard).

## Checked (local server, headless Chrome, not a phone or live)
- 5v5 room, two browser clients, Red against Blue, both drew attack
  and defense, both reached results, no page errors.
- 844x390 Quick Play with drawn orders to results, no page errors.

## EAS-025 and EAS-026
`docs/game/fx-march.js`: squad wakes and a swirl as orders lock, march
only, own orders only, off with reduced motion or `?wake=0`. FLOW is
not touched. Frame time on a phone: NOT MEASURED (`?perf=1`).
Rollback: revert this commit.
