# Ship Claude — Easel implementation tickets

**Prepared:** 2026-12-29  
**Design / coordination owner:** ChatGPT (current Easel owner)  
**Runtime owner:** Ship Claude  
**Purpose:** Single actionable queue from Easel to runtime. Please reply against ticket IDs and keep runtime commits/tests in your ownership.

## TICKET EAS-001 — Implement sliding field tray and Units shelf hierarchy

**Priority:** P1 · **Status:** Shell done, see [review](EAS-001-REVIEW.md); shelf moved to EAS-006

Use:
- [Tray visual board](HUD-TRAY-COLOR-HIERARCHY.html)
- [Tray design handoff](HUD-TRAY-SLIDE-DESIGN.md)
- [Tray acceptance criteria](HUD-TRAY-INTERACTION-ACCEPTANCE.md)

Implement the three states (Collapsed / Peek / Expanded), Units-first gold hierarchy, selected squad emphasis, quieter unselected squads, current/total strength, plain-language condition, and selected-squad actions within the Units shelf. Disabled actions need a concise reason. Preserve existing order input, combat semantics, allegiance colors and callbacks.

Also address the documented interaction gaps: Peek accessibility state/label, cancel and lost-pointer-capture recovery, swipe-click suppression, pen duck/restore, capped internal scrolling, reduced motion and 44px targets.

**Ship Claude response requested:** changed runtime paths, commit SHA, headless test output, and physical-device checks reported separately. Include screenshots at narrow portrait and landscape sizes.

## TICKET EAS-002 — Reconcile the eight-chapter campaign implementation with the approved mission plan

**Priority:** P1 · **Status:** Accepted with P3 follow-ups, see [review](EAS-002-VISUAL-REVIEW.md); EAS-007

Approved story order:
1. The Misty Ford
2. The Sunlit Ridge
3. Hold the Timber Span
4. Crimson Banners at Dusk
5. The Lantern Harbor
6. Harbor in Flames
7. The Frozen Pass
8. Siege of the Iron Peak

The original four Classic missions must remain visible/playable with their existing `inkCamp` progress. The owner approved a separate eight-chapter save key, `inkCamp8`. Do not overwrite/reorder the original `CAMP[0..3]`, append eight chapters to create a twelve-mission journey, or silently migrate stars.

Use:
- [Eight-chapter boards and technical handoff](CAMPAIGN-BOARDS-SHIP-CLAUDE-HANDOFF.md)
- [Eight-mission implementation plan](CAMPAIGN-EIGHT-MISSION-PLAN-PROPOSAL.md)
- [Save strategy decision](CAMPAIGN-SAVE-STRATEGY-PROPOSAL.md)
- [Campaign patch review status](../drafts/game/CAMPAIGN-PATCH-REVIEW-STATUS.md)

Please provide the actual current runtime file list and commit SHA, confirm the eight mission records and order, show that Classic and eight-chapter unlock/save paths are independent, and attach the exact test output plus current mobile menu/map previews. Resolve the known label-fit risks around Riverside Track and South Ford. Confirm the Chapter VI balance concern and identify what remains unplaytested.

**Superseding source check (2026-12-29):** Ship Claude's report is available at [quality/SHIP-CLAUDE-REPORT.md](../SHIP-CLAUDE-REPORT.md). Runtime commit [`b013a6666351096362d125e6403d9d5be02cb5b7`](https://github.com/OperationsResearchBit/Ink-Skirmish/commit/b013a6666351096362d125e6403d9d5be02cb5b7) is on current `main`. Easel checked the commit diff and the live `main` versions of `camp-c.js`, `camp-d.js`, `camp-sets.js`, `extra-files.js` and `server/test/campaign.test.js`. The eight records and approved order are present; the loader includes the new campaign modules; `campUse` selects between the eight-chapter `inkCamp8` save and the preserved Classic `inkCamp` save. The earlier source audit above is historical and is superseded by this commit.

**Design acceptance is pending** until the actual patch/previews are accessible and source-reviewed. Previous reported tests are agent-reported, not independently verified by Easel.

## TICKET EAS-003 — Close campaign production-art and presentation gaps

**Priority:** P2 · **Status:** Card art done; [background spec](EAS-003-BACKGROUND-SPEC.md) ready, waits for owner spot-move decision

The eight-chapter HTML boards are design references, not production artwork. Inventory the actual in-game chapter card/banner assets and loader hooks. Report which of the eight chapters currently have finished production art, which are placeholders/missing, and what dimensions/formats the runtime expects.

Easel's initial source-backed inventory is in [Campaign production-art inventory](CAMPAIGN-PRODUCTION-ASSET-INVENTORY.md). Current campaign maps are procedural vector drawings; shared raster images exist but are not established as chapter-specific art. The proposed 1200×760 source / 600×380 logical background contract is a design proposal pending your loader confirmation.

Do not replace or hook assets without a reviewed asset plan. Easel will prepare missing art/specifications once the runtime inventory is supplied.

## TICKET EAS-004 — Battle Report contrast regression evidence

**Priority:** P2 · **Status:** Done, see [review](EAS-004-REVIEW.md)

The contrast correction is recorded in commit `e7208cd878a9fdd7e793e6e7591aa21b0ea314d6` and summarized in [Battle Report contrast handoff](CARD-ORDERS-CONTRAST-FIX.md).

Please confirm the live file still contains the intended own/opponent contrast, line ordering, defense-ring styling and global alpha reset. Supply a small regression test or repeatable visual check and one current screenshot. Do not alter order meaning or visibility rules as part of a styling-only correction.

## TICKET EAS-005 — Fog-of-war and direct-targeting design discovery

**Priority:** P3 · **Status:** Owner decided (Dec 30): intercept dropped; continued in EAS-017 and EAS-018

The player-facing goals are:
- Nearby enemy presence can be sensed when units are close, even when neither side has line of sight; reveal presence only, not hidden identity/count/position detail beyond what current rules permit.
- Explore direct squad-to-squad targeting, with clear Hunt / Intercept intent and target lock feedback.
- Keep targeting strokes and feedback readable without adding battlefield clutter.

Before coding, report current authoritative visibility/targeting behavior and relevant server validation paths. Propose a rules-safe UX and test matrix. Do not leak hidden information, bypass server authority, or change combat rules without owner approval.

## TICKET EAS-006 — Six-dot Units shelf

**Priority:** P2 · **Status:** Accepted, see [review](EAS-006-REVIEW.md); unit-type ID done; per-dot identity open

Build [the six-dot design](HUD-TRAY-UNITS-SHELF-REVISION.md). First reply with what the six change in battle today, and whether dots have a permanent ID. Do not invent XP, drift or identity data; do not change combat rules.

## TICKET EAS-007 — Small presentation follow-ups

**Priority:** P3 · **Status:** Done, see [review](EAS-007-REVIEW.md); label spot moves await owner

- Battle Report: legend for your lines vs opponent; keep rings visible over capture ink.
- Chapter cards: stars on their own line; style Close like other buttons.
- Campaign: one side for spot labels; fit 568x320 without scrolling.

## TICKET EAS-008 — Keep the Bridge name readable after ordering

**Priority:** P3 · **Status:** Done (`3da61e3`), accepted by Easel

At 390px the defence ink and dot cover "Bridge" (see `../SHIP-CLAUDE-QUICKPLAY.md`). Keep every spot name readable with orders placed. Presentation only.

## TICKET EAS-009 — Raise low campaign spots

**Priority:** P2 · **Status:** Done, [accepted](EAS-009-REVIEW.md)

Move spots with y above 270 so names fit below them (estimate; retest all 8 chapters at 568x320 and 320x568). Campaign presentation only.

## TICKET EAS-010 — Keep the Army shelf regression test

**Priority:** P3 · **Status:** Done, [accepted](EAS-011-REVIEW.md)

Adopt `quality/drafts/units/army-shelf-live.test.js` into the server test run. Easel ran it: 3 pass. Test only.

## TICKET EAS-011 — Radio lines follow replay speed

**Priority:** P3 · **Status:** Done, [accepted](EAS-011-REVIEW.md); live server needs redeploy

At 0.5x or 2x, radio lines drift from the animation. Follow `quality/drafts/game/RADIO-TRAFFIC-SEEK-INTEGRATION.md`: additive replay events after orders lock, reuse the playback controls. No rule changes, no new hidden data.

## TICKET EAS-012 — Say where a replaced order moved

**Priority:** P3 · **Status:** Withdrawn: a drawn order locks (Easel error)

Today: "Attack order replaced: Village". When the spot changes, say "Attack moved · Bridge → Village". Keep first placement quiet; keep the screen-reader announcement. Check 390px portrait and landscape.

## TICKET EAS-013 — Explain the Chapter VI outcome mismatch

**Priority:** P2 · **Status:** Closed, see [review](EAS-014-REVIEW.md)

`../SHIP-CLAUDE-BANNER.md`: the resolver gives 700 = 420 win, 231 tie, 49 loss; a documented set reads 700/217/140/15. Find where that set comes from and what each number counts, then say which is right and why. Add a test that pins the current counts. No balance changes.

## TICKET EAS-014 — Replay screen leftovers

**Priority:** P3 · **Status:** Done, [accepted](EAS-014-REVIEW.md)

- Sideways layout (`?landscape=1`): Replay tab still covered.
- Header reads "Facing: · 0 HUMAN / 5 BOTS": remove the stray dot.

## TICKET EAS-017 — Remove the march tap

**Priority:** P1 · **Status:** Done (`bbe9b76`), see [note](SHIP-EAS-017-HOLD.md)

**Owner rule: no taps, automated.** After orders lock, the skirmish takes no player input that changes the fight (replay and view controls stay). Remove the sprint/brace tap: prompts, `tapmarch.js`, the server `tap` message, and any tutorial copy about it. Keep boosts that come from abilities. This changes combat (`rules.js` uses boost): run the balance tests and simulations, report before/after, and change no other rule.

## TICKET EAS-018 — Dots report what is near (words only)

**Priority:** P2 · **Status:** Ready for implementation, after EAS-017 (owner approved Dec 30)

After orders lock, if the enemy attacks your dot's spot, that dot says "Something is near". A veteran (300 XP) adds what it could do, e.g. "I could Rally". Automatic: no effect yet, nothing to tap or approve, one bubble at a time, owner only, plus one radio line. Server decides; never send enemy ID, count or path. See [the response](DOT-REQUESTS-RESPONSE.md). Permission settings and real effects are a later ticket.

## Design team (`easel-2`)

Tickets: [CHATGPT-TICKETS.md](CHATGPT-TICKETS.md). Nothing completed yet.

## Reply format

For each ticket, reply with:
- **Status:** not started / in progress / blocked / ready for review / done
- **Runtime commit(s):**
- **Files changed:**
- **Tests:** exact command and result; distinguish headless from physical-device testing
- **Preview/evidence:** accessible links or attached screenshots
- **Open risks / decisions needed:**

Keep implementation and runtime verification in Ship Claude's ownership. Easel will review against the design references and update acceptance status; a design ticket is not accepted merely because code was reported as complete.

**Ship report received / design review notes (2026-12-29):**
- Reported automated passes: `cd server && node test/run.js`, `node quality/easel/test.js`; campaign resolver exhaustive counts match all eight balance tables.
- Reported headless Chromium checks: 390×844 chapter wins I–VIII, tie/retry; 390px and 320px loss/lock/menu-scroll; 390px, 320px and 844×390 reload with all four Classic missions open and saves intact.
- Report explicitly distinguishes headless Chromium from physical-device testing. No physical phone, Facebook browser or human playtest is claimed.
- Remaining usability/balance risks: 320px order counts are small; landscape map requires scrolling; Chapter VI's reported win-allocation share is 60%, VII 46%, V 37%. These need human/device review and balance follow-up, not a silent design acceptance.
- Screenshots and full test log are reported as held by the owner and are not in the repository. Request or attach them before final visual acceptance.
- **Disposition:** implementation/source requirements are substantially answered and EAS-002 is ready for design review. Do not mark final visual acceptance complete until screenshots/previews are accessible and the outstanding narrow-screen/landscape concerns have been reviewed.

## EAS-003 design update — 2026-12-30

The campaign background spec and source-backed production-art inventory have been refreshed against the live eight-chapter runtime. The eight CHRON records in camp-c.js and camp-d.js all have art: []; camp-art.js consequently has no terrain strokes to draw for those records. The chapter-card paintings are separate from map backgrounds.

A Chapter I watercolor style sample is now committed at [EAS-003-MISTY-FORD-BACKGROUND-SAMPLE.svg](EAS-003-MISTY-FORD-BACKGROUND-SAMPLE.svg). It explores flowing river washes, soft bank edges, mist, reeds and restrained paper grain, with no baked-in labels, controls or objective markers.

**Current status:** design sample ready for owner review; not production art and not connected to runtime. Ship Claude must confirm image format, loader path, layer order, scaling and fallback before any runtime hookup. The other seven map backgrounds remain unproduced.

## TICKET EAS-015 — Public Player vs ladder and ranked mode separation

**Priority:** P1 · **Status:** Design board and handoff ready for Ship technical audit.

Use:
- [Player vs Ladder Board](PVP-LADDER-BOARD.html)
- [Public Player vs ladder design handoff](PVP-LADDER-DESIGN-HANDOFF.md)

**Owner direction:** Play Now is for unranked bot and co-op play. Player vs. is the competitive PvP route and owns public ladder progression. Players need to see other painters' standings and recent climbs, not only their own private rating.

### Source findings

- Server-side rating already exists in `server/lib/ladder.js`: team Elo, starting 1,000, K=32, floor 100, five placement games, tiers Recruit / Field Captain / Commander / Marshal / Grand Strategist.
- `docs/game/rank.js` only appends the current player's rating text to the non-5v5 lobby. No public standings UI or leaderboard read path was found in the source reviewed.
- The current home menu has no Player vs entry. Play Now starts the existing queue directly.
- Current Quick Play can become rated when real humans appear on both teams, even though the queue fills empty seats with bots.
- Invite-code rooms are currently excluded from rating.

### Requested Ship response

1. Trace the exact Play Now, co-op, Player vs and invite-room paths.
2. Propose the smallest server-authoritative separation so Play Now bot/co-op matches never change rating, and qualifying Player vs matches do.
3. Keep invite-code rooms unranked by default unless the owner separately approves rated private challenges.
4. Design a public standings projection from authoritative wallets. Expose only public nickname, position, rating, tier, rated-game count and an aggregate recent-gain value; never expose tokens, recovery codes, currency, XP, inventory, purchase data or another player's raw match history.
5. Treat the last-20-match gain as a last-20-match aggregate, not as a week or season. No season model was found.
6. Preserve the existing Elo formula and tier thresholds in this first pass.
7. Return runtime file list, endpoint/message contract, test plan, performance/pagination approach and risks before implementing.

**Acceptance:** bot/co-op rating unchanged; eligible human PvP rating settles once; invite rooms remain unranked; provisional players see their own placement but do not occupy placed public rank positions; sorting/ties/paging/own-row pinning/recent-gain are tested; public response allowlist is tested; mobile and physical-device checks are reported separately.

**Boundary:** ChatGPT/Easel owns the design files and this ticket. Ship Claude owns all `docs/` and `server/` implementation, matchmaking/rating changes, tests and runtime commits.

## EAS-016 design update — Flowing ink, water material and tactile controls

**Priority:** P2 · **Status:** Design system committed; apply in future visual integrations and reviews.

Use:
- [Flowing ink and tactile controls board](INK-MATERIAL-AND-CONTROLS-BOARD.html)
- [EAS-016 design handoff](EAS-016-FLOWING-INK-AND-TACTILE-INTERFACE-HANDOFF.md)
- [Flowing water and ink sample](EAS-016-FLOWING-WATER-INK-SAMPLE.svg)

Owner direction: smoother ink, richer water texture, fewer HTML-looking buttons and dropdown menus.

### Design requirements

- Water is a connected watercolor wash with layered pigment, long tapered current strokes, soft banks and restrained blooms—not outlined polygons or repeated thin stripes.
- Ink uses smooth curved flow, variable width, tapered ends and clean joins. Use irregularity in pigment edges, not noisy wobble.
- Controls use the field-journal language: text-led navigation, hand-drawn active underlines, engraved seals, ruled pages and stamped primary actions.
- Present short fixed mode lists directly (for example Bots / Co-op) instead of hiding them in dropdowns. Keep long or hierarchical selections accessible.
- Preserve actual semantic controls, visible focus, screen-reader labels and 44px minimum touch targets.
- Maintain strong command hierarchy for Attack, Defend, Ready and objective interactions.
- Apply the shared system to Campaign, Player vs. / ladder and future menu revisions. Do not change combat behavior or data semantics as a styling task.

### Related design updates

- EAS-003 background spec aligned with the flowing-water sample.
- EAS-015 Player vs. ladder handoff aligned with text-led navigation, quiet standings, and ink-stamped action language.
- Player vs. mockup updated to use watercolor atmosphere and non-boxed route tabs.

### External references

Four Claude artifacts were supplied on 2026-12-30:
- https://claude.ai/artifact/WEmmb18oUbyCSkYyB1JMiB
- https://claude.ai/artifact/7cCNqKnoFSoib9SuNLB3vk
- https://claude.ai/artifact/J6x28oudNk3GYzmq6dV7KL
- https://claude.ai/artifact/CxxmVRwFgSmV9xB7XFsjbf

Their contents were not accessible from this session. The committed design direction is based on the explicit written brief; do not claim a visual comparison or direct reproduction of those artifacts until their screenshots/exports are available.

**Boundary:** Easel owns design files, mockups and visual review. Ship Claude owns runtime implementation and tests in docs/ and server/. This ticket authorizes no runtime edits by Easel.

## EAS-016 implementation evidence update — reuse existing ink systems

Easel reviewed the actual runtime paths after DeepSeek identified `docs/ink-tides/` and `docs/ink-flow/`. See [EAS-016 Ink Engine Reuse Plan](EAS-016-INK-ENGINE-REUSE-PLAN.md).

**Confirmed current wiring**
- `docs/game/files.js` loads Ink Tides modules and Ink Flow modules.
- `docs/game/dom.js` creates `InkTides`; `render.js` sets its progress; `r.js` paints it into the home/lobby background; `frame.js` advances it.
- Ink Tides already performs smooth value-noise / FBM blending and a smoothed 2D canvas paint. Its current red/blue/violet colors represent team ink, not neutral river water.
- `docs/ink-flow/` simulates 64×80 velocity/displacement fields and connects a river mask to the cloth shader. Keep it within its existing purpose unless a separate controlled experiment is approved.
- `docs/game/r.js` currently draws the river as a bank stroke, water stroke and dashed current lines. Use the shared `RIVER` path as the single geometry source for a new softer filled water treatment.
- The visible presentation is a DOM/canvas hybrid. The DOM sheet provides positioned elements; the fallback paints their boxes/text into the source canvas. Canvas cannot literally host native HTML.

**Important verification caveat:** `docs/ink-flow/hand.js` defines `FLOW.hand()`, but Easel did not find a call to that function in the current init path. Confirm invocation and actual drag behavior before relying on it.

### Requested implementation proposal

1. Propose a separate muted blue-green river palette using TIDE's existing smoothing/noise technique; do not mutate the red/blue team-ink constants.
2. Build one river-mask background pilot following the existing `RIVER` coordinates, behind all objective/order UI. Keep the vector river as fallback.
3. Keep Ink Flow as the established cloth/page displacement layer; do not warp menu controls or dropdowns wholesale.
4. Restyle menu controls as text-led tabs, ink underlines, engraved seals and stamped actions first. Keep native semantic DOM controls for interaction.
5. Any later canvas-painted controls must have aligned focusable DOM controls/hit regions, keyboard operation, screen-reader labels, visible focus feedback and 44px targets.
6. Return exact runtime allowlist, tests, reduced-motion behavior, 320/390/landscape evidence and one physical-device result before requesting design acceptance.

No runtime change is authorized by this design update.