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
