# Eight-mission implementation plan — proposal

**Status:** Proposal. Do not start runtime work until the owner decides the save strategy in `CAMPAIGN-SAVE-STRATEGY-PROPOSAL.md`. Assumes the recommended separate `inkCamp8`.

Ordered steps:

1. Add a pure balance test beside the existing tests, exercising `docs/game/camp-res.js` as described in `CAMPAIGN-BALANCE-TEST-PROPOSAL.md`. Report mismatches before using candidate arrays.
2. Add `docs/game/camp-eight.js` with the eight records in approved order. Contract: `n,t,a,d,ea,ed,sc,sp,art`. Use the board names and coordinates. Keep `ea`, `ed` and pools as candidates until balance is accepted.
3. Load `camp-eight.js` from `docs/game/files.js`, after `camp-b.js`.
4. In `docs/game/camp-play.js`, let `campPlay` open a record from the eight-chapter list without changing `campResolve` or the star formula. Keep Retry, Next and Chapters working inside that list.
5. In `docs/game/camp-menu.js`, add the eight-chapter entry. Do not rewrite `inkCamp`. Unlock chapter i of the new list from the new key only.
6. In `docs/game/reel.js` and `docs/game/reel-button.js`, point a new chapter's reel at the eight-chapter record and its own lock. Leave classic reels on `CAMP` and `inkCamp`.
7. Check `docs/game/camp-spots.js` label fit for Riverside Track (y=325) and South Ford (y=315) before treating board coordinates as final runtime positions. Do not move objectives without a design decision.
8. Verify fresh and existing `inkCamp` saves, unlocks, win/tie/loss, and the menu at 390 px. Do not claim phone or multiplayer checks that were not run.

If the owner chooses migration instead, stop and rewrite this plan. Do not replace `CAMP[0..3]` under this proposal.
