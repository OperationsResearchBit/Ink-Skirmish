# EAS-015 — Public Player vs ladder

**Design owner:** Easel / ChatGPT  
**Runtime owner:** Ship Claude  
**Prepared:** 2026-12-30  
**Status:** Design board and source-backed handoff committed; no runtime integration.

## Product definition

Separate casual play from competitive progression:

- **Play Now** is the casual route: play against bots or play co-op. These matches do not change competitive rating.
- **Player vs.** is the competitive route: match against real players, display public standings, and climb the PvP ladder.
- The Player vs landing page is a social destination, not merely a private rating readout. Players should be able to see who is on top, who is rising, and where they currently stand.

Use the committed [Player vs Ladder Board](PVP-LADDER-BOARD.html) as the responsive visual direction. The names, ratings, rank positions, recent gains and placement sample on the board are illustrative only, not live player data.

## Current source audit

The current runtime already has part of the rating system, but not the public ladder experience:

1. `server/lib/ladder.js` stores a server-side team-Elo rating per wallet. Starting rating is 1,000; K is 32; the floor is 100; placement is five eligible games.
2. Current tiers are Recruit (0), Field Captain (1,100), Commander (1,250), Marshal (1,400), and Grand Strategist (1,600).
3. `ladder.view()` returns one player's rating, tier, games, provisional status, progress to the next tier and a short personal history.
4. `docs/game/rank.js` adds that personal rating as text in the non-5v5 lobby. There is no public standings list in that client module.
5. `docs/game/homeextra.js` has no Player vs destination. The primary Play Now action starts the existing queue directly.
6. `server/lib/match.js` fills empty seats with bots and then computes rating eligibility. `ladder.eligible()` rates a non-invite room when real players appear on both teams. This means the shared Quick Play queue can currently become rated when two human sides meet.
7. Invite-code 5v5 rooms are excluded from rating by `ladder.eligible()` (`r.code`).
8. The painter XP tier is a separate progression system and must remain distinct from competitive rating.

**Key correction for the new product boundary:** because the user's intended Play Now path is bots/co-op, rating eligibility must become an explicit Player vs queue property. Do not leave rating eligibility implicit in the shared bot-fill queue. A bot-filled or co-op Play Now match must not change ladder rating. The dedicated Player vs queue should rate eligible real-player opponents.

The existing invite-code room is excluded today. Keep it casual/unranked by default; do not silently make friend rooms rated. If product wants rated private challenges later, that requires a separate explicit decision and consent model.

## Player journey

### Home

Make two primary routes unmistakable:

- **Play Now** — casual play; choose Bots or Co-op. Mark it “Unranked”.
- **Player vs.** — competitive play; open the ladder hub. Mark it “Ranked”.

The Player vs route must not be hidden behind the Play Now queue or the 5v5 friends link. The player should know before joining whether rating can change.

### Player vs ladder hub

The hub has three compact views, styled as paper tabs rather than native-looking dropdowns:

1. **Standings** — public ranked table, best rating first.
2. **Rising** — recent rating gain over the latest up-to-20 rated matches. Label the time window honestly; do not call it weekly or seasonal.
3. **How it works** — explain placement, rating, tiers and which matches count.

Keep a visible “Your standing” panel above or beside the board:
- current rating and tier;
- provisional placement progress until five rated matches are complete;
- points to the next tier;
- a direct “Find a ranked match” action.

Do not show provisional players as fully placed in the public ranked positions. Keep their personal progress visible in their own panel.

### Public standings

Initial MVP recommendation:
- Show the top 50 placed players, with paging or a “load more” boundary.
- If the current player is outside the first page, pin a separate “Your place” row without changing the table's sort order.
- Show rank, public painter nickname, competitive tier, rating and recent movement.
- The Rising view sorts by rating gain across each player's latest 20 rated matches. Negative movement is allowed; don't disguise it.
- Do not invent a season, season reset, rewards, win streaks, or weekly movement. No season model was found in the current ladder implementation.

## Server projection and privacy

The server owns the public board projection. Sort and calculate it on the server from authoritative wallet/rating data; never let a client submit a rating, rank or movement value.

Suggested public row:
- `position`
- `nick` (the existing public painter nickname)
- `rating`
- `tier`
- `ratedGames`
- `recentGain` (computed from the latest stored history entries; aggregate only)

Suggested own-player projection:
- current `rating`, `tier`, `ratedGames`, `provisional`, `nextTier`, `pointsToNext`, and the player's own recent movement.

Never expose wallet tokens, recovery codes, coins, XP, private purchases, owned inventory, raw wallet objects, or another player's raw match-history array. The Rising view needs only an aggregated delta. Do not send opponents' match scores or timestamps when a simple aggregate is sufficient.

Keep the existing server-side Elo formula and tier thresholds unchanged for the first UI/data slice. Any change to who is rated is a separate mode-routing correction, not a balance adjustment.

## Ranked queue contract

Ship Claude should trace the current WebSocket and matchmaking path, then propose the smallest server-authoritative separation:

- The Player vs entry explicitly joins a ranked PvP queue.
- Play Now's bot and co-op routes are unranked even if human participants happen to be on opposite teams.
- Invite-code rooms remain unranked by default.
- Only qualifying real-human-versus-real-human competitive matches change rating.
- Server validation, not a client-provided boolean alone, determines the match mode and rating eligibility.
- Results should state clearly whether the match was ranked and show the rating change only when a rating was actually applied.

Do not change the current team-Elo formula or tier boundaries while doing this routing work.

## Visual direction

- Field-journal / public roll-call aesthetic, not a generic web dashboard.
- Paper tabs, engraved tier seals, fine ruled rows and ink-stamped calls to action.
- Strong scan hierarchy for rank number, painter name, tier and rating.
- Keep red and blue for team identity; use restrained gold for rank milestones and muted green for positive recent movement.
- Do not use big gradients, glass cards, oversized pills or dropdown-heavy filtering.
- At 320–390px, collapse the standings row into a readable stacked card or allow controlled horizontal table scroll without clipping the player's own row.
- Minimum 44 CSS px interactive targets; keyboard focus, screen-reader tab semantics and reduced-motion behavior.
- Do not let XP/painter level badges look like competitive ranks.

## Required Ship audit, implementation plan and acceptance

Before runtime edits, report:
1. Exact current matchmaking entry points for Play Now, co-op, invite-code rooms and the proposed Player vs route.
2. Whether any existing human-v-human path should be reclassified; reconcile the current Quick Play rating behavior with the Play Now unranked boundary.
3. A server-authoritative queue/mode flag design and the exact runtime files required.
4. A public leaderboard read path, response schema and cache/refresh approach. No public API/read path was found in the source reviewed for this ticket.
5. Whether wallets are fully loaded before a public standings query; how persistence, pagination and concurrent match completion affect the list.
6. The safest tie handling and treatment of accounts with fewer than five rated matches.

Acceptance tests:
- Bot-only Play Now: rating and history unchanged.
- Co-op Play Now: rating and history unchanged.
- Dedicated Player vs human opponents: rating changes once per completed qualifying match.
- Invite-code rooms: rating unchanged unless a later explicit product decision changes that.
- Provisional players see their own placement progress but do not occupy a placed leaderboard row.
- Leaderboard order, ties, paging, pinned own row and recent-gain aggregation are deterministic and tested.
- Public responses expose only the agreed allowlisted fields; test that token, recovery code, coin, XP, purchase, inventory and raw history data are absent.
- Verify stale/reconnect behavior and duplicate result delivery do not double-count rating.
- UI checks at 320×568, 390×844, 844×390 and desktop; keyboard and screen reader; one physical phone test distinguished from emulation.

**Ownership:** Easel owns this design board and handoff. Ship Claude owns every change under `docs/` and `server/`, the queue/data implementation, runtime tests and live verification. This ticket does not authorize Easel to change runtime code.


## EAS-016 visual language update

The Player vs. board now follows the shared [Flowing Ink and Tactile Controls board](INK-MATERIAL-AND-CONTROLS-BOARD.html) and [EAS-016 material handoff](EAS-016-FLOWING-INK-AND-TACTILE-INTERFACE-HANDOFF.md).

- Use a watercolor river wash as a subtle page/header atmosphere, not a distracting background under the standings.
- Use text-led Play Now / Player vs. navigation with a flowing ink underline instead of boxed dashboard tiles.
- Keep Standings / Rising / How it works as semantic tabs, visually rendered as printed headings with a hand-drawn active underline.
- Treat the public roll as a lightly ruled page. Use typography and spacing before borders, capsules or cards.
- Present the player's standing with one restrained wash and engraved tier seal; preserve clear provisional status.
- Style Find a ranked match as an ink-stamped action, while keeping it an actual accessible link/button with visible focus and a minimum 44px target.
- Mode choices should be visible directly rather than hidden in a dropdown. Keep Play Now casual and Player vs. ranked visibly distinct.

This is a visual treatment only. It does not authorize changing server rating eligibility, matchmaking, Elo, tier thresholds, standings privacy or save behavior.