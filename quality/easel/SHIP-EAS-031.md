# TICKET EAS-031 — How fast ink fades (P3)

**Status:** before 025. Test first, then tune.

- Compare `.55` in `ink-flow/step.js` with `.45` and `.65`.
- Wakes must be gone before planning; no muddy build-up.

**Do not paste the supplied tuning.** `dissipation`, `velDamping` and
`curlStrength` are never read, so setting them does nothing. There is no
curl step, and the grid is 64x80, not 64x96. At 60 fps, 0.965 per frame
leaves about 5% after 1.4 s, so it would not stay vivid that long.
