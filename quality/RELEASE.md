# Release checklist
- [x] `node server/test/run.js` passes — GitHub Actions run [52416083372](https://github.com/OperationsResearchBit/Ink-Skirmish/actions/runs/52416083372), commit `92c497e`
- [ ] Every step in [quality/PLAYTEST.md](PLAYTEST.md) done on a real phone
- [ ] GATE.md scored for each changed feature
- [ ] No console errors
- [ ] Wallets from the previous version still load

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
- [x] `node server/test/run.js` passes, including `muster.test.js` — CI run [52416083372](https://github.com/OperationsResearchBit/Ink-Skirmish/actions/runs/52416083372).
- [ ] Confirm both five-player lineups, actual painter nicknames, banners, available ladder tiers, earned distinctions and grounded playstyles.
- [ ] Confirm bot names are marked as bots and bots receive no fabricated progression.
- [ ] Verify roster projection excludes tokens, recovery data, coins, XP and private wallet history.
- [ ] Test dismiss/reopen and drawing outside the card at 390px portrait and landscape.
- [ ] Verify Quick Play and 5v5, including bot-filled and missing/invalid roster data, on real devices and live deployment.
- [ ] Confirm the card adds no planning delay and disappears before march/battle.

### Ship
- [ ] Every item in the checklist above, on a real phone and a live 5v5 room.

## Ladder release evidence
| Check | Result |
|---|---|
| Server tests | PASS — CI run 52416083372 on `92c497e` |
| Two-browser Quick play, bot match, 5v5 room (local server) | PASS |
| Emulated 390px portrait and landscape | PASS (headless Chrome) |
| Real phone | NOT TESTED |
| Live deployment match and Supabase persistence | NOT TESTED |
