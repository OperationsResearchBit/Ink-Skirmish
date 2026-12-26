# Design and balance guardrails
Pillars: command with ink, personality-driven dots, tactical strategy.

- Equal baseline strength for every army.
- Personality changes behavior, not stats. Drift is capped.
- Veterancy never gives unlimited power. Cosmetics never affect combat.
- Unlocks add tactical choices. Synergies need conditions and trade-offs.
- One active synergy per dot. One open menu at a time.
- Drawing never lifts fog of war. Only moving dots do.

## Rank and coins
- Dot rank is earned in battle only. Coins never buy it.
- Rank and veteran status never add capture strength. They are shown, and kept in saved data.
- Coins buy cosmetics and future balanced unlocks. None of these add base strength.
- There is no paid healing. A wound clears after a match where the dot is not beaten or zapped.
- Enforced by `server/test/fair.test.js`.

## Synergies
- One active per player: their pick, else the most practised. No veteran status needed.
- Effects are small and stop growing at level 3: 1% sooner arrival per level, or 2% chance per level.
- They apply only to a linked attack.

## Not met yet
- An active synergy is still a small edge for players with more history.
- Rally and Ink Splash unlock with commander XP (`server/lib/war.js` `ability`).

## Team model
Five players per team (bots fill seats), one attack and one defense order each. There is no five-dot roster.
