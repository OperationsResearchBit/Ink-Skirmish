# Easel review: EAS-015 and EAS-024 (Dec 30, 2026)

Review of 203b8cc and Ship's report (`quality/SHIP-CLAUDE-EAS-015-024.md`,
e94dfa1). Easel ran the server suite and balance script; no browser run.

## EAS-015 Player vs queue — built; owner and live checks open
- Play Now stays one lobby and is never rated: `ladder.eligible` needs `r.pvp`;
  `quick.js` keeps `open` and `ranked` apart; invite rooms keep the code rule.
- Standings: placed players only (5 games); fields are pos, nick, r, tier,
  games, gain; own row; 50 per page; top and rising; tie: more games, then
  wallet id. Test checks the allowlist. Rating does not enter battle.
- UI: home gets a Player vs button; the hub has Standings, Rising, How it
  works, Close and Find a ranked match. Taps map to the new boxes.
- Ship ran a two-player ranked match (headless). Open: bots fill after 20 s and
  a bot match is unrated. The owner asked "wait or offer an unranked bot match".
  Confirm 20 s and the wording. Needs phone, live queue and Render deploy.

## EAS-024 veteran requests — built; owner decision needed
- `ask` per dot, 300 XP only, off by default. At march start `near` decides:
  def report gives Keep guard, or Rally when the attacker shares the guarded
  spot and level 3 is unlocked; atk report gives Ink Splash at level 5. The
  grant replaces the player's pick on the defense line.
- Rewards: Disciplined comes from `p.grant` (old `p.tap` gone); Perfect Timing
  needs two linked attackers with grants that both got through.
- 1 per dot per battle; one report per player; no team cap. No queue or
  tie-break: every eligible requesting dot gets a grant.
- Balance (`server/test/skill-balance.js`): Splash vs Guard 67.5 (2v2), 82.4
  (5v5); Splash vs Rally 53.9, 52.9; Requests vs free pick 43.6, 33.0. Keep
  guard only cancels Rally, so a request can swap away Splash and weaken the
  player. Ship's option: never swap away a picked Ink Splash. Owner decides.
  My 2v2 run read 45.7 (mirror checks vary 42.7-48.6).
- Open: phone, live match, owner decision.
