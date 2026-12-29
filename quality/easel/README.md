# Easel (doing)

`quality/drafts/` is the to-do column (ChatGPT edits it). This folder is work in progress (Claude). Nothing here is loaded by the game.

## Bug in the live game (needs a change in `docs/`)
- Battle Report orders draw near-white. Root cause and exact Claude handoff: [`CARD-ORDERS-CONTRAST-FIX.md`](CARD-ORDERS-CONTRAST-FIX.md). Restore the marker colour per order before adding equipped-skin rendering. Patch: `git apply quality/easel/fix-card-colour.patch`.

## Ready to hook into the game (tried in a scratch copy at 390 px)
Each file names its hook in the header.
- `codex-copy-1..4.js` + `inspect-copy.js`: unit description in the Army shelf.
- `card-skin.js`: own order in the equipped skin on the Battle Report. Includes the colour fix hook. Check that textures read at card size.
- `reel.js` + `reel-button.js`: campaign field reel and its button.

Hooking in also means adding the files to `docs/game/files.js`.

## Next
Compare `reel.js` with the new `drafts/game/reel.js` and `CAMPAIGN-FIELD-REEL-INTEGRATION.md`.

## Needs server work or balance testing first
Contact and intercept, flank angle, arrival order, ink economy, sightline reports, command feedback for blocked or breakthrough.

## Needs your decision
Field Sandbox mode, Ink Tides event, monetization and premium checkout, storefront, codex plate art, progression icons.

## Already in the game
Muster card, HUD fading while drawing, short-stroke notes, "order replaced" message.

## Reference or tools
Balance gate, industry ideas, monetization and ink style audits, personality engagement review.

## Codex plate proposal
- Source-checked integration requirements: [`CODEX-PLATE-TRIGGER-INTEGRATION.md`](CODEX-PLATE-TRIGGER-INTEGRATION.md). Existing `codex.js` is battlefield styling, and `#how` already launches the interactive tutor. Do not add the trigger until the dialog API, image optimization, active-drawing guard, and mobile placement are implemented and tested.
