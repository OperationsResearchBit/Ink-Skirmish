# Ship Claude: EAS-017 (Dec 30, 2026)

**Status: built and tested locally, not pushed. Owner decision needed.**

Removing the tap also makes these unearnable, because both require it:
- Perfect Timing synergy (strategy/detect.js)
- Disciplined label (strategy/labels.js)
The ticket says to change no other rule. EAS-018 waits on this.

Local change: tap removed from conn.js, resolve.js, tap.js, files.js,
trails-drawmarch.js; tapmarch.js deleted. Server tests all ok.
Simulation (2v2 random orders, 30% of seats tapping attack, then none):
score differs 15.6%, captures per match 2.926 -> 2.760.
The march pause remains, with no input. Not tested: phone, live server.
