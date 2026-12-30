# EAS-015 audit and plan (no code yet)

Paths: Play Now -> lib/quick.js (one shared lobby, bots fill within 8 s).
Invite rooms -> room5.js (have r.code). match.js sets r.rated from
ladder.eligible(): no code, humans on both sides, distinct wallets.
So Play Now can change rating today. No separate co-op or Player vs queue.

Plan:
1. join {mode:'pvp'} opens its own lobby; eligible() also requires it.
2. Play Now stays one lobby, never rated.
3. Standings: server message with nick, position, r, tier, games, gain
   over stored history (max 20), placed players only, plus own row; paged.
4. Tests: rating unchanged in Play Now; settles once; invite unranked;
   field allowlist; sort, ties, paging.

Risks: a separate queue splits few players. Wallets need Supabase to last.
**Owner decides:** if no human opponent arrives in Player vs, wait, or
offer an unranked bot match? Suggestion: offer it.
