# Ship Claude report: EAS-001

Status: in progress (tray shell done; squad rows blocked)
Commit: 6689a52d4bdb49705b30ecaed51ef59af736eff4
Files: docs/game/hud-tray.js (new), hud-drawer.js, menus.js, extra-files.js

## Done
- Collapsed / Peek / Expanded labels; aria-expanded true in Peek
- Cancel and lost capture restore the prior state
- Keyboard toggle; swipe does not also tap
- Cap 42svh portrait, 48svh landscape, internal scroll
- Gold Units anchor; quiet Radio, My dots, Ability; 44px targets

## Tests
- `cd server && node test/run.js`, `node quality/easel/test.js`: pass
- Headless Chromium vs local server with a bot, 390x844, 844x390,
  320x568: tap, touch swipe, cancel, keyboard, lost capture
- Pen stroke ducks Peek and restores it

## Not tested
- Physical phone, screen reader, pen cancel, resize while open

## Blocked: needs a decision
The live shelf is the Codex collection ("display only"). It has no
squads, current/total strength, condition or squad actions. Selected
row, SELECTED label and actions need a data source and rules from
the owner. Nothing was invented.

Screenshot is with the owner (field-tray-preview.png).
