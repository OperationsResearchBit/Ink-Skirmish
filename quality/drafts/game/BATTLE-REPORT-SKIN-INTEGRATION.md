# Battle Report cosmetic-skin integration handoff

**Status:** source-grounded implementation proposal; no runtime files changed and no feature is integrated.

## What the current source actually supports

- `docs/game/card.js` builds the existing 1080×1080 opt-in PNG from the transient result state. Keep this generator; do not create a second report pipeline.
- `docs/game/card-orders.js` currently draws every order in neutral gray. It has each resolved order, the player's `side`, the spot index, and own attack points when present.
- `docs/skins/skins.js` exposes `Skins.line(ctx, points, skin, width)`. It draws using the caller's current stroke color, alpha, width and dash pattern. The skin implementations are render-only.
- `Banner.skin()` is the current player's equipped line skin. The share card is generated from the current result screen, so it can use that value without adding persistence or a new data contract.
- The card intentionally simplifies the opponent's attack path. Preserve that privacy boundary.

## Narrow first integration

Claude should make this one focused change only after reviewing this handoff:

1. In `card-orders.js`, preserve the existing neutral representation for opponent orders.
2. For the player's own attack path, use the existing `Skins.line` renderer with `Banner.skin()`, retaining the current team color and width. Keep the arrowhead as a separate, solid directional mark so textured skins cannot obscure direction.
3. For the player's own defense ring, preserve the existing dashed pattern while applying the same equipped skin. Restore canvas dash, alpha, width, stroke and fill state after each order; do not leak state into later card elements.
4. Do not invent an opponent skin field. Do not expose the opponent's full attack points.
5. Leave card dimensions, title, score, objective outcome, map geometry, share/download behavior and all server payloads unchanged.

If the exact runtime context does not make `Banner.skin()` available to the card module, stop and report the actual load order/contract rather than adding a new global or duplicating skin selection.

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

The disconnected study at `drafts/sandbox/battle-report-skins/demo.html` is an art-direction comparison, not a faithful execution of the live Canvas skin renderer. It is useful for discussing hierarchy only. Before runtime integration, replace or supplement it with a browser preview that draws the four actual skin algorithms over identical attack and defense paths, with the neutral opponent treatment shown alongside.

## Ownership

Claude owns `docs/` and performs runtime integration. This handoff authorizes a narrow source review and proposed implementation, not a broad redesign. Keep all gameplay, order serialization, combat resolution, hidden information and monetization untouched.
