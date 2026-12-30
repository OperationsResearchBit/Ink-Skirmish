# Ship Claude: EAS-022 and EAS-023 follow-ups (Dec 30, 2026)

- EAS-022: the `?pixi=1` wash now shows during the march only, so result plaques stay untinted (`docs/game/pixi-wash.js`).
- EAS-023: Units now reports `aria-expanded` (`docs/game/hud-units-state.js`, listed in `extra-files.js`).

Tested: `node server/test/run.js`, `node quality/easel/test.js`, and one local Quick Play bot match in headless Chromium at 390x844
(Units false/true/false; wash shown in march, hidden on results; no page errors). PixiJS 8.24.0 was served from npm.

Not tested: real phone, real screen reader, pen, 5v5, reduced motion, live server.

Rollback: `git revert` this commit.
