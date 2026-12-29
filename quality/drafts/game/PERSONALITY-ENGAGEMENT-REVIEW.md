# Personality engagement and physical contact — code review

## Current implementation status

Claude's commit `7c805b6` added `server/lib/strategy/contact.js` and `server/test/contact.test.js`, and registered the test in `server/test/run.js`. The commit explicitly says the model is **not wired into combat**. This review is based on the current `main` source after that commit.

The current combat resolver remains `server/lib/rules.js`:
- An attack's objective is selected from its path tip.
- Its approach side is derived by sampling the path as it approaches the objective.
- Defenders are grouped by objective and side; each defender stops one attacker on its own side.
- Guard abilities use path-crossing logic.
- There is no call to `strategy/contact.js` in the resolver shown in the current source.

Therefore, physical contact is not yet the event that starts a fight. The new function is an isolated geometry helper, not a shipped combat rule.

## What the new helper does

`reach(dot)` maps the attack dot's aggression score to a radius:
- default aggression 50 → 60px;
- aggression 0 → 40px;
- aggression 100 → 80px.

`contact(points, defenderPosition, radius)` walks each segment from the hard-coded HQ coordinate and returns the distance walked to the first point where the path enters the defender's radius, or `null` if it never enters.

The segment-circle calculation is continuous along each segment, so the contact point is not limited to the supplied pointer samples. The current test checks one direct hit, one miss, and a coarse/fine sample equivalence case.

## Important semantic mismatch to resolve before integration

The current strategy model in `server/lib/strategy/traits.js` stores two player-level strategy dots (`atk` and `def`) with four traits: leadership, aggression, independence, and support. These are not individual squad personality records. The combat helper currently reads aggression only. It does not yet implement different engagement behaviors for support, independence, or leadership.

That means the proposed mechanic currently means: **a player's attack strategy dot changes the distance at which all of that player's attacking squads can engage**. It does not mean each individual unit has its own personality radius. Confirm which product meaning is intended before wiring it in.

## Integration risks and required fixes

1. **Use the authoritative board geometry.** `contact.js` duplicates `HQ=[360,690]`; import `HQ` from `server/lib/config.js` so the helper cannot silently drift from the board.
2. **Define the defender position source.** The helper accepts an arbitrary coordinate, but current defenders are orders associated with a spot and side. Specify whether the target is a defender's drawn path, the defender's final token/position, or a fixed objective-side anchor. Do not infer a defender position from an arbitrary client coordinate.
3. **Clarify what contact changes.** Contact may start an engagement, but must not silently replace existing guard interception, side allocation, defender one-stop capacity, breakthrough, or capture rules. Define the resolution consequence separately.
4. **Handle missing or malformed strategy data.** `reach` currently assumes that a supplied dot has `origin.aggression` and `drift.aggression`. Validate or normalize at the call boundary; do not let malformed persisted data crash match resolution.
5. **Test geometry edge cases.** Add start-inside, tangent, endpoint contact, zero-length segment, multiple segments, contact behind the path, invalid radius, and mirrored-board cases. The current sample-density test does not cover all these cases.
6. **Test strategic balance.** Compare aggression levels with identical paths, defenders, and rosters; measure which units engage, which are stopped, breakthrough/capture rates, and trained-vs-new outcomes. Keep range caps and coefficients provisional until simulation evidence exists.
7. **Keep the rule deterministic and server-authoritative.** The client may preview expected contact, but only server geometry and persisted strategy values may decide it.

## Suggested rule boundary

Separate three questions rather than collapsing them into one radius:
- **Path contact:** did this attack path enter the authoritative defender collision area?
- **Engagement willingness:** at what distance does the attacker's strategy personality choose to initiate an engagement?
- **Combat resolution:** once engaged, which existing guard/defense/capture rules determine the outcome?

A personality radius should not make a path that misses the defender count as physical contact. It can define a willingness/engagement threshold around a defender, but the exact event and consequences need explicit definition.

## Test sketch

```js
const reach = engagementReach(attackerStrategy);
const hitAt = firstPathContact(attackerPath, defenderCollisionShape);
const engaged = hitAt !== null && hitAt.distance <= reach;
```

This is a conceptual separation, not production code. The existing helper's `contact` already folds radius into collision detection; if the intended model instead requires physical contact first and personality-dependent engagement distance second, implement and name those two stages explicitly.

## Claude handoff

Audit the actual server match pipeline and decide whether the desired rule is:
A. physical path collision with a defender, with personality changing only engagement willingness; or
B. proximity-based engagement, where entering the personality radius itself initiates the fight.

Then identify the correct defender collision shape and strategy-dot scope. Add integration only after these semantics are agreed and after tests demonstrate that existing side, guard, one-stop, and capture behavior is preserved. Do not infer a per-squad personality system from the current player-level `atk`/`def` strategy dots. Do not change runtime combat until the owner approves the chosen rule and the 1.0 freeze permits it.
