# Ink economy — research proposal

**Status:** sandbox model only; no live order cost or timing change.

## Hypothesis
Path length/complexity could make a direct stroke arrive sooner than a long sweep, but charging for drawing risks punishing expressive input and accessibility.

## Candidate policies
1. **No cost:** current behavior baseline.
2. **Soft delay:** arrival delay grows gently with excess path length; no hard rejection.
3. **Round budget:** fixed normalized budget; long paths consume more and may be unavailable after exhaustion.

Measure travelled world-space length after board normalization. Do not choose coefficients from intuition; calibrate against board dimensions, pointer sampling, and current movement timing.

## Safeguards
- Resample/interpolate by distance; never charge by pointer-event count.
- Clamp duplicate points and ignore sub-pixel jitter.
- Preserve one attack and one defense order per player.
- Test mouse, touch, stylus, slow drawing, and accessibility settings.
- Never silently discard a long stroke; show remaining budget and consequence before lock-in.

## Evidence / release boundary
Measure completion errors, path distributions, arrival time, win rates, and device variance. Deferred until after 1.0. Claude owns runtime work; this document changes no game behavior.
