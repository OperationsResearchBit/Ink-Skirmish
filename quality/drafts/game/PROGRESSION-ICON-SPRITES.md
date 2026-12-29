# Progression icon sprites — audit and handoff

**Status:** disconnected visual prototype; not loaded by the game.

## Existing live visuals found on current main

- **Coins:** `docs/game/dk.js` draws two small coin ellipses in the top-left currency pill. `docs/game/render.js` supplies the wallet balance. Match rewards are separately painted in `docs/game/b1.js`.
- **Painter XP:** `docs/game/dk.js` draws a level card and XP progress bar. `docs/units/tiers.js` maps XP to Sketch, Ink line, Ink wash and Masterpiece.
- **Competitive ladder:** `docs/game/rank.js` currently presents ladder rating as text in the non-5v5 lobby. `docs/game/render.js` also shows painter tier text; these are distinct systems and should remain distinct.
- **Awards:** six earned achievements are described in the README and implemented through the wallet/achievement system; they do not have a unified visible icon family in the inspected UI.
- **Veteran squad status:** `docs/units/disk.js` renders painter-tier appearance, while `docs/game/bo.js` and battle rendering can show veteran squad marks. This is not the same as painter XP or ladder rank.

## Prototype

`sprites.svg` contains five matching vector marks: coin, ladder, painter XP, award and veteran. `demo.html` previews them on parchment.

## Integration guidance

1. Keep coin, painter XP and competitive ladder visually distinct; do not use the word “level” for competitive rating.
2. Use the coin mark only beside earned-currency balances, prices and reward amounts.
3. Use the ladder mark only with server-calculated rating/tier; never imply coins or XP buy rating.
4. Use the painter XP mark beside XP progress and cosmetic painter tiers.
5. Achievement and veteran marks must communicate earned status, not purchasable strength.
6. All marks are presentation-only. No rank, veteran, achievement or cosmetic icon may change movement, capture strength, order resolution or matchmaking.
7. Before runtime integration, check small-size legibility at 16–24px, red/blue team contrast, 390px portrait and landscape, and reduced-motion settings. Do not replace the existing canvas coin drawing until the new symbol has been checked in context.

## Acceptance

- Five icons remain recognizable at 16px and 24px.
- Coin, ladder and XP are distinguishable without color.
- Existing reward amounts and ladder/XP calculations remain authoritative.
- No wallet, server, match or combat code changes.
- Real-device checks remain open until physically tested.
