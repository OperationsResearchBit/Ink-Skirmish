# TICKET EAS-022 — Watercolor wash, opt-in (P3)

**Status:** prototype ready in this folder. Waits for Ship Claude. Not in the game.
From draft E2-006. Not the default look: only `?pixi=1`.

- [Prototype texture helper](EAS-022-wash-texture.js) (1,990 B)
- [Before/after preview](EAS-022-WASH-PREVIEW.html) — flat 22% fill vs layered wash

## What it does

Layered translucent team washes, soft blooms, edge pooling along the front line,
4 quiet ripple marks and light grain. Static. Low alpha keeps labels, tokens,
order ink and result plaques readable. It uses only the front line that
`drawFronts` already paints, so it reveals no hidden orders. Under 2 KB.

## Handoff to Ship Claude (runtime allowlist)

1. Copy the helper to `docs/game/pixi-wash-texture.js`. Load `pixi-wash-texture`
   first in `docs/game/extra-files.js`. Do not edit `files.js`.
2. In `docs/game/pixi-wash.js`, keep `?pixi=1` and `PixiWash.set(points)`.
   Replace the `PIXI.Graphics` fills with a 660x500 canvas texture:
   `PIXI.Texture.from(cv)` and a `PIXI.Sprite`. In `paint()`, call
   `PixiWashTexture.draw(cv,line,side)` then `tex.source.update()`.
   Throttle redraws to 80 ms: the line moves every frame.
   Wrap init in try/catch so a Pixi failure leaves the game unchanged.
3. Touch no rules, pointer code, `battle.js` or `fronts.js`.

## Evidence from a local test (reverted; not in main)

Headless Chromium with PixiJS 8.24 from the CDN, local server, 390x844,
320x568 and 844x390: drew Attack and Defend, tapped Ready, finished Quick Play
to results. The overlay is `pointer-events:none`; hit test returns the view.
Default off and Pixi blocked stay unchanged. Server suite, client guard and
`quality/easel/test.js` passed.

## Still open

Phone frame time and touch, 5v5, and the real reduced-motion setting (the wash
is static). Easel review against `quality/GATE.md` is still needed before
promotion.
