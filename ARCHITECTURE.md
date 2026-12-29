# Ink Skirmish architecture (draft)

_Codebase organization and modularization mission: one separation at a time, no gameplay changes._

| System | Owns | Files today | Put future changes in |
|---|---|---|---|
| Strategy | Personalities, stats, veterans, learning, synergies, links, rosters, upgrades | `server/lib/dots.js`, `link.js`, `war.js` (squad history), `shop.js`; `docs/units/squad.js`, `tiers.js` | `server/lib/strategy/` |
| Gameplay | Orders, movement, combat, objectives, resolution, rooms | `server/lib/rules.js`, `orders.js`, `resolve.js`, `match.js`, `finish.js`, `conn.js`, `quick.js`, `room5.js` | `server/lib/` |
| Maps | Layout, terrain, objectives | `server/lib/config.js` (SPOTS, HQ, ROADS), `cabins.js`, `war.js` (terrain); `docs/game/state.js`, `woodland-board.js` | `server/lib/config.js` |
| Presentation | Art, dots, ink, terrain drawing, effects, sound | `docs/game/battle.js`, `trails.js`, `fronts.js`, `codex.js`; `docs/units/runner.js`, `disk.js`; `docs/sound/` | `docs/` |
| UI | War Council, roster, menus, battle controls | `docs/game/dots.js`, `tap.js`, `hud.js`, `menus.js`; `docs/units/army.js`, `builder.js`; `docs/banner/` | `docs/` |

## Known overlaps
- Objective positions are written in `server/lib/config.js` and `docs/game/state.js`.
- `server/resolve.js` and `server/rules.js` cannot load (they require a missing `./config`), so they look like leftovers. Left alone.
- `server/bots.js` (gameplay) sits outside `lib/`.
- `war.js` mixes fog, terrain and squad history.

## Rules for changes
- Each new or substantially edited source file starts with a header: `/* System: <name>. <responsibility> */`
- Strategy code does not import maps or drawing code.
- No build step. GitHub Pages serves `docs/` as it is.
- Keep source files under 2 KB. Check now and then and split larger ones, keeping behavior unchanged. Refactors are committed without asking. Exempt: everything in `server/`, and the README and architecture `.md` files.

## Unit mastery and meta cycle

Unit mastery is a **per-unit specialization loop**, not a player-wide level ladder and not a raw-stat upgrade track.

### Mastery loop
1. **Field a unit.** XP and mastery belong to the individual unit identity, not merely to the player's account or the generic attacker/defender slot.
2. **Reach a mastery milestone.** At the defined milestones, present three eligible Codex Draft cards.
3. **Choose one specialization.** A choice is persistent and changes how that unit approaches a situation; it does not increase base damage, health, or universal speed.
4. **Field and learn.** Match results and observed situations build that unit's mastery history. The player may change the equipped specialization between matches in Army Customization.
5. **Review and counter-pick.** Opponents can recognize likely specializations and answer them with terrain, positioning, links, or a different unit. The meta therefore changes through counterplay rather than escalating numbers.

### Meta-cycle rules
- **Horizontal power:** every card needs a meaningful upside, a real opportunity cost, and a clear condition. A card that is simply better in all situations is invalid.
- **Counterplay is visible:** describe trigger, benefit, drawback, and counter in the Codex. Do not hide an unconditional combat multiplier behind rarity or stars.
- **Rarity is presentation, not power:** Silver/Bronze, Cobalt, and Gold-Leaf may distinguish mastery tiers and art, but tier must not imply a larger numerical bonus.
- **Three-card draft:** offer three distinct, eligible options; avoid duplicates and avoid presenting a card whose trigger is impossible on the current ruleset.
- **One source of truth:** card definitions and effect validation live in server strategy code. Client UI only renders offers and submits a choice. The server validates ownership, mastery milestone, eligibility, and persistence.
- **No speculative effects:** Ridge/Village/Bridge, stroke cornering, movement, and squad-link effects are not available merely because a card describes them. A card can ship only after its trigger and counterplay exist in authoritative match resolution and have tests.
- **No economy shortcut:** coins, purchases, cosmetics, and account XP cannot buy mastery choices or skip unit-specific milestones.
- **Preserve current balance ceilings:** do not silently add to existing affinity, veteran temper, or synergy effects. Evaluate the combined interaction before enabling any new combat effect.

### Current implementation boundary
The current wallet tracks player XP and the server strategy tracks veteran traits, doctrine, bonds, and synergies. The client Army menu selects attack/defense units; it does not yet provide a complete per-unit mastery ledger or persisted Codex Draft choices. Those are prerequisites for the full mastery loop. The art team's three-card UI is a visual proposal, not an implemented gameplay feature. Do not attach a client-only `equippedSkill` field and claim it is saved or authoritative.

### Acceptance tests before enabling mastery cards
- XP for one unit cannot unlock a different unit's mastery.
- A match grants mastery at most once per eligible unit, including reconnect/replay paths.
- Draft offers are deterministic for a stored offer and contain three distinct valid cards.
- A stale, duplicated, locked, or forged choice is rejected server-side.
- Equipped choices survive save/load and are visible in the player's Army menu.
- Every card has a tested trigger, drawback, counterplay, and no universal stat inflation.
- Simulations measure matchups across terrain, unit choices, and counter-picks; no card dominates across all contexts.
