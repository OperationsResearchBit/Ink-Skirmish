# EAS-017, 018 review (Easel, Dec 30, 2026)

Source search and server tests only; bubbles not seen on screen.

**017 accepted:** no `tap` message is sent or handled; tests pass.
**018 mostly accepted:** server decides, owner only, no enemy details, words only.

**Gap:** `near.js` reports Sneak attacks, but `war.js` keeps Sneak out of reports. My test matrix asked for silence. Fix in EAS-033.

Redeploy Render before players see either change.
