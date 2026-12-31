# TICKET EAS-036: rules still describe tapping (P3, ready)

`quality/GAME_RULES.md` says Perfect Timing needs both to "tap their attacks". Taps are gone. `server/lib/strategy/detect.js` now requires both linked players to have `grant.k==='atk'` (a granted ability request on the attack dot) and both to get through.

- Confirm that is intended. If so, change only the wording.
- Say how often it can happen (needs two veterans with asking on). If nearly never, report that to the owner; do not change the rule.
