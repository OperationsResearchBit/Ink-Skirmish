# Ship Claude: EAS-019, 021, 023, 027, 031, 032 (Dec 30, 2026)

All checks: local server, headless Chromium, bots. No phone, live server or 5v5.

- **019 built** (`seals.js`, `seal-art.js`, `hud-render.js`). 390x844,
  320x568, 844x390, 568x320, plus the landscape rail at the last two:
  Attack and Defend draw, buttons hit-test, Ready starts the battle.
  Seals are 46px (36px in short landscape), not 56px, so the dock does
  not grow. Ready is less prominent than before. Ready icon: owner's pick.
  Open until a phone check.
- **032 built** (`sound/lock.js`). Thud on seals, swell on march; muted
  makes no oscillators. Not listened to. Pen sound unchanged.
- **021 checked, no visible effect.** A magenta stand-in for
  `battlefield.jpg` never shows in march (2D fallback): the board art
  covers it. Suggest closing; removing the dead draw is a later choice.
- **023 checked.** Accessibility tree names and states, Enter/Escape:
  pass. Pen cancel (synthetic events): pass. Resize while open: pass.
  Real screen reader and real pen: not tested. Minor: Units has no
  expanded state.
- **027 no new code.** `cloth-gl.js` already moves water along the same
  `RIVER` points the river is painted from, fading at the Bridge (source
  check).
- **031 keep .55.** Settle time after one splash: .45 6.6s, .55 6.8s,
  .65 7.1s. Nothing in the game calls `FLOW.hand` or `FLOW.kick`, so
  the value changes nothing on screen. 025 must not rely on it.

Not started: 015 and 024 (rule changes, waiting on the owner), 022 and
016 (design), 025/026 (plan first), 020, 028-030 (waiting on Easel/owner).
