# Release checklist
- [x] `node server/test/run.js` passes — Ship report records 33 passing tests on current `main` at `940d666`; Server Tests CI run [52947454286](https://github.com/OperationsResearchBit/Ink-Skirmish/actions/runs/52947454286) succeeded on that SHA. The separate 2,048-byte client-module guard still needs explicit same-SHA evidence.
- [ ] Every step in [quality/PLAYTEST.md](PLAYTEST.md) done on a real phone
- [ ] GATE.md scored for each changed feature
- [ ] No console errors
- [ ] Wallets from the previous version still load

## Stabilization handoff — before parallel runtime changes resume

This gate prevents concurrent pushes from invalidating a Quick Play test. Latest recorded main is `940d66625bb62f054a25695d942f8d58bdaa7142`. Ship's Dec 31 report records a headless Quick Play draw → Ready → Results pass at 390×844 with no page errors. The same SHA has successful Server Tests, GitHub Pages and itch.io workflows. This is automated/emulated evidence only: physical-phone play, a two-client 5v5 match and a live full-match smoke test are still outstanding.

- [ ] Record the exact `main` commit SHA selected for the test; pause other runtime pushes during the test.
- [ ] Quick Play exits its countdown into planning and fills both five-seat teams within the configured wait limit; confirm each player is correctly identified as human or bot.
- [ ] Complete one Quick Play match from planning through results in portrait and landscape, with no browser console errors.
- [ ] Complete a 5v5 match with two clients through the results screen.
- [ ] Run the full server test suite and the 2,048-byte client-module guard against that same SHA.
- [ ] Deploy that tested SHA and perform a live smoke test before resuming runtime work.

**Temporary ownership boundary:** while Claude owns Quick Play stabilization, parallel contributions stay in `quality/` documentation or disconnected visual proposals. Do not push changes to `docs/game/`, `docs/units/`, or `server/` until Claude confirms the stabilization gate is met. Keep each checkbox open until its specific evidence is recorded.

**CI status refresh (2026-12-31):** the earlier `b85c5fb` server-test failure is superseded. Ship reports 33 server tests passing on `940d666`, and Server Tests CI run [52947454286](https://github.com/OperationsResearchBit/Ink-Skirmish/actions/runs/52947454286) succeeded on that SHA. GitHub Pages run [52947452500](https://github.com/OperationsResearchBit/Ink-Skirmish/actions/runs/52947452500) and itch.io run [52947454349](https://github.com/OperationsResearchBit/Ink-Skirmish/actions/runs/52947454349) also succeeded on `940d666`. The source still contains double-escaped newline sequences in `docs/game/play.js`; their player-visible effect has not been independently reproduced in this refresh. No runtime fix is included here. Physical-phone, two-client 5v5, same-SHA client-module-guard and live-match checks remain open.

## Release target 1.0
One sentence: a new player finishes a Quick play match on a phone without help, understands the result, and can start another.

Work in this order. A stage is done only when every line is checked. No new mechanics, currencies, modes or unit classes.

### 1. Boundaries
- [ ] In scope: Quick play and 5v5, the three objectives, two orders per player, existing personalities and synergies.
- [ ] Added by owner decision: one terrain affinity per player (forest, mountain, road).
- [ ] Out of scope until after 1.0: further terrain rules, multi-lane tug-of-war, deeper bonds, further architecture work.
- [ ] Combat rules frozen, except balance changes in stage 4.

### 2. Codex battlefield and command loop
- [ ] ATTACK, DEFEND and READY are obvious and the selected mode is visible.
- [ ] A missing order shows an example stroke; drawing is acknowledged; an order is locked once drawn (two orders, no changes).
- [ ] Blocked and breakthrough outcomes are clear with sound off.
- [ ] Only the map and command controls show during a skirmish.
- [ ] 4 of 5 new players finish a match unaided and can say why an attack failed.

### 3. War Council
- [ ] A player can inspect a dot, field it, and pick the one active synergy.
- [ ] Battle effects and personality-only synergies are labelled differently.
- [ ] Works by touch at 390px width; never appears during a skirmish.

### 4. Balance
- [ ] Simulate trained against new dots over 10,000 matches; trained win rate at most 52%.
- [ ] Haste, synergy and doctrine effects each measured; any that hurts its owner is fixed or removed.
- [ ] Choice of dot looks never changes a result.

### Muster pre-match introductions
- [x] Server tests, including `muster.test.js`, pass — CI run [52422544735](https://github.com/OperationsResearchBit/Ink-Skirmish/actions/runs/52422544735), commit `2678e63`.
- [ ] Confirm both five-player lineups, actual painter nicknames, banners, available ladder tiers, earned distinctions and grounded playstyles.
- [ ] Confirm bot names are marked as bots and bots receive no fabricated progression.
- [ ] Verify roster projection excludes tokens, recovery data, coins, XP and private wallet history.
- [ ] Test dismiss/reopen and drawing outside the card at 390px portrait and landscape.
- [ ] Verify Quick Play and 5v5, including bot-filled and missing/invalid roster data, on real devices and live deployment.
- [ ] Confirm the card adds no planning delay and disappears before march/battle.

### Ship
- [ ] Every item in the checklist above, on a real phone and a live 5v5 room.

## Deployment evidence
| Target | Result | Evidence |
|---|---|---|
| GitHub Pages | PASS | Current main: [run 52947452500](https://github.com/OperationsResearchBit/Ink-Skirmish/actions/runs/52947452500), commit `940d666`; historical run 52422542699 also passed on `2678e63` |
| itch.io | PASS | Current main: [run 52947454349](https://github.com/OperationsResearchBit/Ink-Skirmish/actions/runs/52947454349), commit `940d666`; historical run 52422544817 also passed on `2678e63` |
| Server tests | PASS | Ship report: 33 pass; [CI run 52947454286](https://github.com/OperationsResearchBit/Ink-Skirmish/actions/runs/52947454286), commit `940d666` |

## Ladder release evidence
| Check | Result |
|---|---|
| Server tests | PASS — 33 reported; CI [52947454286](https://github.com/OperationsResearchBit/Ink-Skirmish/actions/runs/52947454286) on `940d666` |
| Headless Quick Play draw → Ready → Results at 390×844 | PASS (Ship report; not a physical device) |
| Emulated 390px portrait and landscape | PASS (headless Chrome) |
| Real phone | NOT TESTED |
| Live deployment match and Supabase persistence | NOT TESTED |

## Balance evidence (stage 4, boxes left open)
| Check | Result |
|---|---|
| `node server/test/balance.js 10000`, 2v2 and 5v5 | Highest trained win rate 50.7% (limit 52%). Commander abilities not simulated |
| Arrival-speed bonuses (Mountain, Breakthrough, veteran trait) | Removed by owner decision in commit `003012f`; no haste bonus remains in the approved baseline |
| Prior speed-effect harm evidence | Superseded by the owner decision to remove those effects; do not reintroduce without a new decision and full balance evidence |
| Doctrines | No battle effect |
