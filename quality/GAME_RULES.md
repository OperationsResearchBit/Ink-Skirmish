# Design and balance guardrails
Pillars: command with ink, personality-driven dots, tactical strategy.

- Equal baseline strength for every army.
- Personality changes behavior. Drift is capped. One exception: a trained attacker gets up to +3% speed when acting in character (900 XP cap). Guards get none.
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

## Synergy conditions
| Synergy | Happens when | Nudges | Battle effect |
|---|---|---|---|
| Anvil & Hammer | A guard blocks while the partner gets through | Support | Small |
| Breakthrough | A linked pair gets through a guarded spot | Aggression | Small |
| Rallying Bond | A linked pair with a wounded dot both get through | Support | Small |
| Perfect Timing | A linked pair whose attack dots both have a granted HQ request, and both get through | Aggression | None |
| Flexible Formation | Your attack is stopped, your guard blocks, the partner gets through elsewhere | Independence | None |
| Early Warning | Your guard blocks and the partner attacks an unguarded spot | Leadership | None |
| Loose Command | You lead a link through, a teammate gets through alone elsewhere | Independence | None |
| Open Flank | A teammate is stopped at a guarded spot, you get through an unguarded one | Independence | None |

## Not met yet
- An active synergy is still a small edge for players with more history.
- Rally and Ink Splash unlock with commander XP (`server/lib/war.js` `ability`).

## Team model
Five players per team (bots fill seats), one attack and one defense order each. There is no five-dot roster.


## Balance evidence requiring an owner decision

The release evidence currently records a possible owner-harming arrival-speed interaction: with a 2% speed bonus, the dot was stopped (wounded and lost a rank) in 36.1% versus 32.5% of 5v5 random matches, and 19.8% versus 19.1% of 2v2 random matches (100,000 random matches). This is a warning signal, not proof that every speed bonus is harmful in every matchup. Keep the finding open for an explicit owner decision; do not silently tune, remove, or expand the bonus from documentation work. Record the tested commit, simulation setup, sample size, and comparison whenever this evidence is rerun.

The current 10,000-match trained-versus-new evidence reports a highest trained win rate of 50.7% against a 52% ceiling, but commander abilities were not simulated. Do not describe that result as complete balance validation until the missing interactions are either included or explicitly scoped out by the release owner.

## Clean stroke
A smooth line of at least 60px counts double. An attack's tip must be within 30px of the spot centre; a defense's middle within 60px. A clean attack needs two defenders; a clean defense counts as two (it does not stack with other defense bonuses). Bots draw no paths, so they never get it. Taught in Drawing drills 7 and 8.
