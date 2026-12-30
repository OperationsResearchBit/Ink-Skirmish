# Ship Claude: EAS-015, 022, 024, 033 (Dec 30, 2026)

Checks: server suite; headless Chromium, local server. No phone, live
server or 5v5. All four are pushed; review welcome.

- **015:** Play Now unrated, Player vs queue rated, bots fill (8s/20s),
  standings and Rising. Ran a two-player ranked match.
- **024:** permission per veteran dot, off by default. Grant replaces the
  match's ability. 1 per dot; one report per player, no team cap.
- **022:** wash behind `?pixi=1`; default and blocked-Pixi unchanged.
  It tints result cards slightly.
- **033:** Sneak and forest cover silent, so no request either.

## Balance (`server/test/skill-balance.js`), owner to decide
No drawn paths, linking or terrain. The mirror check read 42.7-48.6,
not 50, so expect several points of error.

| | 2v2 | 5v5 |
|---|---|---|
| Splash vs Guard | 67.5 | 82.4 |
| Splash vs Rally | 53.9 | 52.9 |
| Requests vs free pick | 43.6 | 33.0 |

Keep guard only cancels Rally (`rules.js`). So a request that swaps
Splash for Guard or Rally usually weakens the player. Option: never
swap away a picked Ink Splash. Not changed.

Open: 019 (Ready icon), 025/026 (after 016 review), 016, 020, 003.
