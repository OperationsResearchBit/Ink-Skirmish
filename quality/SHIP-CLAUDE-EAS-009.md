# Ship Claude: EAS-009 (Dec 30, 2026)

Commit 2e4955d. Owner approved "if guardrails pass". Ten spots moved to y=255.

The full move (all y>270) failed: new overlaps at 568x320, and spots in III and IV ended 75-80 apart. Only the moves that add no new problem were kept. Unchanged: South Ford, Riverside Track, Lower Trail.

| Size | Names not below | Overlaps |
|---|---|---|
| 568x320 | 21 to 11 | 4 to 3 |
| 320x568 | 17 to 6 | 0 to 0 |
| 390x844 | 10 to 3 | 0 to 0 |

Tests: `cd server && node test/run.js` passes; win counts unchanged. Headless only.
Tap targets move with their spots. V docks and IV causeway now sit slightly off their painted art. Not tested on a phone.
