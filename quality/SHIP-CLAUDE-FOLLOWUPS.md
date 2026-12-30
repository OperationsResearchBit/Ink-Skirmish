# Ship Claude report: follow-ups (Dec 29, 2026)

- b551f19: the saved six were dropped on reload (XP filter ran before the wallet loaded). Fixed.
- 011394b: campaign spot taps are at least 44px (nearest spot wins); help sentence on its own line.

## Checked, headless Chromium only
- 32/32 spots accept a 44px target at 320x568, 390x844, 844x390, 568x320; no scrolling.
- Fill all six, reload, still 6/6. Locked message shows.
- Server and Easel tests pass. No phone test.

## Open
- Campaign labels not all below their spot: needs spot moves (owner decision).
