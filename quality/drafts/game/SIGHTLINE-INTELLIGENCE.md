# Sightline intelligence — research proposal

**Status:** concept only; preserves fog-of-war and does not reveal hidden orders.

## Principle
Information is earned through proximity, line of sight, or an existing scout rule. A player must not see an enemy's actual attack stroke merely because planning is open.

## Candidate information levels
- **Unknown:** no contact; show nothing.
- **Presence:** neutral nearby-presence marker only. No identity, exact position, health, order, or vector.
- **Observed:** an existing authoritative sight rule confirms a visible unit; show only what that rule permits.
- **Scouted:** a future explicit scout mechanic may reveal a bounded, aging report, never a live order.

Use neutral reports such as “Movement detected near the bridge.” Do not draw a fake enemy arrow. Stale reports visibly age and expire.

## Validation
Test occlusion, range boundaries, stale intel, reconnects, and both players' views. Assert hidden positions, identities, health, and orders never leak through payloads or UI.

## Release boundary
No new scout system or enemy-vector reveal during the 1.0 freeze. Claude owns runtime inspection and any later server-authoritative implementation.
