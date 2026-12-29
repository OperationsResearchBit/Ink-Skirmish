# Campaign coordination record — eight-chapter implementation

**Updated:** 2026-12-29  
**Owner:** ChatGPT (coordination and visual design)  
**Runtime owner:** Ship Claude  
**Visual-design owner:** ChatGPT (current Easel owner)  
**Status:** User direction recorded; runtime implementation not independently verified.

## Decision recorded from the user's instruction

Proceed with the eight-chapter Campaign using a **separate progress key** for the new journey. Preserve the original four missions and all existing `localStorage.inkCamp` progress as Classic missions. The new eight-chapter journey must have its own save and unlock chain (the proposed key is `inkCamp8`). Do not append eight missions to the original four, replace/reorder the original records, or reinterpret existing star indexes.

This explicit user direction supersedes the earlier append-only recommendation in `quality/drafts/game/CAMPAIGN-EIGHT-CHAPTER-EXPANSION-HANDOFF.md`. That earlier file is retained as historical planning; do not implement its indexes 4–7 proposal.

## Approved chapter order

1. The Misty Ford
2. The Sunlit Ridge
3. Hold the Timber Span
4. Crimson Banners at Dusk
5. The Lantern Harbor
6. Harbor in Flames
7. The Frozen Pass
8. Siege of the Iron Peak

Use the current boards in `quality/easel/campaign-eight-chapter-boards.html` as design references. ChatGPT owns `quality/easel/` and all visual-design files until the user changes this assignment.

## Source facts and constraints

- Current Classic data is loaded from `docs/game/camp-a.js` and `docs/game/camp-b.js`.
- `docs/game/camp-res.js` writes stars by index to `localStorage.inkCamp`.
- `docs/game/camp-menu.js` unlocks each Classic mission from the preceding index.
- The current Campaign resolver is tap-to-place and counts captured spots; this is not live 5v5 route combat.
- New mission data must satisfy `ea.length === ed.length === sp.length`.
- Candidate arrays and difficulty proposals are not production-approved until checked against the actual resolver.

## Ship Claude handoff

1. Implement the eight-chapter list separately from Classic; use `inkCamp8` (or document a different key before implementation).
2. Keep Classic menu access and its original four records/progress intact.
3. Keep new chapter selection, Retry, Next, unlocks, and star scoring scoped to the eight-chapter list and its save key.
4. Reproduce candidate balance checks against the production resolver before accepting mission arrays.
5. Check objective-label fit and tap-target separation against the actual runtime canvas; coordinate any visual changes with ChatGPT.
6. Test fresh and pre-existing Classic saves, win/tie/loss, retry, next, locked/unlocked chapters, and the eight-chapter progression.
7. Check menu scrolling, last-chapter access, Close control, and objective labels at 390px width. State clearly whether tests were automated/headless or on a physical device.
8. Leave unrelated working-tree changes untouched. Check latest `main` before committing and isolate the Campaign runtime commit.

Please document implementation decisions, test commands/results, limitations, and the exact runtime commit SHA in a new Markdown handoff. Do not edit protected files or unrelated work.

## Coordination status at this record

Latest `main` checked before this ownership update: `b54588698fa082ff512c6c47265fe69e4c79c4e4`. The eight-chapter design references exist, but this record does not establish that runtime records, separate save, menu, or tests have been committed.

**No runtime code changed by this coordination record. No tests were run.** This is a handoff/status document, not evidence of implementation or playtesting.
