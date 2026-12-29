# Release checklist
- [ ] `node server/test/run.js` passes — CURRENT STATUS: FAILING locally and in CI at `b85c5fb`; `muster.test.js` contains a literal `\\n` between statements and throws `SyntaxError: Invalid or unexpected token`. The pass on `2678e63` is historical only.
- [ ] Every step in [quality/PLAYTEST.md](PLAYTEST.md) done on a real phone
- [ ] GATE.md scored for each changed feature
- [ ] No console errors
- [ ] Wallets from the previous version still load

## Stabilization handoff — before parallel runtime changes resume

This gate prevents concurrent pushes from invalidating a Quick Play test. Leave every box unchecked until evidence exists for the same commit SHA. Claude reports that on `b85c5fb`, one human and nine bots completed Quick Play through the result screen in emulated 390px portrait and landscape, with no page errors. The player marked Ready immediately without drawing orders. This is emulated evidence only: it does not satisfy the physical-phone, 5v5, or live full-match checks below.

- [ ] Record the exact `main` commit SHA selected for the test; pause other runtime pushes during the test.
- [ ] Quick Play exits its countdown into planning and fills both five-seat teams within the configured wait limit; confirm each player is correctly identified as human or bot.
- [ ] Complete one Quick Play match from planning through results in portrait and landscape, with no browser console errors.
- [ ] Complete a 5v5 match with two clients through the results screen.
- [ ] Run the full server test suite and the 2,048-byte client-module guard against that same SHA.
- [ ] Deploy that tested SHA and perform a live smoke test before resuming runtime work.

**Temporary ownership boundary:** while Claude owns Quick Play stabilization, parallel contributions stay in `quality/` documentation or disconnected visual proposals. Do not push changes to `docs/game/`, `docs/units/`, or `server/` until Claude confirms the stabilization gate is met. Keep each checkbox open until its specific evidence is recorded.

**Current observed CI blocker:** Server tests are reported failing locally and in CI on the `b85c5fb` snapshot. `server/test/muster.test.js` contains a literal escaped newline between statements and throws `SyntaxError: Invalid or unexpected token`; the suite does not complete. The earlier passing run on `2678e63` is historical evidence, not a pass for current code. Claude owns the fix and the complete rerun. The separate client-visible `\\n` text apparently coming from `play.js` also remains open.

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
| GitHub Pages | PASS | [Build and deployment run 52422542699](https://github.com/OperationsResearchBit/Ink-Skirmish/actions/runs/52422542699), commit `2678e63` |
| itch.io | PASS | [Deploy run 52422544817](https://github.com/OperationsResearchBit/Ink-Skirmish/actions/runs/52422544817), commit `2678e63` |
| Server tests | FAILING on current snapshot | Literal escaped newline in `server/test/muster.test.js`; Claude to fix and rerun. Historical PASS on [CI run 52422544735](https://github.com/OperationsResearchBit/Ink-Skirmish/actions/runs/52422544735), commit `2678e63`, does not validate current code |

## Ladder release evidence
| Check | Result |
|---|---|
| Server tests | FAILING on current snapshot `b85c5fb`; historical PASS only on CI run 52422544735 (`2678e63`) |
| Two-browser Quick play, bot match, 5v5 room (local server) | PASS |
| Emulated 390px portrait and landscape | PASS (headless Chrome) |
| Real phone | NOT TESTED |
| Live deployment match and Supabase persistence | NOT TESTED |

## Balance evidence (stage 4, boxes left open)
| Check | Result |
|---|---|
| `node server/test/balance.js 10000`, 2v2 and 5v5 | Highest trained win rate 50.7% (limit 52%). Commander abilities not simulated |
| Arrival-speed bonuses (Mountain, Breakthrough, trait speed) | Never change who takes a spot without commander abilities |
| Do they hurt their owner? | YES: with 2%, the dot is stopped (wounded, loses a rank) 36.1% vs 32.5% in 5v5, 19.8% vs 19.1% in 2v2 (100,000 random matches). Owner decision needed |
| Doctrines | No battle effect |
