# Field Muster briefing experiment

**Status:** review-only opening-flow prototype. Not loaded by the game.

The opening view puts the player's two orders, an uncertain scout note, an accurate lane-rule explanation, and a conditional counter-tip before the full roster. Detailed human/bot rows are collapsed by default.

The model uses only the safe roster projection and the existing plan-message hint. Style-specific advice is labelled as an AI tendency, not a certainty. The lane rule reflects server rules: an attack's path assigns its approach side; a defense's middle assigns its guarded side. A normal defender catches one attacker on its side; hills, boosts, and other effects can strengthen a defense.

Open demo.html at 390px portrait and landscape. Run node --check muster-briefing.js. This is a UX study, not match telemetry or a change to order timing/scoring.
