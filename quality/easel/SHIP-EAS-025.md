# TICKET EAS-025 — Squad wakes in replay (P3)

**Status:** ready after [EAS-016](SHIP-CLAUDE-TICKETS.md) review. Plan
first. Source: Gemini art team.

- Marching squads leave soft red/blue wakes during battle playback.
- Draw under tokens, landmarks and order lines.
- Color needs its own 2D layer: `FLOW.splat` carries no color.
- Fade speed comes from [EAS-031](SHIP-EAS-031.md).
- Off when motion is reduced. Measure frame time on a phone.

**Do not paste the supplied `fluid-motion.js`.** The global is `FLOW`,
and `splat(ax,ay,bx,by,vx,vy,r)` differs: the snippet passes color as
`vx`, which would put invalid numbers into the flow.

`pick.js` uses `FLOW.unwarp`, so any push to the flow moves pointer
mapping. It must be fully settled before planning starts.
