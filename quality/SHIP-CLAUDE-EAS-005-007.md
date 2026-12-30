# Ship Claude report: EAS-005, 006, 007 (Dec 29, 2026)

## EAS-006: done except identity (8312e29)
- Open vault is below the unit list. Six visible in a bot match at 320x568, 390x844, 844x390.
- The six change nothing in battle: saved as `inkDeploy` on the device, never sent to the server.
- No permanent dot ID: entries are `UNITS` catalog indices.

## EAS-007
- Done (208b0a7): report legend; light edge on opponent rings.
- Done (97c513b): campaign fits 568x320. Canvas size unchanged.
- Earlier (003375b): stars, Close button.
- Open: labels not all below. 13-22 of 32 are. Reordering moved at most one, so not changed. Low spots lack room; needs spot moves.

## EAS-005: current behavior (no code)
- Targets are spots only (nearest to attack end or defence middle). No squad targeting.
- Server (orders.js) checks phase, Ready, kind, lock; caps 200 points and clamps.
- Planning: enemy gets noisy blots (war.js), never drawn points. Forest hides attack blots unless that team has a forest-affinity player.
- March: rough start/end of attacks heard; sneak or forest is silent (same exception).
- No proximity sensing. Orders revealed after lock.

## Tests
`cd server && node test/run.js`, `node quality/easel/test.js`: pass. Headless Chromium only; report card used sample orders. No phone or human multiplayer.

## Rollback
`git revert <sha>`, each commit is independent.
