# 1.0 release gap register

Snapshot: current `main` documentation refresh, based on runtime source baseline `940d66625bb62f054a25695d942f8d58bdaa7142` and workflow evidence on `c56d0b555bc5872c788d8ce85cf8c9fd8742a523` (2026-12-31). This is a documentation-only assessment; it does not certify physical-device or live-match behavior.

## Stop-ship gaps

| Priority | Gap | Evidence required | Owner / boundary |
|---|---|---|---|
| P0 | Quick Play end-to-end stability | **Partial evidence:** Ship reports a headless Quick Play draw → Ready → Results pass at 390×844 with no page errors on runtime baseline `940d666`. Documentation snapshot `c56d0b5` subsequently passed Server Tests, Pages and itch.io workflows. Still required: physical phone, two-client 5v5, landscape drawn-order path, and live full match. | Ship owns runtime; parallel work stays in `quality/` documentation / disconnected proposals until the gate is cleared. |
| P0 | Full server suite and client-module guard | **Server suite PASS:** Ship reports 33 passing tests on runtime baseline `940d666`; CI [53018787937](https://github.com/OperationsResearchBit/Ink-Skirmish/actions/runs/53018787937) succeeded on docs snapshot `c56d0b5`. **Guard still open:** `.github/workflows/tests.yml` invokes only `node server/test/run.js`; it does not run `quality/easel/test.js`, which enforces the 2,048-byte cap and checks Easel unit-copy / reel data. Capture explicit same-SHA evidence by running that script. The earlier `b85c5fb` syntax failure is superseded. | Ship owns `server/` and `.github/`; no parallel runtime edits before gate clearance. |
| P0 | Deployment matches tested SHA | GitHub Pages [53018786648](https://github.com/OperationsResearchBit/Ink-Skirmish/actions/runs/53018786648) and itch.io [53018787841](https://github.com/OperationsResearchBit/Ink-Skirmish/actions/runs/53018787841) succeeded on docs snapshot `c56d0b5` (itch attempt 2; first attempt raced with the previous channel build still processing). Still complete a live smoke match and confirm the result screen. | After physical-device / 5v5 evidence is scheduled and recorded. |
| P0 | Real-device release validation | Complete the playtest on a physical phone; emulation is not a substitute. Confirm no console errors using remote debugging where available. | Release owner / device tester. |

## High-priority player-experience gaps

| Priority | Gap | Acceptance evidence |
|---|---|---|
| P1 | First-time command comprehension | At least 4 of 5 new players finish unaided and can explain why an attack failed. |
| P1 | Orders and lock-in clarity | ATTACK, DEFEND, READY and selected mode are obvious; missing-order example, drawing acknowledgement and locked-order state are understood. |
| P1 | Sound-off outcome readability | Blocked and breakthrough outcomes are understood without audio. |
| P1 | Mobile War Council | Inspect a dot, field it and select one active synergy at 390px width by touch; council is absent during a skirmish. |
| P1 | Muster roster and identity | Verify both five-player lineups, real nicknames, bot labels, tiers/distinctions/playstyles, privacy allowlist, dismiss/reopen and no planning delay. |
| P1 | 5v5 reliability | Complete one two-client 5v5 match through results, including live room behavior. |

## Balance and fairness gaps

- Run the required 10,000-match trained-versus-new simulation and record the maximum trained win rate; release threshold is 52%.
- Mountain / Breakthrough / veteran arrival-speed bonuses were removed by owner decision in commit `003012f`. Do not restore them. Any future maneuver mechanic needs a separate baseline-vs-new simulation including commander abilities.
- Verify dot appearance never changes a match result.
- Commander abilities are not included in the existing balance simulation evidence; explicitly record whether they are in scope for the final balance gate.
- Keep all combat rules frozen for 1.0. The new tempo / counterplay sandbox is disconnected design evidence only and does not lift the freeze.

## Data and persistence gaps

- Confirm wallets from the previous version still load.
- Confirm live deployment and Supabase persistence across a completed match.
- Confirm the roster projection never exposes tokens, recovery data, coins, XP or private wallet history.
- Confirm bots receive no fabricated progression.

## Evidence that must not be mistaken for release completion

- Headless Chromium and emulated viewport checks are not physical-device tests.
- A passing server suite does not prove the browser match loop works.
- A successful deployment workflow does not prove a live match works.
- A passing Server Tests workflow does not replace the physical-phone, 5v5 or live-match checks; all must be tied to the release candidate SHA.
- The Server Tests workflow does not run `quality/easel/test.js`; a green server CI result is not evidence that the 2 KB / copy guard passed.
- A UI implementation or screenshot does not establish player comprehension.
- The six-dot Vault shelf is a collection-selection feature; it is not proof that six selected dots deploy to the battlefield.

## Safe parallel-work boundary

Claude now reports Quick Play works in emulation, but ownership remains explicit: ChatGPT may edit `quality/`, `ARCHITECTURE.md`, `README.md`, and disconnected art proposals only. Do not edit `docs/`, `server/`, `unity/`, or `.github/`. Pull first, commit small changes to `main` only, and do not create branches. Do not split files before 1.0.

Before every runtime push, Claude's required sequence is:
1. Run the complete server test suite.
2. Play one complete Quick Play match through the result screen.
3. Check for zero browser console errors.
4. Record the tested SHA and evidence before pushing.

## Exit rule

The 1.0 release gate is not complete until all P0 and P1 evidence is recorded against the release candidate, all balance and persistence checks are resolved, and the tested SHA is the deployed SHA. Keep checklist boxes open when evidence is missing.
