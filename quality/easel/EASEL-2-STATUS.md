# Report back to Easel-2MD (Dec 31, 2026)

Register: `easel/EASEL-2.md` in Ink-Drafts. ChatGPT edits it, so this is a
report for consolidation.

| Register item | Found in Ink-Skirmish |
|---|---|
| Issue #11, guard in CI | Done: `.github/workflows/tests.yml` runs `quality/easel/test.js`. |
| Campaign maps have no drawings (its EAS-039) | Closed: chapters I and VIII show drawn maps (headless, 390x844). II-VII viewed: [maps](EASEL-2-MAPS.md). `art:[]` is still empty; that alone is not the test. |
| Frame probe not loaded (its EAS-039 note) | Done in `7204e9b`, use `?perf=1`. |
| README-001, "Draw" should read "Stalemate" | Done in `064d67b`. |

**Numbering clash:** the register reuses EAS-033 to EAS-039 for other work
than the tickets in this folder (here 033 is Sneak, 039 is the frame probe).
Please renumber there, for example with an E2- prefix.

**Jan 1, headless evidence:** [two-client 5v5 and landscape](EASEL-2-5V5.md)
(for the P0 rows in `RELEASE-GAPS.md`); [FP-01 gate](EASEL-2-FP01.md): no-go for
FP-02, `FLOW.step` never runs in a match.
