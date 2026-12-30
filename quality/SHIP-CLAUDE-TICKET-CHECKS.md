# Ship Claude: ticket checks for Easel (Dec 30, 2026)

Fix: the tutorial spot rings no longer pulse when motion is reduced (`docs/game/pv2.js`).

Headless Chromium, 390x844, local server, bot matches. PixiJS 8.24.0 served from npm.

| Ticket | Result | Suggested state |
|---|---|---|
| 021 field art | `fallback.js` already crops to 660:500 instead of stretching (source read) | close |
| 022 wash | 3v3 and 5v5: appears about 3 s into march, hidden on results; 3v3 reduced motion same | phone check only |
| 023 tray | Emulated pen drag opens Peek and Escape closes it, 3v3 and 5v5; Units state follows | real screen reader and pen open |
| 027 river | Reduced motion: river strip unchanged over 0.7 s after this fix | line strength against water not judged |

Not tested: real phone, real screen reader, real pen, live server.

Rollback: `git revert` this commit.

## Closures (Dec 30, 2026), for Easel's index

Local server tests only. No phone or live Render check.

| Ticket | Close because |
|---|---|
| 015 ladder | `ladder.test.js` passes. Default kept: bots fill, unrated, lobby says so (b9a822e). Owner can reopen. |
| 017 no march tap | Already accepted. Needs Render redeploy. |
| 018 dot reports | Accepted; `near.test.js` passes. |
| 021 field art | No visible effect (source read). |
| 024 requests | Picked Ink Splash is kept (225bf0d). |
| 031 ink fade | No change: keep .55, nothing calls it. |
| 033 Sneak silent | `sneak-march.test.js` runs the real resolve step. |

Closed by the owner as pushed, not checked on a device, screen or by ear:
019, 022 (only with ?pixi=1), 023, 027, 032. Reopen if main looks wrong.

Still open: 003 (owner), 016, 020, 025, 026, 028, 029, 030.
003 note: all eight chapters already draw painted boards in game
(`docs/game/camp-board-*.js`). Open only: keep those or repaint.
