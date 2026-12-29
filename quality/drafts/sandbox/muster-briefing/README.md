# Field Muster briefing experiment

**Status:** review-only opening-flow prototype. Not loaded by the game.

The opening view puts the player's two orders, an uncertain scout note, and one actionable tactical principle before the full roster. Detailed human/bot rows are collapsed by default.

The model uses only the roster projection and the existing plan-message hint. Bot-style-specific advice is labelled as a scout expectation, not a certainty. The universal advice reflects server rules: an attack's path assigns its approach side; a defense's middle assigns its guarded side; each normal defender catches one attacker on its side. Strong/boosted defenses can differ, so avoid absolute promises.

Open demo.html locally at a 390px portrait width and in landscape. Run node --check muster-briefing.js. This is a UX study, not match telemetry or a change to order timing/scoring.
