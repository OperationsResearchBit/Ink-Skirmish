# Ready for Ship Claude (Dec 31, 2026)

| Ticket | Apply | Note |
|---|---|---|
| [044 march stands still](SHIP-EAS-044.md) (P1) | `git apply quality/easel/fix-044-march.patch` | tested headless; only with `?march=1` |
| [042 Muster hides targets](SHIP-EAS-042.md) (P1) | `git apply quality/easel/fix-042-muster.patch` | tested headless; only with `?muster=low` |
| [043 clipped progress](SHIP-EAS-043.md) | `git apply quality/easel/fix-043-progress.patch` | tested headless |
| [041 Muster footer style](SHIP-EAS-041.md) | one `sed` line in the ticket | checked headless |

Done: 029 (on by default, `?field=0` for old), 035, 036, 037, 039
(`?perf=1`), 040. Everything else here is a proposal, review or older work:
see [tickets](TICKETS.md).
