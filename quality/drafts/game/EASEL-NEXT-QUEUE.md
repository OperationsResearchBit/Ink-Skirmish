# Easel implementation queue — source-checked

**Purpose:** translate the current `quality/easel/README.md` into a safe, ordered handoff. Drafts here are not runtime features. Claude owns `docs/` and performs the actual integration.

## 0. P0 — Android/Facebook blank battlefield

Use `MOBILE-BATTLEFIELD-BLANK-DESK-INVESTIGATION.md`. The supplied screenshot shows HTML HUD controls over the wooden desk while the parchment play surface is absent.

Source audit found an unhandled WebGL-null path in `cloth-gl.js`; `fallback.js` paints only the hidden source canvas and is not a visible 2D fallback. Instrument the affected browser before selecting the fix. Do not infer Facebook denied WebGL without device evidence. Keep this as the release-blocking visual defect.

## 1. P1 — Restore Battle Report order contrast (before cosmetics)

Easel provides an exact one-line patch and source handoff:
- `quality/easel/CARD-ORDERS-CONTRAST-FIX.md`
- `quality/easel/fix-card-colour.patch`

The audited live `card-orders.js` still sets alpha but never resets `strokeStyle` after the spot-label drawing in `card.js`; therefore order lines inherit the near-white vellum stroke. Set marker gray per order before either attack or defense rendering. Preserve own/opponent alpha, attack arrow geometry, defense dash, and alpha reset.

This is the smallest live defect with a supplied patch. Claude should apply it, add the regression assertion, and run the report tests/full suite/client byte guard on one SHA. Do not combine it with a skin redesign.

## 2. P2 — Equipped skin on the player's Battle Report orders

After baseline contrast is fixed, use `BATTLE-REPORT-SKIN-INTEGRATION.md` and inspect `quality/easel/card-skin.js` against the current source.

Verified contracts:
- `Banner.skin()` is available before card scripts load.
- `Skins.line(ctx,points,skin,width)` preserves the caller's stroke color, alpha, width and dash semantics while drawing the selected cosmetic texture.
- The current card deliberately hides the opponent's full attack points; retain that privacy boundary.
- Keep attack arrowheads solid and clear; keep defense rings dashed.
- Wrap cosmetic drawing in Canvas save/restore because individual skin renderers can change additional context state.

Do not integrate the Easel helper verbatim without validating its `isMyOrder` point-matching against the actual `strokes` and `battle.orders` lifecycle. The source-grounded draft handoff uses the order's existing `ours` flag and current `Banner.skin()` API, avoiding a new point-matching dependency.

## 3. P3 — Campaign Field Reel

The Easel reel is a useful prototype but less defensive:
- Its `reelPage(i)` assumes valid chapter data.
- It does not return a success/failure result.
- The button has no accessible dialog label or focus restoration.
- It appends a Play button and reel button as separate controls only if its hook is adjusted; do not nest buttons.

Use `CAMPAIGN-FIELD-REEL-INTEGRATION.md` plus the revised `drafts/game/reel.js` and `reel-button.js`. These validate chapter/point data, create a labelled route SVG, respect reduced motion and restore focus. The route is a chapter illustration, not a recorded battle or player order.

## 4. P4 — Army shelf unit descriptions

Use `drafts/units/ARMY-CODEX-INSPECTION-COPY.md` and the five copy files. The current signature registry has 37 entries, not merely the 32 portraits. Run:

```sh
node quality/drafts/units/codex-copy.test.js
```

Then integrate descriptions through the existing shelf hook without changing XP thresholds, unlock state, stats, synergies or combat.

## 5. Deferred — Codex plate trigger

Do not add the Codex trigger until the requirements in `quality/easel/CODEX-PLATE-TRIGGER-INTEGRATION.md` are met: native dialog API, optimized same-origin asset, actual active-drawing guard, safe mobile placement, and preservation of the existing `#how` interactive tutor. The proposed `body.ink-drawing` class is not established by the audited pointer handler.

## Integration and release discipline

- Add any runtime classic scripts to `docs/game/files.js` in dependency order.
- Keep each client module below 2,048 bytes where the guard applies.
- Preserve classic-script/no-dependency architecture.
- Never let cosmetics alter order geometry, combat resolution, hidden information or progression power.
- Run syntax checks, relevant tests, full server suite and client-size guard on the same SHA.
- Verify actual Android portrait/landscape on a physical phone; do not treat emulation or a desktop preview as phone evidence.
- Update Easel README only after its runtime work and tests are complete.
