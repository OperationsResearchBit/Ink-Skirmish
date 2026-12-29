# Ink style and Battle Report source audit

**Status:** source audit complete; no runtime renderer, match-history, wallet, or sharing changes made.

## 1. Existing ink styles and their actual role

Current line skin catalogue in `docs/skins/skins.js` is:

- `Ink` (index 0): plain baseline line.
- `Crayon` (index 1): multiple uneven wax-like passes.
- `Pencil` (index 2): thin hatched passes; preserves the dashed defense cue.
- `Powder` (index 3): scattered grain marks; respects the dash pattern.

The banner catalogue in `docs/banner/data.js` uses the same `SKN` list and persists a selected skin. `docs/banner/pane-chips.js` equips or buys the selected skin using the existing server-validated cosmetic shop. `docs/banner/wallet.js` restores the server-owned banner skin. Thus these are already cosmetic line appearances, not new gameplay ink classes.

Rendering path:
- `docs/game/strokes.js` calls `paintStroke` with the selected local skin for the player's own orders and the received skin for teammate orders.
- `server/lib/orders.js` stores authoritative order geometry and tactical style, but does not store cosmetic skin in the order object. It broadcasts the player's banner skin separately in a same-team `stroke` presentation message.
- `docs/skins/skins.js` documents the invariant that skin drawing inherits current team color, line width, alpha and dash. Crayon, Pencil and Powder are intended to preserve attack/defense distinction.

Important naming distinction:
- Cosmetic line skin: Ink / Crayon / Pencil / Powder.
- Tactical attack order style: charge / sneak / loop (server-side order style).
Do not merge these concepts or make cosmetic skin affect tactical style.

## 2. Existing Battle Report / share card

A share-card feature already exists:
- `docs/game/card.js` builds a 1080×1080 PNG canvas from the current result data.
- `docs/game/card-orders.js` draws attack arrows and dashed defense rings.
- `docs/game/card-share.js` invokes the native share sheet when supported, otherwise downloads the PNG.
- `docs/game/msgs.js` stores the server's end result in transient `gain` and merges the public wallet update. The share card reads `battle`, `gain`, `side`, and `SPOTS` while the result screen is active.

Verified facts used by the current card include the result title, spot count, HQ/map, objective outcomes and order illustrations. It is explicit user action (Share button), not an automatic upload or public post.

Privacy boundary already visible in code:
- The card draws the player's own full attack points only when `ours && o.pts`.
- Enemy attacks are represented as generic HQ-to-objective paths, not their full private drawn geometry.
- Defense is represented as an objective ring.
- No wallet recovery code, token, private wallet history or pre-resolution hidden order is added to the card.

## 3. Gaps and safe next improvements

1. The share card currently renders orders in a neutral gray marker style; it does not preserve the player's selected Ink / Crayon / Pencil / Powder line skin.
2. The share card is already a useful Battle Report foundation. Do not build a second card generator or durable match-history database just to add cosmetic appearance.
3. If preserving the player's skin is considered, reuse the existing `Skins.line` renderer only if the card's geometry, team-color semantics, solid-attack / dashed-defense distinction and 1080px output remain clear. Keep enemy private paths hidden.
4. Keep export opt-in. Never auto-share, auto-upload, expose recovery credentials, or add opponent personal details.
5. Only use match facts present in the current resolved result payload. Do not claim historical replay, complete match transcript, or remote history.
6. A cosmetic must never change order geometry, semantic width, hitbox, timing, range, damage, guard, contact, target acquisition, order priority, hidden information or match outcome.

## 4. Recommended next step

A small disconnected visual experiment: render the existing share card with the player's selected cosmetic line skin while preserving the current neutral opponent representation and existing privacy rules. Compare readability at phone-size preview and ensure attack/defense semantics remain obvious without color alone. Do not integrate it into the runtime until the preview passes visual and privacy review.

## Acceptance checks

- The card remains generated only from current resolved match data.
- Own stroke appearance may reflect the equipped cosmetic; enemy full geometry remains absent.
- Team color and attack-solid / defense-dashed distinction remain legible.
- Existing result title, spot count, outcome and share/download fallback remain unchanged.
- No new stored match history, analytics upload, payment, wallet or server dependency.
- Cosmetic rendering cannot change simulation inputs or outcomes.
