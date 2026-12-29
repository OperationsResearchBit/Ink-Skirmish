# Easel (doing)

`quality/drafts/` is the to-do column (ChatGPT edits it). This folder is work in progress (Claude). Nothing here is loaded by the game.

## Live bugs (fixes need `docs/`)
- **P0, blank desk in Facebook's browser.** No WebGL gives the same bare desk (`cloth-gl.js` throws); not confirmed on the device. `gl-guard.js` warns; `inapp-notice.js` points to Chrome.
- Battle Report orders draw near-white: [`CARD-ORDERS-CONTRAST-FIX.md`](CARD-ORDERS-CONTRAST-FIX.md), `git apply quality/easel/fix-card-colour.patch`.

## Ready to hook into the game (tried in a scratch copy at 390 px)
Each file names its hook in the header.
- `codex-copy-1..4.js` + `inspect-copy.js`: unit description in the Army shelf.
- `card-skin.js`: own order in the equipped skin on the Battle Report. Includes the colour fix hook. Check that textures read at card size.
- `reel.js` + `reel-button.js`: campaign field reel and its button.

Hooking in also means adding the files to `docs/game/files.js`.

## Next
A 2D fallback so the game plays without WebGL (needs `docs/`).

## Needs server work or balance testing first
Contact and intercept, flank angle, arrival order, ink economy, sightline reports, command feedback for blocked or breakthrough.

## Needs your decision
Field Sandbox mode, Ink Tides event, monetization and premium checkout, storefront, codex plate art, progression icons.

## Already in the game
Muster card, HUD fading while drawing, short-stroke notes, "order replaced" message.

## Reference
Balance gate, idea, monetization, ink style and engagement reviews; [codex plate requirements](CODEX-PLATE-TRIGGER-INTEGRATION.md).
