# Arrival-order interception — review proposal

**Evidence:** Claude's `fc6066a` adds `server/test/arrival.test.js` and registers it in the test runner. The test records current behavior; the commit explicitly makes no behavior change.

## What the test establishes
With two attackers on the same side and one defender:
- The attacker with positive haste is processed first and receives the stop marker.
- The slower attacker is not stopped by that single guard interaction.
- Reversing haste reverses which attacker is stopped.
- Guard mode zaps the first arrival.
- In both cases, the capture result still reports a breakthrough (`took` true).

This means arrival order changes **which unit pays the interception cost**, not whether the team breaks through in the tested scenario.

## Design reading
The current rule is first-arrival-first-intercept. It is intuitive for a guard that physically meets the first unit crossing its line, but it creates an interesting cost: a faster unit may draw the defense and let a slower unit through. That is not automatically a bug.

## Alternatives to compare — no runtime change
1. **First arrival:** current behavior; defender catches the first arriving attacker.
2. **Slowest first:** defender prioritizes the slowest attacker, potentially allowing the fastest through. Less physical, but may represent deliberate target selection.
3. **Highest threat:** defender chooses by a defined threat score; requires a new, explainable targeting rule and more balance work.

Do not add randomness as a substitute for a targeting rule. Keep capture outcome separate from victim selection.

## Required follow-up
Use deterministic fixtures with 2+ attackers, varied haste, ties, guard vs normal defense, both sides, and mirrored coordinates. Measure per-unit losses, breakthrough rate, trained/new win rate, and whether haste becomes owner-harming. Keep the current rule during the 1.0 freeze unless evidence and owner approval justify a change.
