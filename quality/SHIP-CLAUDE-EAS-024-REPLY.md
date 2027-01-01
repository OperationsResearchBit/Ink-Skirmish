# EAS-024 reply: plan only, no code (Jan 1)

## Conflict in the current build (`203b8cc`)
The owner decided the commander selects abilities before the skirmish.
`request.js` still lets a dot replace that pick with its own request; only a
picked Ink Splash is protected (`war.js`: `p.grant?.cmd || ability(p.cmd, xp)`).
It applies only when the player turned on permission for a veteran dot.

## Proposed rule (one line in `server/lib/strategy/request.js`)
A dot may request only when the commander picked nothing: `if(seat.cmd)return null`.
`seat.cmd` is null until the player chooses, so a choice is never replaced.

Unchanged: permission switch, veteran dot, level locks, one grant per dot.

## Learned behaviour
Synergies stay as they are: each dot learns them by playing. Requests stay tied
to veteran dots. No new abilities.

## Rewards
Perfect Timing and Disciplined stay dormant until the owner approves wording.

## Before building
- Extend `server/test/balance.js` to include abilities (it does not now).
- Update the request test.

## Owner question
Should a dot request only when you picked no ability (proposed), or should
requests stop changing abilities altogether?
