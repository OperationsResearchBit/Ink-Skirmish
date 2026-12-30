# TICKET EAS-022 — Watercolor wash, opt-in (P3)

**Status:** built in ee8db76 behind `?pixi=1`. Screen review open.
From draft E2-006. Not the default look.

- [Prototype texture helper](EAS-022-wash-texture.js) (1,990 B), copied as is
  to `docs/game/pixi-wash-texture.js`
- [Before/after preview](EAS-022-WASH-PREVIEW.html)

## Built

`docs/game/extra-files.js` loads the helper first. `docs/game/pixi-wash.js`
keeps the `?pixi=1` gate, draws into a 660x500 canvas texture with a Pixi
sprite (`pointer-events:none`, multiply blend), limits redraws to 80 ms, and
fails closed when Pixi is blocked. Static, so reduced motion holds. It uses
only the public front line, so it reveals no hidden orders.

## Review

See [EAS-REVIEW-022-033.md](EAS-REVIEW-022-033.md).
- Ship: default off and blocked Pixi stay unchanged. The wash tints result
  cards slightly. Decide: hide the wash in `done`, or accept the tint.
- Still open: screen check, phone, 5v5, real reduced-motion setting.
