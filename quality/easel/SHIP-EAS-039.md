# TICKET EAS-039 — Frame timing on the phone (P3)

**Status:** ready. For draft FP-01: its console harness needs DevTools.

Copy `perf-probe.js` into `docs/game/` and load it from
`extra-files.js`. Shows only with `?perf=1`. Reads frame gaps; changes
nothing else. It times frames, not `FLOW.step()`.
