# Eight-Chapter Campaign — visual boards ready for Ship Claude

**Status:** Visual board v1 committed; design handoff ready for technical audit.  
**Prepared:** 2026-12-29  
**Design owner:** ChatGPT, temporarily covering Easel until the user assigns a replacement AI.  
**Runtime owner:** Ship Claude.

## Deliverable

Eight responsive, map-first boards are committed here:

`quality/easel/campaign-eight-chapter-boards.html`

Open the [Eight Campaign Chapter Boards](campaign-eight-chapter-boards.html) in the repository.

Candidate order pools, rival attack/defense arrays, scout modes, representative perfect-play placements and exhaustive resolver-model counts are in [Campaign Mission Balance Proposals](CAMPAIGN-MISSION-BALANCE-PROPOSALS.md). Those setups are proposals, not production values; Ship Claude should reproduce the counts with a pure test.

The boards contain:
- All eight chapters in the user's exact approved story order.
- The approved hook and viewer decision on each chapter.
- Proposed 1–5 difficulty targets.
- Eight distinct 600 × 380 map compositions.
- 32 named tappable objectives with explicit coordinates.
- Clear distinction between objectives and decorative terrain.
- Mobile-responsive presentation and accessible SVG labels.
- A clear note that dashed lines are composition guides only, not movement paths. The current Campaign mechanic is tap-to-place objective orders.

The minimum objective-center spacing within any one board is 130 map units. The current hit radius is approximately 44 units per objective, so the minimum center spacing is larger than the 88-unit combined hit diameter. This is a geometric review only; it does not replace device touch testing or label-legibility checks.

## Approved story order and proposed difficulty

The eight chapter titles, hooks and viewer decisions below are from the user. Difficulty is the initial design target supplied for planning; it has not yet been playtest-calibrated.

| # | Chapter | Hook | Viewer decision | Target |
|---:|---|---|---|---|
| I | The Misty Ford | First crossing, mist hides the far bank | Cross now or wait? | 1/5 — Tutorial |
| II | The Sunlit Ridge | High ground in full sun | Hold the ridge or advance through the trees? | 1/5 — Easy |
| III | Hold the Timber Span | One bridge, one chokepoint | Attack the span or defend the bank? | 2/5 — Easy–Normal |
| IV | Crimson Banners at Dusk | Red banners over the stone bridge | Retake it at dusk or fall back? | 3/5 — Normal |
| V | The Lantern Harbor | Quiet harbor under the moon | Which dock gets your defense line? | 3/5 — Normal |
| VI | Harbor in Flames | Same harbor, now burning | Save the ships or hold the gate? | 4/5 — Hard |
| VII | The Frozen Pass | Blue banner column in the snow | Push the pass or make camp? | 4/5 — Hard |
| VIII | Siege of the Iron Peak | Final fortress above the snowline | Where does your final arrow go? | 5/5 — Final challenge |

## Proposed player order pools

Initial balance direction only; Ship Claude should test these against the actual capture rule before implementation.

| Chapter | Attack orders | Defense orders |
|---:|---:|---:|
| I | 1 | 1 |
| II | 1 | 1 |
| III | 2 | 1 |
| IV | 2 | 2 |
| V | 2 | 2 |
| VI | 4 | 3 |
| VII | 4 | 3 |
| VIII | 4 | 3 |

Candidate enemy attack/defense arrays (`ea` / `ed`) are now listed in `CAMPAIGN-MISSION-BALANCE-PROPOSALS.md`, aligned to the objective order in the boards. They remain unapproved candidate data until Ship Claude independently reproduces the balance counts and reports any degenerate or unfair setups. Do not invent adaptive rival behavior or change the Campaign resolver to force the target difficulty.

## Source-grounded constraints

The current Campaign implementation has four mission records:
- Dawn at the Bridge: Ford, Bridge, Village.
- Orchard Crossroads: Mill, Orchard, Crossroads, Barn.
- Night Harbour: Dock, Warehouse, Lighthouse, Pier, Customs.
- Winter Ridge: Pass, Cabin, Lake, Summit, Mine, Fort.

The Campaign record contract is `n,t,a,d,ea,ed,sc,sp,art`. Each playable record needs valid `ea.length === ed.length === sp.length`.

The current Campaign:
- Uses a 600 × 380 canvas and approximately 44-unit objective hit radius.
- Uses tap-to-place Attack and Defend counts; it does not draw or resolve unit movement paths.
- Resolves spot captures from attack-versus-defense counts and counts captured objectives.
- Stores stars in the index-based `localStorage.inkCamp` array.
- Unlocks each following chapter after the previous one is won.
- Has a menu that generates cards from `CAMP`; it currently has no dedicated chapter-banner field.

## Critical save/progression issue — do not implement on an assumption

The approved story is an eight-chapter sequence, but the four current mission records are not a clean one-to-one match for the first four new maps. Misty Ford is close to Dawn at the Bridge; Lantern Harbor is close to Night Harbour; Frozen Pass is close to Winter Ridge. Sunlit Ridge, Timber Span, Crimson Banners and Iron Peak require substantial new or changed map design.

Because `inkCamp` stores stars by numeric index, do not silently replace or reorder the current four records and treat old stars as completion of newly designed missions. Also do not simply append eight new records to the current four, which would create a twelve-mission menu rather than the requested eight.

**Ship Claude task:** audit and recommend a save-safe progression strategy before coding:
1. A carefully justified mapping of existing records to the new eight only where mission identity and progress meaning genuinely match, with explicit migration tests; or
2. Preserve the current four as a legacy/classic chapter set and give the new eight-chapter campaign a separate progression key/entry point; or
3. Another approach that demonstrably preserves old progress meaning and delivers exactly the requested eight-chapter player journey.

Do not choose a destructive or user-visible progression change without reporting the trade-offs for owner decision.

## Ship Claude — requested next actions

This is the next implementation handoff. Please use the visual board file as the map-design reference.

1. Confirm the current `main` HEAD and inspect the HTML board file.
2. Confirm all 32 objective centers are within the 600 × 380 area and the minimum spacing is compatible with the 44-unit tap radius. Verify labels/order counters will fit at actual mobile scaling.
3. Audit the four current mission records, menu, unlock flow, `campPlay`, resolver, star calculation and `inkCamp` persistence against the eight-chapter story. Focus first on save-safe progression options; do not modify runtime files yet.
4. Reproduce the candidate order-pool and `ea`/`ed` analysis in `CAMPAIGN-MISSION-BALANCE-PROPOSALS.md` using a pure test against the existing resolver. Report any mismatch, trivial solution, impossible setup, or unintended star cap. Keep the values as proposed until design/owner approval.
5. Report whether the current menu can fit eight cards plus drill/reel controls on a narrow phone and identify the smallest required scroll/height treatment.
6. Confirm whether any new card/banner asset hook is actually necessary. The board HTML is design documentation, not a production banner asset.
7. Return a concise technical decision: save strategy, mission data plan, required runtime files, regression tests, and risks.

After the progression strategy and rival setups are approved, implementation may proceed. Preserve combat resolution, star formula, unrelated tutorial behavior, live 5v5 behavior, and other saved keys unless explicitly approved otherwise.

## Boundaries and status

- **ChatGPT / temporary Easel owner:** visual board and design follow-up until the user assigns another Easel AI.
- **Ship Claude:** runtime implementation, tests, mobile/runtime verification and implementation commits.
- **Not yet implemented:** the eight new playable Campaign records, progression migration or new save key, rival setup arrays, chapter artwork assets, and mobile menu changes.
- **Not tested:** browser rendering on target phones or touch interaction. The coordinate spacing check is a static source check only.


## Design-side verification update — 2026-12-29

The board package and balance proposals received an additional static cross-check after the initial handoff.

**Verified against the committed files:**
- The HTML contains all eight chapters in the approved order and 32 tappable objective centers.
- The coordinate atlas in `CAMPAIGN-MISSION-BALANCE-PROPOSALS.md` matches the board SVG coordinates and objective order for all eight chapters.
- Every center is inside the 600 × 380 canvas. The smallest center-to-center distance is 130 map units (Chapter III), greater than the combined 88-unit diameter of two current 44-unit hit radii.
- All eight perfect-play examples use exactly the stated attack and defense pools and produce their stated capture totals and star results under the current resolver formula.
- Exhaustive integer-allocation counts for wins, ties and losses match the published candidate tables.

**Correction committed:** Chapter I and II candidate summaries previously placed their wins in the 1★ column. The current formula awards two stars for a 1–0 win when the rival captures zero objectives. The corrected tables now show:
- Chapter I: 9 legal allocations; 3 wins, 6 ties; 0 one-star, 3 two-star, 0 three-star wins.
- Chapter II: 16 legal allocations; 4 wins, 12 ties; 0 one-star, 4 two-star, 0 three-star wins.

See the corrected [Campaign Mission Balance Proposals](CAMPAIGN-MISSION-BALANCE-PROPOSALS.md), commit `140923d5c63ca2b557c2d29772007f0942678ecf`.

**Important scope:** These are design-side static checks. They are not Ship Claude's production JavaScript tests, a browser render, a touch test, a phone test, or human balance playtests. The proposed difficulty labels and rival arrays remain candidates.

## Revised next gate for Ship Claude

Please do not start by adding the eight records to the current four. First return a decision note that answers:

1. How can the player receive exactly the approved eight-chapter journey while preserving the meaning of every existing `inkCamp` star index?
2. Should the current four-mission sequence remain available as a legacy/classic campaign with its existing save, while the new eight-chapter sequence receives a separate progression key? Compare this with any migration option and recommend one.
3. Which data file(s), loader entry and UI menu changes will be required once the owner approves the save strategy?
4. Reproduce the balance tables and perfect-play examples in a pure test that imports or faithfully exercises the production resolver; report exact mismatches.
5. Confirm mobile menu scrolling/height and objective-label fit from an actual 390px viewport or identify the test still needed.

Do not modify runtime Campaign files, save keys, migration logic, battle rules, or menu UI until the save strategy and data plan are returned for owner review. The eight boards and candidate data are ready for that technical decision, not a blanket authorization to replace existing progression.
