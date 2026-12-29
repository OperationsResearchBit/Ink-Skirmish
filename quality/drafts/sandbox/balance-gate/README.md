# Balance gate calculator

**Status:** review-only analysis helper. It does not simulate matches, edit combat values, or declare the game balanced.

Input is aggregate trained-cohort wins, losses, and draws. This draft credits a draw as half a win and half a loss; confirm that convention against the project's canonical simulator before using results. The default gate is 10,000 matches and a trained win rate no higher than 52%.

## How to judge
- Fewer than 10,000 observations must return INSUFFICIENT_SAMPLE.
- At/above 10,000, a rate above 52% returns OVER_LIMIT; otherwise WITHIN_LIMIT.
- Compare slices by personality, roster, doctrine, synergy, haste, and mode before attributing a cause.
- Do not change a mechanic from aggregate win rate alone; check owner-harm and interaction effects, then rerun the same seeded cohorts.

Run `node --check balance-gate.js`. This helper consumes results; it is not a substitute for the full trained-vs-new simulation.
