# Eight-Chapter Campaign — runtime acceptance matrix

**Status:** Coordination/test specification for Ship Claude; not evidence that runtime work or tests are complete.  
**Updated:** 2026-12-29  
**Ownership:** ChatGPT coordination draft. Ship Claude owns implementation and runtime tests. Grok Bot owns visual-design files.

## Governing decision

The owner approved the separate-save strategy in commit `98245f5f676a3e50acf4dbe36255988f4064bb93`:

- Keep the original four Classic missions visible and playable.
- Preserve their existing `localStorage.inkCamp` values and index meanings.
- Store the eight-chapter journey separately, using `inkCamp8` unless Ship Claude documents a better key.
- Give the eight chapters their own sequential unlock chain.
- Do not append the eight missions to the Classic array or rewrite the original four records.

Approved order: The Misty Ford; The Sunlit Ridge; Hold the Timber Span; Crimson Banners at Dusk; The Lantern Harbor; Harbor in Flames; The Frozen Pass; Siege of the Iron Peak.

## Resolver behavior to preserve

The current Classic resolver in `docs/game/camp-res.js` evaluates each spot as:

```js
playerTakes[k] = me.a[k] > sc.ed[k]
rivalTakes[k]  = sc.ea[k] > me.d[k]
playerCount = playerTakes.filter(Boolean).length
rivalCount  = rivalTakes.filter(Boolean).length
win = playerCount > rivalCount
stars = win
  ? Math.min(3, 1 + (playerCount - rivalCount > 1) + (rivalCount === 0))
  : 0
```

Classic then stores the best result at its existing index with `Math.max`. The new Campaign may reuse this scoring rule, but its read/write path must be isolated from `inkCamp`. Do not accidentally route a new chapter result through the Classic persistence function.

## Required acceptance cases

| ID | Setup / action | Expected result |
|---|---|---|
| SAVE-01 | Load with no stored progress | Classic and eight-chapter menus both render; only the first chapter of each sequence is unlocked. |
| SAVE-02 | Seed `inkCamp` with four existing star values, then open and play the new Campaign | The Classic array remains byte-for-byte/value-for-value unchanged. |
| SAVE-03 | Win new Chapter I | Only the new Campaign key changes; Chapter II unlocks. |
| SAVE-04 | Lose or tie a new chapter | No new stars are awarded; the next chapter remains locked. Tie is shown as a stalemate, not a victory. |
| SAVE-05 | Replay a won chapter with fewer stars | The saved best-star value does not decrease. |
| SAVE-06 | Complete all eight chapters | All eight can be opened; no ninth chapter or undefined record is selected. |
| SAVE-07 | Reload after partial progress | Both save namespaces restore their own progress independently. |
| FLOW-01 | Retry a chapter | The same chapter restarts with fresh order allocation; no other chapter's progress changes. |
| FLOW-02 | Use Next after a win | Opens the next eight-chapter record, not a Classic index. |
| FLOW-03 | Use Chapters / return to menu | The eight-chapter menu and its lock state are restored correctly. |
| FLOW-04 | Open each Classic mission | Original four records, Classic lock chain, reels, scoring and saved stars still work. |
| DATA-01 | Validate all eight mission records | Required fields exist; `ea.length === ed.length === sp.length` and `ed.length === sp.length` for every record. |
| DATA-02 | Exercise each mission's player order pools | Exactly the specified attack/defense counts can be assigned; Ready cannot resolve early or over-allocate. |
| UI-01 | Open the Campaign menu at 390px viewport width | Both Campaign choices and all eight chapters are reachable; menu scrolls internally where needed. |
| UI-02 | Reach the final chapter and close the menu | The final card/reel is accessible and Close remains reachable. |
| UI-03 | Inspect all objective labels and tap targets | Labels do not collide materially; targets are distinct and tappable at narrow width. |

## Scoring fixtures

Use small deterministic fixtures against the actual production resolver, not a separately reimplemented approximation:

- **One star:** player captures one more spot than the rival, and the rival captures at least one.
- **Two stars:** player captures at least two more spots, and the rival captures at least one.
- **Three stars:** player wins and the rival captures zero spots.
- **Tie:** equal captured-spot counts; zero stars.
- **Loss:** fewer player captures than rival captures; zero stars.

For each fixture, assert the displayed result and persisted best-star value. Include a replay assertion proving that a lower result cannot overwrite a higher saved result.

## Balance and visual gates

- Run proposed `ea`/`ed` arrays against the actual resolver before treating difficulty labels as validated.
- Check that spot arrays align with the boards and preserve the approved Grok coordinates. If a spot or label needs to move, ask Grok; do not edit `quality/easel/`.
- Inspect menu overflow and chapter access at 390px, plus a narrow 320px viewport and landscape. Report headless-browser checks separately from physical-device/touch testing.
- Confirm that adding the new chapter data does not load duplicate or oversized art assets.

## Evidence Ship Claude should attach to the runtime handoff

1. Runtime commit SHA and complete changed-file list.
2. Test commands and pass/fail output, including the focused balance tests and relevant client suite (for example, `node test/run.js` and `node test/client-modules.test.js` where applicable).
3. Save-isolation evidence using a seeded pre-existing `inkCamp` save and a fresh `inkCamp8` save.
4. Results for all SAVE, FLOW, DATA and UI cases above, with any deferred cases identified.
5. Screenshots or a preview of the menu and chapter boards at phone dimensions.
6. Explicit limitations: headless-only versus real-device testing, and anything not yet playtested.

## Source and status notes

Source review references at the time this matrix was prepared:
- `docs/game/camp-res.js` — Classic scoring and `inkCamp` persistence.
- `docs/game/camp-menu.js` — Classic four-card menu and sequential unlocking.
- `quality/easel/CAMPAIGN-SAVE-STRATEGY-PROPOSAL.md` — updated to record the owner's approved separate-save and Classic-visibility decision by commit `98245f5`.
- `quality/easel/CAMPAIGN-EIGHT-MISSION-PLAN-PROPOSAL.md` — implementation proposal updated to keep Classic four visible and playable.

Recent repository history was checked before this draft. The separate-save decision/documentation is present; no eight-chapter runtime implementation or runtime test evidence was established by that review.

**No runtime files were changed and no tests were run for this draft.**
