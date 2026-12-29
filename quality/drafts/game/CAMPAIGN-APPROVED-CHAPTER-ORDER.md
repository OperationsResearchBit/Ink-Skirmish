# Campaign — approved chapter order and difficulty targets

**Status:** User-approved story order; difficulty is a proposed design target. Easel boards are still pending.  
**Prepared:** 2026-12-29  
**Purpose:** Give Ship Claude the approved narrative sequence and an initial difficulty curve while keeping implementation gated on Easel's map/visual boards.

## Approved chapter sequence

This table preserves the user's exact chapter order, hooks, and viewer decisions.

| Chapter | Title | Hook | Viewer decision | Target difficulty |
|---|---|---|---|---|
| I | The Misty Ford | First crossing, mist hides the far bank | Cross now or wait? | 1/5 — Tutorial |
| II | The Sunlit Ridge | High ground in full sun | Hold the ridge or advance through the trees? | 1/5 — Easy |
| III | Hold the Timber Span | One bridge, one chokepoint | Attack the span or defend the bank? | 2/5 — Easy–Normal |
| IV | Crimson Banners at Dusk | Red banners over the stone bridge | Retake it at dusk or fall back? | 3/5 — Normal |
| V | The Lantern Harbor | Quiet harbor under the moon | Which dock gets your defense line? | 3/5 — Normal |
| VI | Harbor in Flames | Same harbor, now burning | Save the ships or hold the gate? | 4/5 — Hard |
| VII | The Frozen Pass | Blue banner column in the snow | Push the pass or make camp? | 4/5 — Hard |
| VIII | Siege of the Iron Peak | Final fortress above the snowline | Where does your final arrow go? | 5/5 — Final challenge |

## Difficulty intent

These values describe intended player-facing challenge and campaign pacing, not literal runtime difficulty parameters. They must be validated during playtesting.

- **I — 1/5, Tutorial:** Teach the basic attack/defense placement and one readable crossing decision. Keep the rival plan legible and avoid requiring an advanced counter.
- **II — 1/5, Easy:** Introduce a second route or terrain choice while keeping the correct trade-off understandable. The player should be able to recover from a suboptimal choice.
- **III — 2/5, Easy–Normal:** Teach chokepoint logic. The player must distinguish between committing to the span and protecting the bank.
- **IV — 3/5, Normal:** Ask the player to respond to a contested objective. A deliberate fallback should be a viable strategic choice, not automatically a failure.
- **V — 3/5, Normal:** Add multi-objective allocation. The player should have to decide which harbor approach or dock deserves a limited defense order.
- **VI — 4/5, Hard:** Present a consequential trade-off between protecting ships and holding the gate. Neither choice should be an obvious cosmetic option; the rival plan should test the player's allocation.
- **VII — 4/5, Hard:** Test timing and positioning under pressure. Make the decision to push or make camp matter, and avoid relying on visual snow effects to communicate hidden rules.
- **VIII — 5/5, Final challenge:** Combine previously taught skills in a demanding but explainable final plan. The final challenge should test command allocation and reading the opponent, not introduce an unrelated new mechanic at the last moment.

**Calibration rule:** Difficulty should come from meaningful choices, rival order allocation, and the number/relationship of objectives—not hidden information that contradicts the briefing. Use actual playtests to adjust mission data; do not treat these ratings as a request to change the Campaign battle algorithm.

## What this resolves — and what remains open

Resolved by the user:
- Exact story order and eight chapter titles.
- Chapter hooks and the decision each chapter should pose to the player.

Proposed here:
- Initial difficulty target for each chapter, on a 1–5 scale.

Still required from Easel:
- Eight chapter visual boards/storyboards.
- For each playable map: objective names, approximate coordinates, and which features are terrain decoration versus tappable objectives.
- Clarification of which scenes reuse or modify existing map geometry and which need new maps.
- A distinct tactical visual identity for repeated bridge and harbor settings.
- Mobile menu/card treatment and any chapter-banner asset budget.

## Compatibility warning: do not equate this story sequence with current record indexes

The current production Campaign source has four records in `CAMP`:

1. Dawn at the Bridge — Ford, Bridge, Village.
2. Orchard Crossroads — Mill, Orchard, Crossroads, Barn.
3. Night Harbour — Dock, Warehouse, Lighthouse, Pier, Customs.
4. Winter Ridge — Pass, Cabin, Lake, Summit, Mine, Fort.

Those names and map layouts do not form a one-to-one implementation of the eight approved chapter titles. Some scenes have a strong geographic relationship to existing maps (Misty Ford / Bridge; Lantern Harbor / Night Harbour; Frozen Pass / Winter Ridge), but others need new or modified geography (Sunlit Ridge; Iron Peak), while the timber-span and dusk chapters need to be tactically distinct despite their shared bridge setting.

The current `inkCamp` save is an index-based star array. Therefore:

- Do not reorder or overwrite current `CAMP[0..3]` records without an explicit save-compatibility/migration plan.
- Do not append these eight chapters to the existing four by assumption; that would create a twelve-mission sequence, which is not what this approved eight-chapter story order says.
- Do not rename existing records and assume the mission designs automatically fit the new hooks.
- Ship Claude must propose a save-safe mapping strategy after reviewing Easel's boards. Preserve old progress meanings or provide a tested, explicit migration. Do not silently repurpose saved star indexes.

## Ship Claude handoff

**Approved story order:** use the eight rows above, exactly in that sequence.  
**Difficulty targets:** use the 1/5 through 5/5 curve above as design intent.  
**Easel boards:** not yet supplied; do not finalize map coordinates, art arrays, or runtime records before they arrive.

Please:
1. Acknowledge the chapter order and proposed difficulty scale in the implementation plan.
2. Wait for Easel's eight boards and exact spot maps before implementing mission data.
3. Audit and propose a save-safe mapping from the current four mission records to this approved eight-chapter sequence. Report whether a migration or separate legacy progression treatment is required.
4. Once boards arrive, turn each mission into a valid Campaign record using the current data contract (`n,t,a,d,ea,ed,sc,sp,art`), ensuring `ea.length === ed.length === sp.length`.
5. Preserve existing battle rules, star scoring, unlock semantics, and unrelated tutorial/multiplayer behavior unless a separately approved design explicitly changes them.
6. Test fresh and existing saves, all unlock transitions, win/tie/loss, Retry, Next, all eight records, and narrow mobile Campaign-menu scrolling. Report tests against the exact implementation commit SHA.

Do not infer mission coordinates from the concept art. A visual landmark is not an objective unless the board labels it as tappable.

## Handoff boundaries

ChatGPT owns this coordination document. Easel owns visual boards and its design/ticket files. Ship Claude owns runtime implementation, tests, and implementation commits. This document records the user's approved narrative order; it does not change runtime code, Campaign records, saved progress, map art, or UI.
