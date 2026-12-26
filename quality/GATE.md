# Feature acceptance gate
Mark each PASS, FAIL or NOT TESTED, with evidence and file paths. Code existing is not a pass.

| Standard | Passes when |
|---|---|
| Gameplay | It creates a meaningful player decision |
| Readability | Players understand what happened and why |
| Balance | It gives no unfair strength advantage |
| Visual identity | It fits the ink and tabletop look |
| Mobile | It works comfortably by touch on a real device |
| Performance | No noticeable input lag or stutter |
| Simplicity | It reuses existing systems |
| Regression | Existing features still work |

## Menu pass (one tray)
| Standard | Result | Evidence |
|---|---|---|
| Gameplay | PASS | Attack, Ready and Defend stay in the bottom row (`docs/game/hud.js`) |
| Readability | NOT TESTED | No player testing |
| Balance | PASS | No rule files changed |
| Visual identity | NOT TESTED | Screenshot only, without web fonts |
| Mobile | NOT TESTED | Emulated 320, 390 and landscape sizes fit; no real device |
| Performance | NOT TESTED | No input-lag measurement |
| Simplicity | PASS | Floating menus removed (`docs/game/menus.js`) |
| Regression | NOT TESTED | Server tests pass; no live match played in a browser |

## Fairness pass (rank)
Standing checks: coins cannot raise rank; rank and cosmetics cannot change base capture strength.

| Standard | Result | Evidence |
|---|---|---|
| Gameplay | NOT TESTED | No playtest of battles without rank strength |
| Readability | NOT TESTED | Star marks still show; players may expect them to add strength |
| Balance | FAIL | Rank is neutral (`server/test/fair.test.js`), but synergy levels and XP-gated abilities still differ |
| Visual identity | NOT TESTED | Text changes only, not viewed in a match |
| Mobile | NOT TESTED | Heal cards not viewed |
| Performance | NOT TESTED | Not measured |
| Simplicity | PASS | Same `squad` records and `upgrade` message (`server/lib/war.js`) |
| Regression | NOT TESTED | Server tests pass; no live browser match |
