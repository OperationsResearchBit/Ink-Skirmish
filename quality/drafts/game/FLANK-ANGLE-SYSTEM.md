# Flank-angle system — research proposal

**Status:** prototype only; not a combat rule. Do not port before release-freeze review and balance evidence.

## Geometry contract
Use the final **60 world-pixels of travelled path**, not a fixed point count. Walk backward along segments and interpolate the window start. The attack vector is the normalized chord from that start point to the endpoint: net approach direction across the full window, not just the final pointer segment. Define defender facing as a normalized world-space vector, using the same coordinate convention. Frontal is 0°; rear is 180°. Missing/degenerate paths or facing produce no bonus.

## Candidate bands (test values, not approved tuning)
| Angle | Candidate |
|---|---|
| 0–65° | frontal; 0 |
| 65–125° | side; test 0%, 10%, 20% defense bypass |
| 125–180° | rear; test 0%, 15%, 25% bypass |

Gemini's 20%/35% proposal is not adopted: 35% is a large swing and its sample's angle semantics/thresholds need validation.

## Evidence
Compare baseline, side-only, and side+rear variants over deterministic seeded match sets. Report trained/new win rate, defender losses, duration, capture rate, and owner-harming effects. Include mirrored scenarios, unequal point spacing, missing facing, zero-length segments, short paths, and coordinate inversion. The sandbox regression test checks the geometric contract, not game balance.

## Release boundary
No capture-rule, order-budget, or server-resolution changes during the 1.0 freeze. Claude owns runtime inspection and implementation. This is a geometry/visualization aid only.
