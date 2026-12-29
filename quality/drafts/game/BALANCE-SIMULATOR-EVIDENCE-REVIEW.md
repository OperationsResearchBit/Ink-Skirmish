# Mission 4 — balance simulator source and evidence review

**Status:** source audit and runtime-owner handoff; no combat or simulator code changed  
**Mission:** 4 — balance existing personalities and rosters  
**Reviewed main SHA:** `8bb07422fc0e8ff9426e6ea4066cece2994e7b42`  
**Runtime owner:** Claude  
**ChatGPT scope:** source review, methodology, acceptance criteria and documentation only

## Executive finding

The repository has a useful deterministic balance harness, but its output is not yet sufficient to close the release balance gate. It reports team win rate and a score-change percentage. It does **not** report individual attacker interception, wounds or rank loss, and it does not model commander abilities. A separate road-affinity counterfactual also appears to retain the link-reach effect in the baseline.

The current recorded `50.7%` highest trained-side win rate is below the `52%` threshold, but the release checklist itself says commander abilities were not simulated. Treat this as a partial result, not a completed balance sign-off.

## What the current harness actually runs

Source: `server/test/balance.js`. It is deliberately not included in `server/test/run.js`.

- The command is `node server/test/balance.js [matches per map/scenario cell]`; the default is 40,000.
- It runs 2v2 and 5v5, rotates which side receives cohort A, and counts a draw as half a win.
- It runs 17 named scenario comparisons across four terrain layouts: no terrain and three forest/hill placements.
- The four map layouts are each run with `N` matches. Therefore `node server/test/balance.js 10000` means 10,000 matches per scenario per map per team size, or 40,000 per scenario and team size across the four maps. Across 17 scenarios and two team sizes, that is 1,360,000 generated matches, before the second score-only capture used for the `changed` counter.
- Its PRNG is seeded to `11` at the start of each scenario/map run. Results are deterministic for an unchanged implementation, but the harness does not print a run manifest or confidence intervals.
- The printed `highest win rate` is the highest side-A rate over the tested rows/maps. It is not a full distribution of player skill, dot personalities, roster combinations or real commander choices.

The scenario matrix covers forest, hill/mountain and road affinity; veteran and fresh comparisons; three direct combat synergies; road/synergy combinations; and a wounded Rallying Bond comparison. It uses a small set of archetypes repeated across seats, not a sampled distribution of every possible player build.

## Findings that need correction or explicit qualification

### 1. The so-called veteran with no history has history

The scenario is named `veteran (no history) vs fresh`, but the `dot()` fixture sets both `xp: 900` and `drift.aggression: 5` whenever `vet` is true. That dot has five points of aggression drift and can receive the in-character charge bonus from `temper()`. Rename the scenario to reflect its actual setup, or construct a true veteran with zero drift as a separate cohort.

Do not merge these cohorts:
- veteran XP with zero trait drift;
- veteran XP with aggression drift and charge orders;
- new dot with no XP or drift.

### 2. The score-only strategy-off replay does not fully remove Road affinity

The harness applies `affinity.prepare()`, then `link.pairs()`, then strategy boosts. The Road affinity can set `order.reach = 40`; `server/lib/link.js` uses `order.reach` when deciding whether two attacks link.

For the score-only replay, the harness deletes `haste`, `strong`, `extra` and `rallied`, then calls `capture()` again on the same mutated seats. It does not reset/rebuild links or remove the Road reach influence. A link formed because of Road's larger reach therefore remains in the supposedly strategy-free replay. The `changed` percentage can understate Road affinity's contribution.

Rebuild a separate baseline from the original generated orders: clear derived link/knot/reach/affinity/effect fields, run the base link rules without the affinity extension, and then resolve. Do not reuse seats whose links were already created under the treatment.

### 3. `changed` does not measure owner harm

The output reports team win rate and whether the team score changed after removing selected order flags. It does not count which player's attacker was stopped, wounded, or lost a rank.

This distinction matters. `server/test/speed.test.js` and `server/test/arrival.test.js` show that a faster attacker can be the one caught by the first guard interaction while its teammate still captures the spot. Team score can stay the same even when the accelerated unit pays the personal cost. `server/lib/war.js` then turns a stopped attack into a wound and rank loss through `settle()`.

The release notes record a 2% speed comparison with higher stop rates for the accelerated dot (36.1% vs 32.5% in 5v5; 19.8% vs 19.1% in 2v2, at 100,000 matches). The current `balance.js` does not emit those per-unit metrics, so this audit cannot reproduce that finding from its output. Preserve it as recorded evidence, but attach the originating script/commit, cohort definition, seed, and raw stop/wound counts before using it to change a mechanic.

### 4. Commander abilities are absent

The harness generates no `p.cmd` and no order `cmd` fields; it does not call the server's commander ability assignment path. The live resolver has three command behaviors: Guard, Rally and Ink Splash. The release evidence explicitly excludes these from the 50.7% result.

Add separate ability cohorts using the actual XP unlock gates in `server/lib/war.js` and the same `server/lib/rules.js` resolver. Do not approximate them as ordinary strategy synergies or mix them into the current 50.7% claim without a new run.

### 5. Doctrines currently have no battle effect

`server/lib/strategy/traits.js` stores a doctrine after the veteran XP threshold. The current `server/lib/strategy/effects.js` and `server/lib/rules.js` do not read the equipped doctrine. It is accurate to report **no current doctrine combat effect**; there is no doctrine combat coefficient to estimate in this harness. Keep it as an invariant/source check, not as a fabricated balance result.

### 6. Cosmetic fairness has a separate test

`server/test/fair.test.js` exercises representative skin, banner-skin and unit appearance fields across rank pairings and confirms they do not change capture scores. That is useful invariant coverage; do not count the balance simulator as the proof for cosmetics. Keep the fairness test green and extend its input fields if new appearance data is ever added to combat messages.

## Required simulator improvements — Claude handoff

1. **Use paired, isolated treatment arms.** Generate a match once from a recorded seed, clone the original seats, and rebuild all preparation/link/effect state independently for each arm. Baseline must use ordinary link reach; treatment applies the chosen affinity, synergy or trait effect. Keep the same generated orders and side assignment between arms.
2. **Separate cohorts.** Test fresh, veteran-without-drift, veteran-with-aggression-drift, and any other trained personality separately. Make the labels match the fixture values.
3. **Measure team outcomes and individual costs.** For each arm, record win/draw/loss, score, attack stopped, guard successful, attacker wounded, attacker rank lost, linked-pair frequency, and effect activation frequency. Report per-player and team-level rates.
4. **Stratify the results.** Include 2v2/5v5, each terrain layout, side, attacker style, affinity, synergy, veteran/drift cohort, linked/unlinked status, and commander ability. Do not infer a global treatment effect from one aggregate row.
5. **Add uncertainty and reproducibility.** Print tested commit SHA, command line, scenario count, matches per map, total matches, PRNG algorithm and seed. Report 95% Wilson intervals for win and stop/wound proportions, as well as the point estimates.
6. **Test command abilities separately.** Include Guard, Rally and Ink Splash at their legal commander XP thresholds, with the relevant orders and defenders. Report their interactions with speed, terrain and synergy as separate strata.
7. **Keep doctrines honest.** Until a production rule reads doctrine, document that doctrines are personality/equipment choices with no direct battle effect. If a doctrine is later made combat-affecting, add a named cohort and a regression test before balance claims.
8. **Preserve appearance invariance.** Keep `server/test/fair.test.js` as the separate invariant. If the combat payload ever begins accepting more appearance fields, add them to that test; do not let appearance leak into resolver inputs.

## Decision required on arrival speed

Do not automatically remove or increase speed bonuses from the existing stop-rate observation alone. The resolver is intentionally first-arrival-first-intercept: speed can decide **which** attacker absorbs a guard stop without changing whether the team captures the objective. That may be an intelligible tactical trade-off, but it may also feel like a bonus that punishes its owner.

The owner should decide whether this personal exposure is an accepted trade-off and whether the UI explains it. Make that decision only after a paired simulation reports both team outcomes and per-dot costs, followed by a small player test. No combat change is authorized by this source review.

## Acceptance gate for Mission 4

- [ ] Run the corrected trained-versus-new matrix at the approved sample size; report the maximum trained win rate and 95% interval against the 52% ceiling.
- [ ] Report individual stopped/wounded/rank-loss rates, including the recorded 2% speed comparison, using reproducible seeds and cohort definitions.
- [ ] Measure forest, hill, road, Breakthrough, Rallying Bond and Anvil & Hammer effects separately and in the relevant interactions.
- [ ] Include commander abilities or obtain an explicit release-owner decision to scope them out of the 1.0 balance gate.
- [ ] Confirm doctrines have no current battle effect, and keep doctrine wording consistent with source behavior.
- [ ] Keep the separate cosmetic-invariance test green.
- [ ] Record the exact tested commit SHA and attach full raw output. Do not close the mission on the older 50.7% summary alone.

## Current result

**Source audit: complete.** **Simulator correction plan: ready for Claude.** **New balance run: not performed in this documentation pass.** **Owner-harm decision: open.** **Mission 4 remains open.**
