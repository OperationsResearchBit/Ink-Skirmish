# Battle Report contrast — verification handoff

**Status:** Runtime correction already exists; verification remains open.
**Checked:** 2026-12-29 on `main` at `442defc9742501b0cb735dea3ea6fd19ee29f6e7`.

## Source findings
- `docs/game/card-orders.js` sets `g.strokeStyle='#3a3a3a'` inside the per-order loop before drawing.
- Current code sorts orders, uses `cardPath`, preserves own/opponent alpha (1/.45), defense dash [4,22], and resets `globalAlpha=1`.
- Do not apply `quality/easel/fix-card-colour.patch` verbatim: it targets the older unsorted `cardLine` implementation.
- `docs/game/card.js` restores the vellum/ink colours around spot rendering; `card-line.js` intentionally inherits strokeStyle.

## Ship Claude verification
1. Inspect existing card/report tests; add a focused regression assertion only if absent.
2. Assert the dark stroke is set before each order's drawing path, for both attack and defense.
3. Render/inspect reports from both viewer sides with attack and defense orders. Check arrowheads, dashed rings, opacity, spot labels, ownership marks, result text and share/download behavior.
4. Run relevant report checks, `node test/run.js`, and `node test/client-modules.test.js` on the same SHA.
5. Report screenshots separately from automated test results. No visual verification is claimed by this handoff.

## Scope
No runtime change is authorized by this note. Keep equipped-skin work, replay explanation and Campaign work separate. Show preview/screenshots before any implementation commit.
