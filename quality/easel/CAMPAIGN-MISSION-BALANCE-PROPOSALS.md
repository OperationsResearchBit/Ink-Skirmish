# Campaign — eight mission balance proposals

**Status:** Candidate mission data and solver analysis; not production records.  
**Prepared:** 2026-12-29  
**Design owner:** ChatGPT temporarily covering Easel by user instruction.  
**Runtime owner:** Ship Claude.  
**Visual reference:** `campaign-eight-chapter-boards.html`

## Purpose

The eight visual boards now specify the map concepts and 32 objective centers. This document adds a first-pass tactical setup for every chapter: player order pools, rival attack/defense arrays, scout-information mode, and at least one perfect-play example.

The candidate setups were exhaustively enumerated against the current Campaign capture and star formula. This is a static rule-model exercise, not a run of the production JavaScript test suite, not a human playtest, and not final mission approval.

## Current resolver rule used for this analysis

The current `docs/game/camp-res.js` resolves each objective index (i) as:

- Player captures objective (i) when `playerAttack[i] > rivalDefense[i]`.
- Rival captures objective (i) when `rivalAttack[i] > playerDefense[i]`.
- The side with more captured objectives wins; equal counts produce a stalemate.
- A player win awards `min(3, 1 + (playerCaptures - rivalCaptures > 1) + (rivalCaptures === 0))` stars. A tie or loss awards zero.

Orders are placed independently: an objective may receive both player Attack and player Defend orders. The analysis respects that current behavior.

The source uses fixed rival arrays and a scout hint. These cards do not ask for adaptive AI, terrain bonuses, movement paths, timers, fire damage, weather effects, or any change to the resolver.

## Candidate summary

**A** = player's total Attack orders. **D** = player's total Defend orders.  
`ea` = rival attack count by objective. `ed` = rival defense count by objective.  
Scout: `ad` = both rival arrays reported; `a` = rival attackers reported; `d` = rival defenders reported.

| Ch. | A / D | `ea` | `ed` | Scout | Legal allocations | Win | Tie | Loss | 1★ | 2★ | 3★ |
|---|---:|---|---|---|---:|---:|---:|---:|---:|---:|---:|
| I | 1 / 1 | [1,0,0] | [0,0,0] | ad | 9 | 3 | 6 | 0 | 0 | 3 | 0 |
| II | 1 / 1 | [0,0,1,0] | [0,0,0,0] | a | 16 | 4 | 12 | 0 | 0 | 4 | 0 |
| III | 2 / 1 | [1,0,0,0] | [0,1,0,0] | ad | 40 | 19 | 21 | 0 | 9 | 7 | 3 |
| IV | 2 / 2 | [1,0,0,1] | [0,0,1,0] | ad | 100 | 28 | 51 | 21 | 18 | 7 | 3 |
| V | 2 / 2 | [2,0,0,0] | [0,1,0,0] | a | 100 | 37 | 63 | 0 | 27 | 7 | 3 |
| VI | 4 / 3 | [2,0,1,0] | [0,0,1,0] | d | 700 | 420 | 231 | 49 | 301 | 91 | 28 |
| VII | 4 / 3 | [2,1,0,0] | [0,1,1,0] | a | 700 | 325 | 291 | 84 | 266 | 36 | 23 |
| VIII | 4 / 3 | [1,1,1,0,0] | [0,1,0,1,0] | d | 2450 | 916 | 1010 | 524 | 714 | 148 | 54 |

The “legal allocations” column is the number of integer distributions of the Attack pool multiplied by the number of integer distributions of the Defend pool, across that chapter's objectives. These percentages are not predicted player win rates: all distributions are counted equally even though real players do not choose them uniformly.

## Objective arrays and coordinates

Use exactly this objective order when constructing each `sp` array. The coordinates are the proposed centers shown in the visual boards.

| Ch. | Objective order in `sp` | Coordinates (x, y) |
|---|---|---|
| I | Near Ford; Midstream Stones; Far Bank | (90,285); (300,190); (510,95) |
| II | Lower Trail; Woodland Fork; Ridge Crest; East Pass | (80,290); (220,250); (400,105); (530,275) |
| III | West Bank; Timber Span; East Bank; South Ford | (85,185); (280,185); (485,185); (280,315) |
| IV | Western Causeway; Stone Bridge; Banner Court; Riverside Track | (85,285); (280,190); (495,95); (280,325) |
| V | West Dock; Lantern Pier; East Dock; Customs Gate | (85,275); (245,115); (425,275); (520,105) |
| VI | Shipyard; Burning Quay; Harbor Gate; Refuge Cove | (85,95); (245,270); (435,110); (520,300) |
| VII | Camp Ridge; Frozen Pass; Watchtower; East Shelf | (80,290); (260,190); (440,90); (520,285) |
| VIII | Outer Trench; Lower Gate; Iron Bridge; Summit Keep; East Redoubt | (80,290); (245,225); (345,125); (510,65); (515,300) |

For every eventual runtime record, ensure `ea.length === ed.length === sp.length`. Do not include decorative trees, docks, walls, banners, boats, smoke, snow, bridges, or landmarks in `sp` unless that feature is explicitly a tappable objective.

## Chapter I — The Misty Ford

**Pools:** A1 / D1  
**Rival:** `ea:[1,0,0]`, `ed:[0,0,0]`, `sc:'ad'`  
**Objective order:** Near Ford, Midstream Stones, Far Bank.

**Perfect-play example:** `a:[0,1,0]`, `d:[1,0,0]`. Player captures Midstream Stones; the defense blocks the rival's Near Ford attack. Result: 1–0, two stars.

**Design intent:** Teach one attack and one defense. The full scout report gives the learner the information needed to understand the trade-off. Because only one player attack order exists, the current star formula caps this chapter at two stars; that is intentional for the tutorial, not a scoring bug.

**Visual constraint:** Mist is atmospheric only. It must not hide the Far Bank objective or introduce a visibility mechanic.

## Chapter II — The Sunlit Ridge

**Pools:** A1 / D1  
**Rival:** `ea:[0,0,1,0]`, `ed:[0,0,0,0]`, `sc:'a'`  
**Objective order:** Lower Trail, Woodland Fork, Ridge Crest, East Pass.

**Perfect-play example:** `a:[0,0,0,1]`, `d:[0,0,1,0]`. Player takes East Pass and blocks the rival's Ridge Crest attack. Result: 1–0, two stars.

**Design intent:** Keep the rival's threat simple while opening a choice of which undefended objective to attack. The attacker-only report identifies the contested high ground.

**Visual constraint:** Trees and ridgeline contours do not block taps or imply extra movement rules.

## Chapter III — Hold the Timber Span

**Pools:** A2 / D1  
**Rival:** `ea:[1,0,0,0]`, `ed:[0,1,0,0]`, `sc:'ad'`  
**Objective order:** West Bank, Timber Span, East Bank, South Ford.

**Perfect-play example:** `a:[0,0,1,1]`, `d:[1,0,0,0]`. Player takes East Bank and South Ford, while the defense blocks West Bank. Result: 2–0, three stars.

**Design intent:** Teach the player to consider the far bank and secondary crossing rather than automatically over-committing to the defended span. The full scout report makes the enemy defense at the span explicit.

**Visual constraint:** The South Ford is a distinct secondary crossing, not another bridge. Bridge and river art are terrain, not objectives.

## Chapter IV — Crimson Banners at Dusk

**Pools:** A2 / D2  
**Rival:** `ea:[1,0,0,1]`, `ed:[0,0,1,0]`, `sc:'ad'`  
**Objective order:** Western Causeway, Stone Bridge, Banner Court, Riverside Track.

**Perfect-play example:** `a:[1,1,0,0]`, `d:[1,0,0,1]`. Player captures Western Causeway and Stone Bridge, and blocks rival attacks at Western Causeway and Riverside Track. Result: 2–0, three stars.

**Design intent:** Present a more demanding bridge retake. Banner Court is defended, so the player should not assume it is a free capture. The fallback route remains a meaningful objective.

**Visual constraint:** Red banners show the opposing presence but are not extra objective markers. Dusk lighting must not reduce marker contrast.

## Chapter V — The Lantern Harbor

**Pools:** A2 / D2  
**Rival:** `ea:[2,0,0,0]`, `ed:[0,1,0,0]`, `sc:'a'`  
**Objective order:** West Dock, Lantern Pier, East Dock, Customs Gate.

**Perfect-play example:** `a:[0,0,1,1]`, `d:[2,0,0,0]`. Player captures East Dock and Customs Gate, while two defense orders stop the concentrated West Dock assault. Result: 2–0, three stars.

**Design intent:** The scout report identifies the dock facing a concentrated attack. The player must decide where to put the defensive line and avoid wasting it on the central pier, which the rival is defending.

**Visual constraint:** Lantern Pier is an orientation landmark and objective. Boats, lanterns and reflections are decorative; distinguish West Dock from East Dock at phone size.

## Chapter VI — Harbor in Flames

**Pools:** A4 / D3  
**Rival:** `ea:[2,0,1,0]`, `ed:[0,0,1,0]`, `sc:'d'`  
**Objective order:** Shipyard, Burning Quay, Harbor Gate, Refuge Cove.

**Perfect-play example:** `a:[1,1,2,0]`, `d:[2,0,1,0]`. Player captures Shipyard, Burning Quay and Harbor Gate (two attacks overcome the Gate defense); the defense allocation blocks the rival's two Shipyard attacks and one Gate attack. Result: 3–0, three stars.

**Design intent:** Make the player allocate a larger command budget. The rival's defended Gate is a real obstacle; the burning harbor is not a timed hazard. The defenders-only report gives a partial picture, while the player must infer where to commit the attack and defense pools.

**Visual constraint:** Reuse the Chapter V harbor geography but change the tactical composition. Fire and smoke are decoration only; keep objective centers and counts clear.

## Chapter VII — The Frozen Pass

**Pools:** A4 / D3  
**Rival:** `ea:[2,1,0,0]`, `ed:[0,1,1,0]`, `sc:'a'`  
**Objective order:** Camp Ridge, Frozen Pass, Watchtower, East Shelf.

**Perfect-play example:** `a:[1,0,2,1]`, `d:[2,1,0,0]`. Player captures Camp Ridge, Watchtower (two attacks overcome its one defense) and East Shelf, while stopping the two rival attacks at Camp Ridge and Frozen Pass. Result: 3–0, three stars.

**Design intent:** A harder allocation puzzle than the previous chapter. The attacker report identifies the two threatened western objectives; the player still has to account for the rival's guarded Watchtower and Frozen Pass.

**Visual constraint:** Blue banners and garrison silhouettes should communicate presence, not add new objectives. Snow must not obscure tap targets, names, or order counts.

## Chapter VIII — Siege of the Iron Peak

**Pools:** A4 / D3  
**Rival:** `ea:[1,1,1,0,0]`, `ed:[0,1,0,1,0]`, `sc:'d'`  
**Objective order:** Outer Trench, Lower Gate, Iron Bridge, Summit Keep, East Redoubt.

**Perfect-play example:** `a:[1,0,1,2,0]`, `d:[1,1,1,0,0]`. Player captures Outer Trench, Iron Bridge and Summit Keep (two attacks overcome its one defense), while stopping the rival attacks at Outer Trench, Lower Gate and Iron Bridge. Result: 3–0, three stars.

**Design intent:** Combine multi-front defense with a concentrated attack against a defended strongpoint and opportunistic captures elsewhere. It should require players to apply several learned ideas, not learn a new rule.

**Visual constraint:** The Summit Keep is visually dominant but the objective marker must remain visible. Keep walls, switchbacks, flags and snowfields decorative; only the five named spots are tappable.

## Balance interpretation and next pass

The candidate enumeration shows:

- All eight missions have at least one winning allocation.
- Chapters III–VIII have at least one three-star allocation.
- The first two chapters cap at two stars because each gives the player one attack order and can therefore capture at most one objective.
- Chapter IV is the first candidate with actual losses among legal allocations; Chapter V is forgiving by design and has no losing allocation in this model.
- Chapters VI–VIII have a larger order budget and more possible allocations. Their raw win/tie/loss counts are not directly comparable with earlier chapters.
- Chapter VIII has 54 three-star allocations out of 2,450 legal allocations in this exhaustive model. That indicates a narrow perfect-score space, but it is not a claim about human success probability.

**Ship Claude should independently reproduce these calculations in a small pure test before building records.** If the results differ, check array order, strict-greater-than comparisons, order totals, and star scoring.

## Playtest acceptance gates

For each chapter, test at least:
1. The representative perfect-play allocation shown above.
2. A one-order mistake in the defense allocation.
3. A one-order mistake in the attack allocation.
4. A tie or loss, including the displayed result text and Retry.
5. The same mission at phone width, checking objective hit areas, labels and order counters.
6. Scout text against the actual `ea`/`ed` arrays; do not expose or hide information contrary to the selected scout mode.

During player testing, ask whether the chapter's decision is visible before Ready, whether the intended trade-off is understandable, and whether the difficulty label matches the experience. Adjust arrays based on actual player behavior, not combinatorial percentages alone.

## Ship Claude handoff

These are candidate data, not permission to change production files. Before runtime implementation:

1. Confirm the save/progression strategy. The current `inkCamp` array is index-based; do not silently overwrite or reorder the existing four missions. The eight-chapter player journey must remain exactly eight chapters, not become twelve by appending without a progression plan.
2. Reproduce the exhaustive balance counts above using the current resolver in a pure test or script.
3. Review whether the proposed 4/3 command pools work cleanly with the current tap UI and mobile canvas.
4. Convert the objective sequences to `sp` arrays exactly as listed; keep `ea` and `ed` aligned with that order.
5. Implement the final approved `art` arrays to match the visual boards; no image or route guide should be mistaken for a movement mechanic.
6. Test existing saves, fresh saves, unlocks, wins, ties, losses, Retry, Next, menu scrolling, and all eight maps on the exact implementation commit.

## Design ownership

ChatGPT currently covers Easel visual-design files by user instruction, until the user assigns another Easel AI. Ship Claude owns runtime implementation, tests, and implementation commits. No production Campaign code, player save, or game behavior is changed by this proposal.


## Static verification update — 2026-12-29

The design-side enumeration was rerun against the current Campaign capture and star formula before handoff. This is a static calculation, not a production JavaScript test or a human playtest.

| Chapter | Legal allocations | Wins | Ties | Losses | 1★ | 2★ | 3★ |
|---|---:|---:|---:|---:|---:|---:|---:|
| I | 9 | 3 | 6 | 0 | 0 | 3 | 0 |
| II | 16 | 4 | 12 | 0 | 0 | 4 | 0 |
| III | 40 | 19 | 21 | 0 | 9 | 7 | 3 |
| IV | 100 | 28 | 51 | 21 | 18 | 7 | 3 |
| V | 100 | 37 | 63 | 0 | 27 | 7 | 3 |
| VI | 700 | 420 | 231 | 49 | 301 | 91 | 28 |
| VII | 700 | 325 | 291 | 84 | 266 | 36 | 23 |
| VIII | 2,450 | 916 | 1,010 | 524 | 714 | 148 | 54 |

**Correction made:** the original candidate-summary rows for Chapters I and II placed all wins in the 1★ column. The formula awards two stars for a 1–0 result because the rival captures zero objectives. Their rows now correctly show 0 one-star, 3 / 4 two-star, and 0 three-star wins. The perfect-play examples already stated two stars and were consistent with the formula.

All eight representative perfect-play allocations were checked against their stated player order totals, rival arrays and claimed capture totals. Each consumes exactly the specified attack/defense pools and produces its stated 1–0, 2–0 or 3–0 result and star count.

The board/coordinate cross-check also confirms:
- Eight boards and 32 objective centers total.
- The objective-coordinate table matches the SVG board centers in all eight chapters and preserves their order.
- Every center lies inside the 600 × 380 map space.
- The minimum within-board center spacing is 130 map units, greater than the current 88-unit combined diameter of two 44-unit tap radii.

This does not prove mobile label legibility or touch behavior. Ship Claude must still reproduce the resolver results in a pure test against the production logic and run the full runtime regression suite before using any values in Campaign records.
