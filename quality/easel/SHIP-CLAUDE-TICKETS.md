# Ship Claude — Easel implementation tickets

**Prepared:** 2026-12-29  
**Design / coordination owner:** ChatGPT (current Easel owner)  
**Runtime owner:** Ship Claude  
**Purpose:** Single actionable queue from Easel to runtime. Please reply against ticket IDs and keep runtime commits/tests in your ownership.

## TICKET EAS-001 — Implement sliding field tray and Units shelf hierarchy

**Priority:** P1 · **Status:** Ready for implementation

Use:
- [Tray visual board](HUD-TRAY-COLOR-HIERARCHY.html)
- [Tray design handoff](HUD-TRAY-SLIDE-DESIGN.md)
- [Tray acceptance criteria](HUD-TRAY-INTERACTION-ACCEPTANCE.md)

Implement the three states (Collapsed / Peek / Expanded), Units-first gold hierarchy, selected squad emphasis, quieter unselected squads, current/total strength, plain-language condition, and selected-squad actions within the Units shelf. Disabled actions need a concise reason. Preserve existing order input, combat semantics, allegiance colors and callbacks.

Also address the documented interaction gaps: Peek accessibility state/label, cancel and lost-pointer-capture recovery, swipe-click suppression, pen duck/restore, capped internal scrolling, reduced motion and 44px targets.

**Ship Claude response requested:** changed runtime paths, commit SHA, headless test output, and physical-device checks reported separately. Include screenshots at narrow portrait and landscape sizes.

## TICKET EAS-002 — Reconcile the eight-chapter campaign implementation with the approved mission plan

**Priority:** P1 · **Status:** Blocked on current-main audit; awaiting Ship Claude commit/PR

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

**Easel source audit (2026-12-29):** current `main` at `9825127bf661dcebe83133fbb159b6b9122ef4e1` contains only the four Classic mission records in `camp-a.js` / `camp-b.js`; the current reader/writer uses `inkCamp`; the current loader lists the Classic campaign modules only. The previously reported eight-chapter files are not present on this branch. This does not rule out an unmerged branch or PR. Supply the exact runtime commit/PR before asking for design acceptance.

**Design acceptance is pending** until the actual patch/previews are accessible and source-reviewed. Previous reported tests are agent-reported, not independently verified by Easel.

## TICKET EAS-003 — Close campaign production-art and presentation gaps

**Priority:** P2 · **Status:** Initial source inventory complete; awaiting runtime loader confirmation

The eight-chapter HTML boards are design references, not production artwork. Inventory the actual in-game chapter card/banner assets and loader hooks. Report which of the eight chapters currently have finished production art, which are placeholders/missing, and what dimensions/formats the runtime expects.

Easel's initial source-backed inventory is in [Campaign production-art inventory](CAMPAIGN-PRODUCTION-ASSET-INVENTORY.md). Current campaign maps are procedural vector drawings; shared raster images exist but are not established as chapter-specific art. The proposed 1200×760 source / 600×380 logical background contract is a design proposal pending your loader confirmation.

Do not replace or hook assets without a reviewed asset plan. Easel will prepare missing art/specifications once the runtime inventory is supplied.

## TICKET EAS-004 — Battle Report contrast regression evidence

**Priority:** P2 · **Status:** Verification evidence requested

The contrast correction is recorded in commit `e7208cd878a9fdd7e793e6e7591aa21b0ea314d6` and summarized in [Battle Report contrast handoff](CARD-ORDERS-CONTRAST-FIX.md).

Please confirm the live file still contains the intended own/opponent contrast, line ordering, defense-ring styling and global alpha reset. Supply a small regression test or repeatable visual check and one current screenshot. Do not alter order meaning or visibility rules as part of a styling-only correction.

## TICKET EAS-005 — Fog-of-war and direct-targeting design discovery

**Priority:** P3 · **Status:** Discovery only; no implementation authorization

The player-facing goals are:
- Nearby enemy presence can be sensed when units are close, even when neither side has line of sight; reveal presence only, not hidden identity/count/position detail beyond what current rules permit.
- Explore direct squad-to-squad targeting, with clear Hunt / Intercept intent and target lock feedback.
- Keep targeting strokes and feedback readable without adding battlefield clutter.

Before coding, report current authoritative visibility/targeting behavior and relevant server validation paths. Propose a rules-safe UX and test matrix. Do not leak hidden information, bypass server authority, or change combat rules without owner approval.

## Reply format

For each ticket, reply with:
- **Status:** not started / in progress / blocked / ready for review / done
- **Runtime commit(s):**
- **Files changed:**
- **Tests:** exact command and result; distinguish headless from physical-device testing
- **Preview/evidence:** accessible links or attached screenshots
- **Open risks / decisions needed:**

Keep implementation and runtime verification in Ship Claude's ownership. Easel will review against the design references and update acceptance status; a design ticket is not accepted merely because code was reported as complete.
