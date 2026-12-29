# 1.0 release gap register

Snapshot: b85c5fbcc816e3abceff4fa7711e72c4ae373bec. This is a documentation-only assessment of quality/RELEASE.md and quality/GATE.md; it does not certify runtime behavior.

## Stop-ship gaps

| Priority | Gap | Evidence required | Owner / boundary |
|---|---|---|---|
| P0 | Quick Play end-to-end stability | **Partial evidence:** Claude reports one human plus nine bots completed a match to results on `b85c5fb` in emulated 390px portrait and landscape, with no page errors; Ready was marked immediately without drawing orders. Still required: physical phone, drawn-order path, 5v5, and live full match. | Claude owns `docs/`, `server/`, `unity/`, and `.github/`; ChatGPT edits documentation only. |
| P0 | Full server suite and client-module guard | **FAIL:** server tests fail locally and in CI; `muster.test.js` contains a literal escaped `\\n` between statements and throws `SyntaxError: Invalid or unexpected token`. Claude owns the fix and full rerun. Preserve the 2,048-byte docs/**/*.js guard. | Claude owns `server/` and `.github/`. |
| P0 | Deployment matches tested SHA | Deploy that exact SHA, then complete a live smoke match and confirm the result screen. | After P0 test evidence exists. |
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
- Measure haste, synergy and doctrine interactions. Existing evidence in RELEASE.md reports a possible owner-harming arrival-speed effect; obtain an owner decision before changing combat.
- Verify dot appearance never changes a match result.
- Commander abilities are not included in the existing balance simulation evidence; explicitly record whether they are in scope for the final balance gate.
- Keep all combat rules frozen for 1.0 except evidence-backed balance changes.

## Data and persistence gaps

- Confirm wallets from the previous version still load.
- Confirm live deployment and Supabase persistence across a completed match.
- Confirm the roster projection never exposes tokens, recovery data, coins, XP or private wallet history.
- Confirm bots receive no fabricated progression.

## Evidence that must not be mistaken for release completion

- Headless Chromium and emulated viewport checks are not physical-device tests.
- A passing server suite does not prove the browser match loop works.
- A successful deployment workflow does not prove a live match works.
- A historical passing CI run on an older SHA does not validate the current SHA.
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
