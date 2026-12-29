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

## Menu pass 2 (My dots inside the tray)
| Standard | Result | Evidence |
|---|---|---|
| Gameplay | PASS | Ready pressed in headless Chromium and the match reached results (`docs/game/hud.js`) |
| Readability | NOT TESTED | No player testing |
| Balance | PASS | This change touches no rule files |
| Visual identity | NOT TESTED | Headless screenshots only, no real device |
| Mobile | NOT TESTED | Emulated 390x844, 320x568, 844x390: buttons stay uncovered. Landscape panel hides most of the map. No real touch |
| Performance | NOT TESTED | Input lag not measured |
| Simplicity | PASS | Reuses `#mpanel` (`docs/game/menus.js`, `dots.js`) |
| Regression | NOT TESTED | Server tests and one bot match pass; 5v5 rooms, Ability tab and doctrine choice not exercised |

## Healing removal
| Standard | Result | Evidence |
|---|---|---|
| Gameplay | NOT TESTED | No playtest |
| Readability | NOT TESTED | Card text viewed in emulation only |
| Balance | PASS | Coins cannot change wounds or rank (`server/test/fair.test.js`); synergy gap above remains |
| Visual identity | NOT TESTED | No real device |
| Mobile | NOT TESTED | Emulated screen only |
| Performance | NOT TESTED | Not measured |
| Simplicity | PASS | Purchase path removed (`server/lib/war.js`, `conn.js`) |
| Regression | NOT TESTED | Server tests only for wounds and rank |

## One weak synergy
| Standard | Result | Evidence |
|---|---|---|
| Gameplay | NOT TESTED | No playtest of the pick |
| Readability | NOT TESTED | Unrevealed synergies show as ??? |
| Balance | FAIL | Much smaller, but history still gives an edge (`server/lib/dots.js`) |
| Visual identity | NOT TESTED | No real device |
| Mobile | NOT TESTED | Emulation only |
| Performance | NOT TESTED | Not measured |
| Simplicity | PASS | Same synergy records and tray panel |
| Regression | NOT TESTED | Server tests; one emulated pick |

## Drift cleanup (3754890)
| Standard | Result | Evidence |
|---|---|---|
| Gameplay | NOT TESTED | No playtest |
| Readability | NOT TESTED | No screen changes |
| Balance | PASS | No combat files changed; `server/test/fair.test.js` passes |
| Visual identity | NOT TESTED | No visual changes |
| Mobile | NOT TESTED | No device |
| Performance | NOT TESTED | Not measured |
| Simplicity | PASS | Reuses `applyDrift` (`server/lib/dots.js`) |
| Regression | PASS | Server and link tests pass |

## Quick Play ladder hardening (on 122f296)
| Standard | Result | Evidence |
|---|---|---|
| Gameplay | NOT TESTED | No playtest of the ladder |
| Readability | NOT TESTED | Painter XP and ladder rating labelled separately; no player testing |
| Balance | PASS | No combat or capture files changed; rating is not read by either (`server/lib/ladder.js`) |
| Visual identity | NOT TESTED | Headless Chrome screenshots, without web fonts |
| Mobile | NOT TESTED | Emulated 390x844 and 844x390; no real phone |
| Performance | NOT TESTED | Not measured |
| Simplicity | PASS | Same wallet record and existing footer (`docs/game/homeextra.js`) |
| Regression | PASS | `node server/test/run.js`; two-browser Quick play, bot match and 5v5 room on a local server |

Not covered: live deployment play, Supabase persistence, one person using two wallets. Teams fill by headcount, not skill.


## Muster pre-match introductions (implementation on 3a7c75d)
| Standard | Result | Evidence |
|---|---|---|
| Gameplay | NOT TESTED | Pre-match identity context only; no player playtest |
| Readability | NOT TESTED | Roster layout implemented; no screenshot or player test |
| Balance | PASS | No combat, capture, order-resolution or rating formulas changed |
| Visual identity | NOT TESTED | Reuses banner palette, pattern and emblem data; no browser visual validation |
| Mobile | NOT TESTED | Responsive CSS authored for portrait and landscape; no device validation |
| Performance | NOT TESTED | No browser performance measurement |
| Simplicity | PASS | Uses existing nick, banner, ladder tier, earned labels, doctrine and synergy data |
| Regression | PASS | Full server suite including `muster.test.js` passed in GitHub Actions run [52416083372](https://github.com/OperationsResearchBit/Ink-Skirmish/actions/runs/52416083372), commit `92c497e` |
| Data exposure | PASS | Server sends an allowlisted roster projection; no token, coins, XP, wallet history or recovery data |

## Connection notice split (net.js into net.js and netnotice.js)
| Standard | Result | Evidence |
|---|---|---|
| Gameplay | NOT TESTED | No behavior change intended; no playtest |
| Readability | PASS | Notice markup identical before and after in headless Chrome |
| Balance | PASS | No combat, capture or server files changed |
| Visual identity | NOT TESTED | No real device, without web fonts |
| Mobile | NOT TESTED | Emulated 390x844 only |
| Performance | NOT TESTED | Not measured |
| Simplicity | PASS | Code moved as is (`docs/game/netnotice.js`, loaded before `net.js` by `boot.js`) |
| Regression | NOT TESTED | `node server/test/run.js` passes; simulated refused connection shows no page errors; no live match |

## File splits (practice frame, army unlock buttons, march tap)
| Standard | Result | Evidence |
|---|---|---|
| Gameplay | PASS | Headless Chrome: march tap sends the same messages; practice dot is stopped by the guard as before |
| Readability | PASS | Army builder markup and screenshot identical before and after |
| Balance | PASS | No rule, combat or server files changed |
| Visual identity | NOT TESTED | No real device, without web fonts |
| Mobile | NOT TESTED | Emulated 390x844 only |
| Performance | NOT TESTED | Not measured |
| Simplicity | PASS | Code moved into `docs/practice/frame.js`, `docs/units/unlock.js`, `docs/game/tapmarch.js` |
| Regression | NOT TESTED | `node server/test/run.js` passes; no live match; march tap tested with stubbed march data |

## Muster card fits between status bar and tray (plus loader split: boot.js, files.js)
| Standard | Result | Evidence |
|---|---|---|
| Gameplay | NOT TESTED | No playtest |
| Readability | PASS | Before: card header hidden under the status bar. After: title and rosters shown (headless Chrome screenshots, local Quick Play) |
| Balance | PASS | No rule or server files changed |
| Visual identity | NOT TESTED | Without web fonts |
| Mobile | NOT TESTED | Emulated 390x844, 320x568, 844x390, 768x1024: close and reopen are hit-testable. Landscape card is short and scrolls. No real phone |
| Performance | NOT TESTED | Not measured |
| Simplicity | PASS | Same card (`docs/game/muster.js`), sized from `#htop` and `#hdock` |
| Regression | NOT TESTED | Server tests pass; Quick Play and 5v5 pages load the same scripts in the same order; 5v5 room not played |

## Compact Muster card in phone landscape
| Standard | Result | Evidence |
|---|---|---|
| Gameplay | NOT TESTED | No playtest |
| Readability | NOT TESTED | 844x390, 667x375, 932x430: all ten rows visible, no text cut with long test names. Meta text is 9px; no real phone |
| Balance | PASS | No rule or server files changed |
| Visual identity | NOT TESTED | Without web fonts |
| Mobile | NOT TESTED | Emulation only. 568x320 shows 6 of 10 and cuts labels; 320x568 portrait shows 8 of 10; both scroll |
| Performance | NOT TESTED | Not measured |
| Simplicity | PASS | CSS only (`docs/game/muster.js`) |
| Regression | NOT TESTED | Server tests pass; close button hit-testable at seven sizes; no live 5v5 |


## Narrow landscape Muster CSS isolation
| Standard | Result | Evidence |
|---|---|---|
| Gameplay | NOT TESTED | Informational overlay only |
| Readability | NOT TESTED | Narrow portrait-only sizing no longer overrides the compact landscape row sizing; visual result still requires browser/device check |
| Balance | PASS | CSS-only change |
| Visual identity | NOT TESTED | No visual validation |
| Mobile | NOT TESTED | 320px-wide landscape still needs viewport and real-device validation |
| Performance | NOT TESTED | Not measured |
| Simplicity | PASS | Existing media query scoped to portrait; no new component or state |
| Regression | NOT TESTED | Awaiting CI after commit |

## Fighter art compressed (fighters.png to fighters.webp)
| Standard | Result | Evidence |
|---|---|---|
| Gameplay | PASS | Looks only; no game logic changed |
| Readability | PASS | Enlarged before/after comparison shows no visible difference; transparency identical, mean colour difference 1.26 of 255 |
| Balance | PASS | No rule or server files changed |
| Visual identity | PASS | Same art |
| Mobile | NOT TESTED | No real phone |
| Performance | NOT TESTED | 1,474 KB to 168 KB; load time on a phone not measured |
| Simplicity | PASS | One file swapped (`docs/units/runner.js`) |
| Regression | NOT TESTED | Quick Play and 5v5 pages load and draw it in headless Chrome; server tests pass |


## Six-dot Codex shelf formation
| Standard | Result | Evidence |
|---|---|---|
| Gameplay | NOT TESTED | Six distinct unlocked shelf entries can be selected for a saved formation; no battlefield deployment connection is claimed |
| Readability | NOT TESTED | Six numbered slots and per-dot remove controls authored in `docs/units/vault.js`; needs browser visual review |
| Balance | PASS | Collection selection only; no combat, order, capture or server rules changed |
| Visual identity | NOT TESTED | Uses the existing parchment Codex palette; no device screenshot review |
| Mobile | NOT TESTED | Responsive card and horizontal shelf are present; touch targets and narrow landscape need physical-device checks |
| Performance | NOT TESTED | No runtime measurement |
| Simplicity | PASS | Reuses the existing `UNITS` shelf and local storage; no new combat registry |
| Regression | NOT TESTED | Client-side Vault interaction has not yet been exercised in a browser; server CI is not evidence for this UI |


## Architecture size rule: 2 KB per JavaScript module

The accepted scope is **all JavaScript modules under `docs/`**, with a maximum of **2,048 bytes per file**. The `server/` directory is explicitly exempt in `ARCHITECTURE.md`; the former full-repository count incorrectly included exempt server files.

| Check | Result | Evidence |
|---|---|---|
| Docs JavaScript inventory | PASS | Commit `dbf9c48`: 260 JavaScript files under `docs/`, zero above 2,048 bytes (recursive Git tree file sizes) |
| Unit disk, unlock and link splits | PASS | `docs/units/disk-data.js`, `disk-face.js`, `unlock-card.js`, `link-draw.js`, `link-plan.js`; entry files remain below limit |
| Ink and live presentation splits | PASS | `docs/ink-flow/glue-frame.js`, `docs/game/live-render.js` |
| Drawer and battle-story splits | PASS | `docs/game/drawers-gear.js`, `drawers-playback.js`, `battle-story.js` |
| Helper load order and JS syntax | PASS | `server/test/client-modules.test.js` parses all client JS, checks the 2,048-byte cap and confirms all split-loader helper paths exist; actual browser execution remains NOT TESTED |
| Real-device behavior | NOT TESTED | No physical Android/iOS device validation was performed |
| Server modules | EXEMPT | Server JavaScript is outside the documented 2,048-byte client-module scope |


## File-split load and planning regression (3070b54)

Claude reports that the load and planning crashes introduced around the file splits were resolved by commit [3070b54](https://github.com/OperationsResearchBit/Ink-Skirmish/commit/3070b54). This records that specific regression as resolved; it does not certify the full release gate or replace current server/browser/device evidence.

| Standard | Result | Evidence |
|---|---|---|
| Gameplay | PASS (limited) | Load and planning crashes from the file splits reported resolved in `3070b54`; later Quick Play emulation on `b85c5fb` reached results. |
| Readability | NOT TESTED | No new-player comprehension evidence. |
| Balance | NOT TESTED | No balance evidence is established by a crash fix. |
| Visual identity | NOT TESTED | No visual validation recorded for this fix. |
| Mobile | PARTIAL | Quick Play reached results in emulated 390px portrait and landscape on `b85c5fb`; no physical-device test. |
| Performance | NOT TESTED | No input-lag or performance measurement. |
| Simplicity | NOT TESTED | No independent architecture review recorded. |
| Regression | PARTIAL | Quick Play emulation passed, but the current server suite is failing; 5v5 and live full-match checks remain open. |

## Campaign labels and order-mode highlight (EAS-002 follow-up)
| Standard | Result | Evidence |
|---|---|---|
| Gameplay | NOT TESTED | No playtest |
| Readability | NOT TESTED | No player testing; 320px screenshots reviewed, no label overlaps in headless Chromium |
| Balance | PASS | No rule or mission files changed |
| Visual identity | NOT TESTED | Headless screenshots without web fonts |
| Mobile | NOT TESTED | Emulated 320 and 390 only; no real device |
| Performance | NOT TESTED | Labels are placed every frame; not measured |
| Simplicity | PASS | Same canvas and buttons (`docs/game/camp-labels.js`, `camp-modes.js`) |
| Regression | PASS | `node server/test/run.js` and `node quality/easel/test.js` |

## Clean stroke
| Standard | Result | Evidence |
|---|---|---|
| Gameplay | NOT TESTED | No playtest |
| Readability | NOT TESTED | Radio line, lesson text and two drills; no player testing |
| Balance | NOT TESTED | Simulated 5v5, clean vs rough: 61% win, 8% loss. No coins or XP involved; no phone tuning |
| Visual identity | NOT TESTED | No real device |
| Mobile | NOT TESTED | Emulated 390x844 only |
| Performance | NOT TESTED | Not measured |
| Simplicity | PASS | Reuses capture strength (`server/lib/rules.js`, `clean.js`) |
| Regression | PASS | Server and Easel tests; one bot match to results. A rules test guard was moved inside 60px |
