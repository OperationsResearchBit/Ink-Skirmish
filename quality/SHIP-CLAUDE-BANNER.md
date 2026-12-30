# Ship Claude: banner and runtime follow-ups (Dec 29, 2026)

| Ticket | Commit | Result |
|---|---|---|
| BANNER-01/02/03 | b2737b8 | done |
| BANNER-06 | b588559 | done |
| EAS-001 keys, cancel | dbf84f3 | done |
| EAS-006 dot id | f0e09af | type id only |
| BANNER-05 | none | measured, no change |

Tests: `cd server && node test/run.js`, all pass. Headless Chromium only.

- BANNER-05: build 34-40 ms (only on change), repaint 2.5-3.2 ms, at 320x568, 390x844, 844x390, 1440x900. Layer is 1600x2140 on all.
- Style mounts: 14 on the page, 0 identical.
- Cancel and lost capture: restore the prior state (synthetic events).
- EAS-007 568x320: no page scroll. Home text is tiny; open tray covers most of the field. No change.
- Chapter VI resolver: 700 = 420 win, 231 tie, 49 loss; stars 301/91/28. Does NOT match 700/217/140/15. Balance unchanged.

## Not tested
Physical phone, screen reader, Facebook browser, live Render server.

## Open decisions
- Server sends XP, not level. Should it send level?
- Cold start offline still lets any banner item be picked.
- Army picks still save by index. XP per dot needs a server design.
- Not done: EAS-005, EAS-009, BANNER-04 (held).
