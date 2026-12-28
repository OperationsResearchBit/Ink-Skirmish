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
