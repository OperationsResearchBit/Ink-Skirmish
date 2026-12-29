# Pen-control first-slice audit
Date: 2026-12-29 · main

## Verified behavior
- Pointer strokes collect coalesced touch samples; predicted points are visual-only. Short strokes restore the previous order.
- Server clamps finite points, accepts up to 200, and locks completed orders.
- Attack target is the tip; defense target is the middle.
- Route geometry determines attack approach side. Path length determines arrival order, adjusted by haste.
- Guard-line crossings can stop and wound an attacker; a defense blocks one attacker on its side.
- Charge, Sneak and Loop are recognized. Loop reverses approach side; Charge/Sneak affect fog presentation; Sneak affects veteran progression.
- Cabin rewards use walked distance along the attack path. Existing terrain affinity and bounded strategy effects run in the resolver.

## First-slice direction
Add no combat bonus. Improve legibility of existing outcomes: target, approach side, route/arrival comparison, guard crossing and fog-safe contact reports. Never reveal hidden enemy coordinates, identity, health or orders. Separate local preview from confirmed server outcomes.

## Next audit
Trace client point sampling and style classification through order payload, route preview/acknowledgment, march and battle messages. Record what is visible and what can safely be clarified. Then propose one reversible UI-only slice.

## Acceptance
Identical orders must resolve identically. Cover tip/middle targeting, three approach sides, route arrival, guard crossing, styles, fog privacy, touch and order replacement. For runtime changes, Ship Claude runs focused tests, full server suite and client-size guard. ChatGPT does not edit runtime.

## Sources
docs/game/ink.js, drill-pad.js, drill-data.js; server/lib/orders.js, rules.js, resolve.js, war.js, cabins.js, strategy/affinity.js, strategy/effects.js.

Owners: ChatGPT drafts/audits; Ship Claude runtime; Easel design and tickets.
