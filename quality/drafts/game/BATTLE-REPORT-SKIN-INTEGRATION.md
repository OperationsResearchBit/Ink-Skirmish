# Battle Report cosmetic-skin integration handoff

**Status:** source-grounded implementation proposal; no runtime files changed and no feature is integrated.

## What the current source actually supports

- `docs/game/card.js` builds the existing 1080×1080 opt-in PNG from the transient result state. Keep this generator; do not create a second report pipeline.
- `docs/game/card-orders.js` currently draws every order in neutral gray. It has each resolved order, the player's `side`, the spot index, and own attack points when present.
- `docs/skins/skins.js` exposes `Skins.line(ctx, points, skin, width)`. It draws using the caller's current stroke color, alpha, width and dash pattern. The skin implementations are render-only.
- `docs/banner/banner.js` exposes `window.Banner.skin()` as the current equipped skin index.
- `docs/game/files.js` loads `skins.js` and the Crayon/Pencil/Powder renderer files first, then the Banner modules (including `banner.js`), then game modules (`card-line.js`, `card-orders.js`, `card.js`, `card-share.js`). `Banner.skin()` and `Skins.line()` are therefore in place before the card code executes.
- `docs/game/card-line.js` turns paths into subdivided, two-pass marker strokes. Keep it for the arrowhead and for unchanged generic opponent marks; do not use it as the equipped-skin renderer for the player's own path.
- The card intentionally simplifies the opponent's attack path. Preserve that privacy boundary.

## Narrow first integration

Claude should make this one focused change only after reviewing this handoff:

1. In `card.js`, pass its existing `col` palette into `cardOrders` (or otherwise reuse the same two values, `#d92d20` and `#2f5bea`; do not create a second, inconsistent palette).
2. In `card-orders.js`, preserve the existing neutral-gray representation and `0.45` opacity for opponent orders. Keep their generic HQ-to-objective attack route; never draw their full points.
3. For the player's own attack path, set the existing team color and call `Skins.line(g,path,Banner.skin(),6)`. Keep the arrowhead as a separate solid directional mark via `cardLine`, with the same team color and width, so texture cannot obscure direction.
4. For the player's own defense ring, retain the existing `[4,22]` dash pattern and width `10`, then call `Skins.line` on the existing `ringPts(...)` geometry with `Banner.skin()`. Pencil and Powder already account for the current dash; keep that cue.
5. Wrap each equipped-skin draw in `g.save()` / `g.restore()`. The skin renderers may change canvas fill style and dash state; restoring only alpha/width is not sufficient to contain all state. Keep the attack arrowhead in the same saved team-color context.
6. Do not add an opponent skin field or expose opponent full attack points.
7. Leave card dimensions, title, score, objective outcome, map geometry, share/download behavior and all server payloads unchanged.

Source load-order verification is complete on the audited `main`: `docs/game/files.js` loads the skin renderers and Banner API before the card files. No new global, persistence, or load-order change is needed.

## Invariants and test cases

- The same resolved match must have identical outcome, spot count, order coordinates and objective marks with every equipped skin.
- Attack remains solid and directional; defense remains dashed/ring-shaped.
- Team color and own/opponent distinction remain clear without relying on texture or hue alone.
- Opponent full attack geometry remains absent.
- No new stored match history, analytics, wallet, entitlement, payment, network request or automatic sharing.
- Existing share-sheet and PNG-download fallback remain unchanged.
- Exercise all four current skins (Ink, Crayon, Pencil, Powder), both player sides, attack and defense, and a mixed-order card.
- Inspect a 390px preview and the full 1080px export; verify Pencil/Powder do not break the defense dash cue and Crayon does not blur the arrowhead.
- Run the existing full test suite and the client-module byte-size guard on the same SHA. Record results; do not infer physical-phone verification from a browser preview.

## Visual review status

The disconnected studies at `drafts/sandbox/battle-report-skins/demo.html` and `skin-comparison.html` are art-direction comparisons, not faithful executions of the live Canvas skin renderer. They are useful for discussing hierarchy only. A final visual QA should render the four actual skin algorithms from `docs/skins/` over identical attack and defense paths, with the neutral opponent treatment alongside; do not represent either approximation as pixel-faithful.

## Ownership

Claude owns `docs/` and performs runtime integration. This handoff authorizes a narrow source review and proposed implementation, not a broad redesign. Keep all gameplay, order serialization, combat resolution, hidden information and monetization untouched.


## Latest CI observation

On audited main SHA `8b4192f3a1092e402e8c5e1ad480138d286569e9`, GitHub Actions reported the Server tests workflow successful. The itch.io deploy workflow's first attempt failed at upload with the remote message that the HTML5 channel's previous build was still processing; its deploy job was re-queued once for retry. This is an external publishing-channel contention result, not evidence of a game test failure. Record the retry's final conclusion separately; do not claim deployment until it completes successfully.
