# Campaign balance tests — proposal

**Status:** Proposal for Ship Claude. Candidate values are not approved production data.

Run a pure test against the production resolver in `docs/game/camp-res.js`, not a rewritten formula. `campResolve` reads `campSave`, writes `inkCamp`, and sets `info.textContent`. Stub those, and stub `Sound`, so the test does not touch a real save.

For each chapter, use the candidate pools, `ea`, `ed` and objective order in `CAMPAIGN-MISSION-BALANCE-PROPOSALS.md`.

1. Check `ea.length === ed.length === sp.length`.
2. Enumerate every integer split of the Attack pool and every integer split of the Defend pool. An objective may receive both.
3. Compare legal allocations, wins, ties, losses, and 1★/2★/3★ counts with the published table.
4. Replay each perfect-play example and compare captures and stars.
5. Report chapters where a win is impossible, where every allocation wins, or where three stars cannot be reached. Chapters I and II are expected to cap at two stars.
6. Do not change the capture rule or star formula to meet a difficulty target.

Expected candidate counts:

| Ch | Legal | Win | Tie | Loss | 1★ | 2★ | 3★ |
|---|---:|---:|---:|---:|---:|---:|---:|
| I | 9 | 3 | 6 | 0 | 0 | 3 | 0 |
| II | 16 | 4 | 12 | 0 | 0 | 4 | 0 |
| III | 40 | 19 | 21 | 0 | 9 | 7 | 3 |
| IV | 100 | 28 | 51 | 21 | 18 | 7 | 3 |
| V | 100 | 37 | 63 | 0 | 27 | 7 | 3 |
| VI | 700 | 420 | 231 | 49 | 301 | 91 | 28 |
| VII | 700 | 325 | 291 | 84 | 266 | 36 | 23 |
| VIII | 2450 | 916 | 1010 | 524 | 714 | 148 | 54 |

These counts were not rerun against production JavaScript in this review. Report exact mismatches.
