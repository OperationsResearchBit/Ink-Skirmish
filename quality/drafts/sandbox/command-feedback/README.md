# Command-loop feedback experiment

**Status:** review-only UX prototype; not loaded by the game.

This experiment tests concise, sound-off feedback for the order lifecycle and battle outcomes. It intentionally models presentation copy only: it does not decide whether an order was received, locked, blocked, or successful. Those facts must come from authoritative match events.

## Review
- Can a first-time player distinguish drawing an order from the server acknowledging it?
- Does “ORDERS LOCKED” clearly mean the player cannot keep editing this resolution?
- Can a player distinguish a blocked route from a missed attack and a successful breakthrough?
- Are the messages understandable without sound and short enough for mobile?

Open `demo.html` locally. Run `node --check command-feedback.js` for syntax validation. Claude should map the event names to real authoritative events before any port; do not infer outcomes from local animation.
