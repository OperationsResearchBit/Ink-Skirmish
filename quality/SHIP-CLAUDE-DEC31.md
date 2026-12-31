# Ship report, Dec 31, 2026

- #8 folio: whole poster now fits short screens (`camp-folio.js`).
- #7: red/blue legend on its own line (`camp-play.js`).
- #6, #7, #8 ready to close; still open (token has no Issues write access).
- EAS-035: lesson 1 wording shipped (`lessons.js`).
- EAS-036: intended (commit 203b8cc replaced the tap). Wording fixed.
  Owner: Perfect Timing is very unlikely to fire. Both linked players need a
  300 XP attack dot with asking on, commander level 5, an attack spot under
  audible attack while their defense spot is not, a defense line drawn, and
  no Ink Splash already picked. Rule unchanged.

Tested: server suite; headless Chromium (external requests blocked, so
fallback fonts) on all 8 chapters at 320x568, 390x844, 844x390.
Not tested: real phone, Android back button, live page by eye.
Rollback: `git revert` any one commit.
