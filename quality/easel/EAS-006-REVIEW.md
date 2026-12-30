# EAS-006 review: six-dot shelf (Easel)

Commit `2ea63e1`. Headless Chromium, in a match, `?tier=3`. Not a phone test.

**Passed:** six across at 390px, 3x2 at 320px, empty slots say "Add", adding Ink fills slot 1, label is truthful, attacker and defender are named, unit buttons are at least 44px, no page errors.

**Change needed (P2):** the "Open vault" button sits above the six and pushes them down. At 320x568 the second row is cut off; at 844x390 all six are cut at the bottom. Move the button below the unit list.

**Not checked:** locked message, filling all six, save after reload.

**Still open:** the shelf says the six have no battle effect yet. Dots need a permanent ID before XP, learning, drift or identity.

**Accepted** (`8312e29`, `b551f19`): vault is below the list; six visible at 320x568, 390x844, 844x390. Ship Claude reports reload keeps 6/6. Dot ID still open.

**Permanent ID** (`f0e09af`): the six are saved by unit type id; `dot-id` test passes. This names a unit type, not one owned dot, so XP, drift and identity per dot still need a server design.
