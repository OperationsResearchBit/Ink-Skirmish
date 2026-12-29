# Easel (doing)

`quality/drafts/` is the coordination/design to-do column. `quality/easel/` is the visual-design workspace. **Current visual-design owner: ChatGPT, temporarily, by user instruction, until the user assigns a replacement Easel AI.**

Ship Claude continues to own runtime implementation and tests. Nothing in this folder is loaded by the game unless Ship Claude explicitly hooks approved assets into `docs/game/files.js`.

## Current Campaign design work
- [Eight Campaign chapter boards](campaign-eight-chapter-boards.html): responsive visual map boards for the approved story order; 32 proposed objective spots, coordinates, chapter hooks and difficulty targets.
- [Ship Claude handoff](CAMPAIGN-BOARDS-SHIP-CLAUDE-HANDOFF.md): source constraints, objective spacing check, save/progression decision and next technical tasks.
- [Mission balance proposals](CAMPAIGN-MISSION-BALANCE-PROPOSALS.md): candidate player budgets, rival arrays, scout modes, perfect-play examples and exhaustive resolver-model counts for all eight chapters.
- Design-only status: no Campaign runtime records, save keys, art assets or UI have been changed.

When the user assigns a new Easel AI, hand over this workspace and stop making changes to Easel-owned design files.


## Live bugs (fixes need `docs/`)
- **P0, blank desk in Facebook's browser.** No WebGL gives the same bare desk (`cloth-gl.js` throws); not confirmed on the device. `gl-shim.js` draws in 2D instead (load before `cloth-gl`; a match draws and takes orders with WebGL off); `gl-guard.js` warns if drawing still fails; `inapp-notice.js` points to Chrome.
- Battle Report orders draw near-white: [`CARD-ORDERS-CONTRAST-FIX.md`](CARD-ORDERS-CONTRAST-FIX.md), `git apply quality/easel/fix-card-colour.patch`.

## Ready to hook into the game (tried in a scratch copy at 390 px)
Each file names its hook in the header.
- `codex-copy-1..4.js` + `inspect-copy.js`: unit description in the Army shelf.
- `card-skin.js`: own order in the equipped skin on the Battle Report. Includes the colour fix hook. Check that textures read at card size.
- `reel.js` + `reel-button.js`: campaign field reel and its button.

Hooking in also means adding the files to `docs/game/files.js`.

## Next
Owner OK to hook `gl-shim.js` and the notices into `docs/`, then a phone test in Facebook.

## Needs server work or balance testing first
Contact and intercept, flank angle, arrival order, ink economy, sightline reports, command feedback for blocked or breakthrough.

## Needs your decision
Field Sandbox mode, Ink Tides event, monetization and premium checkout, storefront, codex plate art, progression icons.

## Already in the game
Muster card, HUD fading while drawing, short-stroke notes, "order replaced" message.

## Reference
Balance gate, idea, monetization, ink style and engagement reviews; [codex plate requirements](CODEX-PLATE-TRIGGER-INTEGRATION.md).
