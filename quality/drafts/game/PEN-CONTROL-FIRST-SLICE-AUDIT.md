# Pen-control first-slice audit
Date: 2026-12-29 · Branch: main

## Verified live behavior
- Pointer strokes collect coalesced touch samples; predicted points are visual-only. Short strokes restore the previous order.
- Server clamps finite points, accepts up to 200, and locks completed orders.
- Attack target is the tip; defense target is the middle.
- Route geometry determines attack approach side. Path length determines arrival order, adjusted by existing haste.
- Guard-line crossings can stop and wound an attacker; a defense blocks one attacker on its side.
- Charge, Sneak and Loop are recognized attack styles. Loop reverses approach side; Charge/Sneak affect fog presentation; Sneak affects veteran progression.
- Cabin rewards use walked distance along the attack path. Existing terrain affinity and bounded strategy effects run in the resolver.

## First-slice direction
Add no combat bonus. First improve legibility of existing outcomes: target, approach side, route/arrival comparison, guard crossing and fog-safe contact reports. Never reveal hidden enemy coordinates, identity, health or orders. Separate local preview from confirmed server outcomes.

## Next audit
Trace client point sampling and style classification through order payload, route preview/acknowledgment, march and battle messages. Record what is already visible and what can safely be clarified. Then propose one reversible UI-only slice.

## Acceptance
Resolution must be identical for identical orders. Cover target tip/middle, three approach sides, route arrival order, guard crossing, three styles, fog privacy, touch input and order replacement. For any runtime change, Ship Claude runs focused tests, full server suite and client-size guard. ChatGPT does not edit runtime.

## Sources checked
docs/game/ink.js, drill-pad.js, drill-data.js; server/lib/orders.js, rules.js, resolve.js, war.js, cabins.js, strategy/affinity.js and strategy/effects.js.

Owners: ChatGPT drafts/audits; Ship Claude implements/tests runtime; Easel owns visual design and tickets.
