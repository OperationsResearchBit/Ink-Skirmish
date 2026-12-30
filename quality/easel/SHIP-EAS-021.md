# TICKET EAS-021 — Field art is stretched (P2)

**Status:** ready. Found in the E2-007 draft audit; checked by Easel in
source, not on screen.

`docs/game/battlefield.jpg` is 720x900. `fallback.js` draws it into a
660x500 box, so it is squashed vertically.

Fix: crop the source rectangle to 660:500 instead of stretching. Change
the picture only: no layout, hitbox or pointer mapping change.

Show before and after in the 2D fallback, during march and result.
