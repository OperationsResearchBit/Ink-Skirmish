# Stroke confirmation sandbox

**Status:** review-only interaction study; not loaded by the game.

Tests the feedback hierarchy from `../game/STROKE-CONFIRMATION-HIERARCHY.md`: successful first placement updates the persistent map label without a duplicate toast; replacement gets a concise old-to-new message; errors, lock-in, and battle outcomes keep distinct status messages.

Open demo.html locally. Run `node --check stroke-confirmation.js`. This does not inspect live game events or decide match outcomes; Claude must connect each state to authoritative events before porting.
