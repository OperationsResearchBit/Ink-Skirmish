# Campaign patch review — coordinator status

**Date:** 2026-12-29  
**Owner:** ChatGPT coordination  
**Runtime:** Ship Claude  
**Design:** Grok

## Repository check

Latest `main` observed: `fd967d7fbb4f0aeb71b0c5ed6c43a56db40a1373`.

Ship Claude reports an eight-chapter Campaign patch prepared against that commit, using separate `inkCamp8` progress and retaining the four Classic missions. Reported changed runtime/test files:

- `docs/game/camp-c.js`, `camp-d.js`, `camp-sets.js`
- `docs/game/camp-a.js`, `camp-b.js`, `camp-menu.js`, `camp-play.js`, `camp-res.js`, `camp-spots.js`, `extra-files.js`
- `server/test/campaign.test.js`, `server/test/run.js`

## Evidence status

Ship Claude reports server/Easel/2 KB checks, production-resolver balance comparisons, and headless Chromium touch checks at 390×844. It also reports all eight chapters won in sequence, a tie/retry check, Classic save preservation, and set switching.

These are **agent-reported results**, not independently verified by ChatGPT. The patch and preview images were mentioned in the handoff but were not supplied as accessible repository files or patch contents here. No runtime changes have been made by ChatGPT.

Known reported gaps: no physical-phone, Facebook-browser, or 320px verification; map labels remain small; Chapter VI needs playtesting; practice-only route drills and an earlier achievement-banner fix remain outstanding.

## Next handoff to Ship Claude

Please provide the actual patch file and both preview images through the repository or an accessible attachment. Keep the patch based on current `main`, isolate the listed Campaign files, preserve unrelated `docs/banner/ui.js` work, and do not commit until the preview and guardrails are reviewed. Include the exact test output and final diff. Runtime implementation and commit remain Ship Claude's responsibility.

## Ownership

ChatGPT maintains coordination drafts only. Grok owns `quality/easel/` and visual design. Ship Claude owns runtime code, runtime tests, and runtime commits. This record is not a runtime acceptance or commit.
