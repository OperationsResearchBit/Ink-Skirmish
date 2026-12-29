# Battle Report order contrast — Claude handoff

## Verified source cause

This is a live renderer defect, not a new skin feature.

- `docs/game/card.js` sets the canvas stroke colour to the vellum fill (`#fbf8f1`) while outlining spot labels.
- It then calls `cardOrders(g,M)` without restoring the marker colour.
- `docs/game/card-orders.js` calls `cardLine` for attack paths, arrowheads and defense rings.
- `docs/game/card-line.js` deliberately inherits the current canvas `strokeStyle`; it does not choose a colour itself.

Therefore the order strokes inherit near-white vellum and disappear against the report background. The fix belongs at the order-rendering boundary.

## Narrow runtime fix

In `docs/game/card-orders.js`, set the intended marker colour inside the `battle.orders.forEach` callback before drawing either order type:

```js
g.strokeStyle = '#3a3a3a';
g.globalAlpha = ours ? 1 : .45;
```

Keep the existing alpha distinction, attack arrow geometry, defense dash pattern, order iteration, and reset of `globalAlpha`. Do not change `cardLine` globally: spot outlines and other card elements intentionally choose their own colours.

## Acceptance checks

1. Render a report with at least one attack and one defense order. Both must be visibly dark on `#fbf8f1`.
2. Render both player sides; own orders remain full opacity and opponent orders remain muted.
3. Confirm the attack arrowheads remain attached and the defense ring remains dashed.
4. Confirm spot ownership colors, spot labels, result text, and share/download behavior are unchanged.
5. Add a regression assertion around `cardOrders` that verifies it assigns the marker stroke before calling `cardLine` for each order.
6. Run the relevant report/card tests, full server suite, and the 2,048-byte client-module guard on the same SHA.

## Scope boundary

Do not hook `quality/easel/card-skin.js` into this fix. Its draft assumes helper names and order-point matching that have not yet been validated against the complete runtime path. First restore visible baseline orders; then audit the actual equipped-skin API and the data shape of `battle.orders` before adding cosmetic texture. Keep cosmetic appearance separate from order geometry and match outcomes.

This handoff describes the next runtime change; it is not itself a runtime fix or a test result.
