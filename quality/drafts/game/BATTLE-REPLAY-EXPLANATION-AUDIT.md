# Battle replay explanation - source audit
Checked against main on 2026-12-29.

## What exists
- server/lib/rules.js resolves attackers in ascending ETA: path length multiplied by (1 - haste). Linked attackers share the pair's earliest ETA.
- A same-spot, same-side defense can stop an attacker; the attacker receives stop=.76. A crossing commander guard instead marks the attacker zapped.
- server/lib/resolve.js broadcasts side, stop, zapped, link, style and allowed path points after orders lock.
- The client already draws an X/guard-readability cue at the stop point. battle-facts.js summarizes through/held approach sides per objective.

## Missing replay data
The battle payload does not include arrival rank, ETA/haste, defender did/out flags, or a per-attack reference to the guard order(s) that stopped it. battle-facts.guard lists defense sides at the objective; it does not identify which defense orders were consumed.

## Safe design boundary
- Existing side + stop data supports a lane-level interception cue and stop-point emphasis. Do not name or spotlight one specific guard squad as the proven interceptor.
- Do not infer "arrived first" from battle.orders array order or token draw order. Neither is the server's ETA resolution order.
- A truthful first-arrival badge needs explicit post-lock arrival-rank data. Exact guard-unit attribution needs an attacker-to-defender reference (possibly multiple defenders for one stop).

## Next gates
Easel: mock up (A) a lane-level stop explanation using existing data and (B) a clearly conditional first-arrival treatment requiring new data.
Ship Claude: assess a post-lock-only arrival rank and matched defender reference, including linked/tied arrivals and multi-guard stops. Keep enemy orders hidden until lock; make no combat-rule changes. Test ties, linked pairs, multiple guards, haste and both team perspectives before runtime work.
