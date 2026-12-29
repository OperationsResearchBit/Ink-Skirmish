# Match identity and rating movement — verification plan

Status: **test plan only**. This document does not claim the feature is implemented or verified.

Scope
- Confirm that the live battle view identifies the opponents by their displayed player names.
- Confirm that the completed-battle result communicates the player's rating before and after the match, plus the signed change.
- Verify the data shown is tied to the correct match and player, including multiplayer roster ordering.
- Keep this test independent of runtime implementation details; inspect the current UI and server response contracts before writing automated selectors or fixtures.

## Acceptance criteria

### Live battle roster
- Each opponent is represented once; the local player is not accidentally listed as an opponent.
- Displayed names correspond to the participants in the active match, not lobby leftovers or a previous match.
- Names remain associated with the correct side/player when roster data arrives in a different order.
- Empty, missing, or unusually long names do not break the battle layout or obscure essential controls.
- A player leaving or reconnecting does not leave a stale duplicate name.
- In 5v5, all opponents remain identifiable at supported mobile and desktop widths.

### Post-match rating
- The result screen identifies the player's previous rating and resulting rating.
- The displayed change is signed and mathematically consistent: new rating minus previous rating.
- Positive, negative, and zero changes are represented correctly.
- The result is associated with the completed match and the local player's rating, not an opponent's value.
- A missing rating value is handled explicitly; never render NaN, undefined, or a fabricated zero.
- Refreshing or reopening the result does not apply the same rating change twice.
- The rating display does not imply a ranked change for an unranked or non-rating match unless the server explicitly reports one.

## Test matrix

| Scenario | Expected observation |
|---|---|
| 1v1, both names present | One opponent name appears in battle |
| 5v5, full roster | All four opponents appear once and remain correctly associated |
| Long player name | Name wraps, truncates, or otherwise fits without covering controls |
| Missing/blank name | Safe fallback; no broken layout |
| Positive rating delta | Previous → new values agree with a positive signed delta |
| Negative rating delta | Previous → new values agree with a negative signed delta |
| Zero rating delta | Values match and delta is shown as zero |
| Missing rating fields | No misleading numeric result or runtime error |
| Result reopened/refreshed | Same final rating; no duplicate application |
| Consecutive matches | Second match uses the updated rating as its starting value |

## Automation guidance

1. Locate the existing battle roster and result-screen test harness before adding selectors or fixtures.
2. Prefer assertions against rendered player identity and server-returned rating values over brittle text-position selectors.
3. Use deterministic fixtures for positive, negative, zero, missing, and stale-match cases.
4. Assert both displayed values and their arithmetic relationship.
5. Run the repository's documented server test command and the relevant browser/UI suite. Record the exact command and output in the implementation PR or CI run; do not treat this plan as evidence that tests passed.

## Device verification

- Test a narrow Android viewport and a desktop viewport.
- Check 1v1 and 5v5.
- Confirm names are legible during active play and do not collide with the battlefield or command controls.
- Complete a ranked match and compare the result screen with the authoritative rating before/after values.
- Capture screenshots of the battle roster and result screen for review.

## Completion record

Fill this in only after the corresponding checks have actually run.

- Automated command(s):
- CI run / commit:
- Browser and viewport:
- Device:
- Scenarios passed:
- Known failures:
- Verified by / date:

