# Pen-control audit — first production slice
Date: 2026-12-29
Branch: main

## Verified live rules
- Client strokes are pointer-driven; coalesced touch samples are collected, predicted points stay visual-only, and a valid stroke is sent as an order. Short strokes restore the prior order.
- Server accepts up to 200 finite points, clamps them to the board and locks completed orders.
- Attack target is the tip; defense target is the middle.
- Attack approach side is derived from route geometry. Drawn path length determines arrival order; existing haste adjusts pace.
- Guard-line crossings can stop and wound an attacker. A defense blocks one attacker on its side.
- Charge, Sneak and Loop are recognized attack styles. Loop reverses approach side; Charge/Sneak change fog presentation and Sneak affects veteran progression.
- Cabin collection uses walked distance along the actual attack path. Hill/forest/road affinity and bounded veteran/personality effects are applied in the existing resolver.

## First slice recommendation
Do not add a new combat bonus. First make route consequences legible using existing authoritative outcomes: selected target, approach side, route/arrival comparison, guard crossing, and the available fog/contact report. Never show hidden enemy coordinates, identity, health or orders. Keep preview feedback distinct from confirmed server outcomes.

## Next source audit
Trace the remaining client chain: point sampling and style classification → order payload → route preview/acknowledgment → march and battle messages. Identify which facts are already shown, which are missing, and which can be communicated without changing resolution. Then propose one reversible UI slice with a controlled test.

## Acceptance
Same orders must resolve identically before/after the UI slice. Test attack tip/defense middle, left-centre-right approach, short-vs-long route arrival, one guard crossing, Charge/Sneak/Loop recognition, fog privacy, touch input and existing order replacement. Run focused tests, full server suite and client-size guard for any runtime change. ChatGPT does not edit runtime.

## Source files checked
docs/game/ink.js; docs/game/drill-pad.js; docs/game/drill-data.js; server/lib/orders.js; server/lib/rules.js; server/lib/resolve.js; server/lib/war.js; server/lib/cabins.js; server/lib/strategy/affinity.js; server/lib/strategy/effects.js.

Ownership: ChatGPT drafts/audits; Ship Claude implements and tests runtime; Easel owns visual design and its tickets.
