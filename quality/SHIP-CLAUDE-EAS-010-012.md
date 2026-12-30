# Ship Claude: EAS-010 to 012 (Dec 30, 2026)

| Ticket | Commit | Status |
|---|---|---|
| EAS-010 | 928ec3f | done |
| EAS-011 | 0b9260e | done |
| EAS-012 | none | blocked, see below |
| replay tab fix | afb1a82 | done, not ticketed |

Tests: `cd server && node test/run.js`, all 28 pass.
Headless Chromium 390x844 at 0.5x: 0, 1, then 3 radio lines as the clock passed each spot; Replay cleared them.

- EAS-011: server adds `battle.radio`. Needs the Render server redeployed; until then the old timed lines show. No seek slider.
- EAS-012: an order locks once drawn (`tap.js`, `server/lib/orders.js`, commit eb0f47c), so it cannot move. Changing that is a rule decision. No code changed.
- Replay tab: the top bar covered its upper part at 390x844, 320x568, 844x390. Fixed there.
- Still covered in the sideways layout (`?landscape=1`). Not fixed.

## Not tested
Physical phone, sound, live Render server, 1x and 2x in the browser.
