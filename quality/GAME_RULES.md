# Design and balance guardrails
Pillars: command with ink, personality-driven dots, tactical strategy.

- Equal baseline strength for every army.
- Personality changes behavior, not stats. Drift is capped.
- Veterancy never gives unlimited power. Cosmetics never affect combat.
- Unlocks add tactical choices. Synergies need conditions and trade-offs.
- One active synergy per dot. One open menu at a time.
- Drawing never lifts fog of war. Only moving dots do.

## Not met yet
- Coins buy veteran rank (`server/lib/war.js` `upgrade`).
- A dot can have three synergy effects at once (`server/lib/dots.js` `boost`).
- Synergy and veteran effects change combat strength (`server/lib/rules.js` `capture`).

## Open question
"Deployment of exactly five dots": today each player gives one attack and one defense order, five players per team.
