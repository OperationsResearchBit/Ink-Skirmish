# FP-01 stop/go gate: FLOW solver (Jan 1, 2027)

Wrapped `FLOW.step` and `FLOW.frame` for one whole Quick Play match (draw,
march, result), headless Chromium, local server.

| Viewport | `FLOW.frame` calls | `FLOW.step` calls |
|---|---|---|
| 390x844 | 633 | 0 |
| 844x390 | 813 | 0 |

**Result: NO-GO for FP-02** (fixed-step FLOW clock). The solver does not run in
ordinary play, so tuning it cannot change performance. Turning it on would be a
separate owner decision.

Not measured: frame times, phone, 5v5.
