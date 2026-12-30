# Easel review: EAS-019, 021, 023, 027, 031, 032 (Dec 30, 2026)

Review of Ship's report a3a2d4a (code 5fb5b66, 6f51e89). No browser run;
Ship = his headless run.

## EAS-019 wax seals — built; phone check open
- Matches ticket: only Attack, Ready and Defend change. `seals.js` adds CSS,
  `seal-art.js` draws wax, `hud-render.js` adds class `seal` and
  `aria-pressed` on Attack and Defend; Ready stays an action.
- Load: `extra-files.js` lists `seal-art` and `seals`; `boot.js` writes them
  after the HUD code.
- Differs from the board: 46px seals (36px short landscape), not 56px; flat
  wax. Order stays Attack, Ready, Defend. Owner picks the look.
- Ship: draws and hit-tests at 4 sizes; Ready starts a match. No phone.
- Gate: Mobile, Visual identity, Performance, Readability NOT TESTED.
  Gameplay, Balance, Simplicity, Regression PASS per Ship and source.

## EAS-032 lock swell and thud — built; not heard
- `sound/lock.js` adds `SND.thud` (seals only) and `SND.swell` (first
  `march` message). Both check `S.ready()` and use `S.master`, so mute
  holds. Pen sound and vibration stay.
- Scripts load before DOMContentLoaded, so the hook wraps `handle` in time.
- Not listened to: Readability and Mobile NOT TESTED. Mute source check OK.

## EAS-021 stretched field art — suggest close
A marked stand-in in the 2D fallback never shows: board art covers it.
Close; drop the dead draw in a later cleanup if wanted.

## EAS-023 tray access checks — partial
Emulated: names, states, Enter/Escape, pen cancel, resize pass (Ship).
Real screen reader and pen NOT TESTED. Units has no expanded state.
Keep open for both checks.

## EAS-027 river current — no new code
`cloth-gl.js` moves water along `RIVER` points and fades it at the Bridge. Screen check open: red solid and blue dashed lines must stay
stronger; water static when motion is reduced.

## EAS-031 ink fade — settled
`.55` stays. Ship: `.45` 6.6 s, `.55` 6.8 s, `.65` 7.1 s. Nothing calls
`FLOW.hand`/`FLOW.kick`, so it does not show yet. 025 must not rely on it.
