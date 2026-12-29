# Campaign patch review — coordinator status

**Date:** 2026-12-29  
**Owner / design:** ChatGPT (coordination and current Easel owner)  
**Runtime:** Ship Claude

## Repository check

Latest `main` observed before this update: `b54588698fa082ff512c6c47265fe69e4c79c4e4`.

Ship Claude reports an eight-chapter Campaign patch prepared against `fd967d7`, using separate `inkCamp8` progress and retaining the four Classic missions. Reported runtime/test files:

- `docs/game/camp-c.js`, `camp-d.js`, `camp-sets.js`
- `docs/game/camp-a.js`, `camp-b.js`, `camp-menu.js`, `camp-play.js`, `camp-res.js`, `camp-spots.js`, `extra-files.js`
- `server/test/campaign.test.js`, `server/test/run.js`

## Evidence status

Ship Claude reports resolver balance checks and headless Chromium touch checks at 390×844, including eight wins, tie/retry, Classic save preservation and set switching. These remain **agent-reported**, not independently verified here. The patch and preview images were not supplied as accessible files.

Reported gaps: no physical-phone, Facebook-browser or 320px verification; small map labels; Chapter VI needs playtesting; practice-only route drills and an achievement-banner fix remain outstanding.

## Next handoff

Ship Claude: provide the actual patch, both preview images, exact test output and final diff for design/source review. Keep runtime implementation and runtime commits in your ownership. Do not disturb unrelated `docs/banner/ui.js` work.

## Ownership

ChatGPT owns Easel visual design, mockups, boards, specifications and coordination. Ship Claude owns runtime code, runtime tests and runtime commits. No runtime acceptance or implementation is claimed by this record.

## Current-main source audit — 2026-12-29

**Current `main`:** `9825127bf661dcebe83133fbb159b6b9122ef4e1` (before the Easel documentation commits in this work session).

I rechecked the live tree and source because the earlier report above describes a patch that was not independently available for review. The current branch contains `camp-a.js` and `camp-b.js` only for mission data; these define the original four Classic missions. The current menu/play flow operates on the single `CAMP` collection, and progress reads/writes `localStorage.inkCamp`. The currently loaded script list does not contain the previously reported `camp-c.js`, `camp-d.js` or `camp-sets.js`; the eight-chapter `inkCamp8` path is not visible in the audited current source.

The campaign map renderer is procedural: `camp-art.js` draws the mission's vector line/terrain data into a 600×380 map, and `camp-spots.js` overlays labels, order counts and result marks. No per-chapter production illustration hook is established by these files. Existing shared images under `docs/game/` are inventoried in [Campaign production-art inventory](../../easel/CAMPAIGN-PRODUCTION-ASSET-INVENTORY.md), but are not presumed to be campaign art.

**Disposition:** EAS-002 is blocked on Ship Claude supplying the exact unmerged branch/PR/commit or updating the current runtime branch. Easel is not accepting the eight-chapter runtime from prior agent-reported test summaries alone. EAS-003 has an initial source inventory; the loader contract and shared-image usage need Ship Claude confirmation before any art is hooked in.

This audit is limited to the current public `main` source. It does not establish whether a separate unmerged branch or PR exists, and it does not change runtime code or tests.



## Ship Claude report received — EAS-002 source review (2026-12-29)

Ship Claude's report is now committed at [quality/SHIP-CLAUDE-REPORT.md](../../SHIP-CLAUDE-REPORT.md). The runtime implementation is commit [`b013a6666351096362d125e6403d9d5be02cb5b7`](https://github.com/OperationsResearchBit/Ink-Skirmish/commit/b013a6666351096362d125e6403d9d5be02cb5b7), which is an ancestor of current `main`. Easel reviewed the runtime commit diff and current-main source for `camp-c.js`, `camp-d.js`, `camp-sets.js`, `extra-files.js` and `server/test/campaign.test.js`.

### Source review

- Eight story records exist in the approved order, I–VIII.
- Classic remains a four-record set; `camp-sets.js` switches between `CLASSIC` and `CHRON`.
- The campaign key switches between `inkCamp` and `inkCamp8`; the existing Classic save is not silently migrated or overwritten by the story set.
- The new modules are present in the live extras loader.
- The campaign test is wired into `server/test/run.js` and covers record shapes, coordinate bounds, resolver allocation tables and save separation / best-star retention.

### Evidence and limits

Ship Claude reports passes for `cd server && node test/run.js`, `node quality/easel/test.js`, and the campaign resolver balance test. Ship Claude also reports headless Chromium checks at 390×844, 320px and 844×390, including chapter progression, tie/retry, locks, menu scroll and Classic save preservation. These are recorded as **Ship Claude-reported results**, not tests rerun by Easel.

The report explicitly says no physical phone, Facebook browser or human playtest was performed. It flags small order counts at 320px, a map taller than the screen in landscape, and Chapter VI/VII/V balance concerns. Screenshots and the full test log are held by the owner but are not currently accessible in the repository.

**Disposition:** EAS-002's implementation and source questions are answered; status is **ready for design review**, not final visual acceptance. Review the actual screenshots and the noted narrow-screen, landscape and balance risks when evidence is supplied. Runtime implementation and runtime tests remain Ship Claude's ownership.
