# Codex plate + trigger — source-checked integration handoff

## Art direction

Use the supplied portrait Codex concept as the visual reference:
- Heading: “Codex · Two Orders, One Plan”
- Map landmarks: Ridge, Bridge, Village, Headquarters, river and terrain.
- Crimson solid attack route: Headquarters to Village.
- Cobalt dashed defense route: hold Bridge.
- Vellum palette: `#fdfaf2`, gilt `#d4af37`, crimson `#b8292f`, cobalt `#1f5aa6`.
- Caption: “Attack Village. Hold Bridge. Two orders tell one clear story.”

This is a tutorial illustration of the existing two-order loop. It must not imply an unimplemented flank bonus, envelopment bonus, or new combat effect.

## Verified repository state (main at handoff)

- `docs/game/codex.js` exists and is already loaded from `docs/game/files.js`. It styles battlefield rings, menus and terrain with a gilt Codex treatment. It is not a modal/lightbox API.
- `docs/game/tutor.js` already teaches the exact example: attack Village (spot index 2), hold Bridge (spot index 1).
- `docs/game/init.js` wires the existing `#how` button to the interactive tutorial (`tutOn=true`); it is not an unused slot.
- `docs/game/tap.js` handles battlefield pointer input and checks `state==='plan'`; no `body.ink-drawing` class is set in the inspected tap handler.
- `docs/game/files.js` explicitly lists classic scripts in load order. Any new runtime modules must be added there.
- Neither `docs/game/codex-plate.js` nor `docs/game/codex-trigger.js` exists on the inspected main SHA. The earlier prototype path under `quality/drafts/sandbox/` is not a runtime path.

## Required implementation order

1. Add a classic-script `docs/game/codex-plate.js` module, under 2,048 bytes, with header `/* System: UI. ... */`. It must create a native `<dialog>`, use DOM APIs and `textContent` (never dynamic `innerHTML`), include a visible close button, accessible dialog labeling, meaningful image alt text, and close on Escape. Add safe same-origin image URL validation. Expose `window.InkCodexPlate.show(src, caption, alt)` because the art-team trigger passes three arguments.
2. Store the final optimized illustration under `docs/` as WebP, target <150 KB (prefer <120 KB if legibility survives). The supplied reference image is a 1152×1536 WebP at approximately 177.5 KB; it needs optimization before shipping. Keep its portrait aspect ratio and check labels/paths after compression. Do not commit the raw oversized source as a runtime asset.
3. Add `docs/game/codex-trigger.js`, classic script under 2,048 bytes, with the same UI header. Mount only once. Handle both DOM-ready states: if `document.readyState==='loading'`, register DOMContentLoaded; otherwise mount immediately. Do not rely on a DOMContentLoaded listener alone because the game loader may evaluate the module after that event.
4. Trigger must not intercept battlefield drawing. Do not assume `body.ink-drawing` exists: the inspected `tap.js` uses `state`, `pen`, and `view` directly. Verify the final script load order and use a safe guard based on the actual drawing lifecycle (e.g. active pointer/pen), not an invented CSS class. Keep the button outside the battlefield canvas and away from existing top HUD controls; inspect 390px portrait and landscape before choosing coordinates.
5. Add both files to `docs/game/files.js` in dependency order: plate API before trigger. Add the optimized asset path as the image source. Keep existing `#how` behavior intact; the Codex plate supplements, rather than replaces, the interactive tutorial.
6. Update `quality/easel/README.md` only after runtime integration and tests are complete.

## Acceptance tests

- Open Codex from a discoverable Tactics control in home/menu context and during a safe non-drawing battle state.
- Attempt to open while an order stroke is active; no modal opens and no pointer event is stolen.
- Verify the dialog closes via close button and Escape, has accessible name/description, and returns focus to the trigger.
- Verify image load failure leaves a usable close path and readable caption.
- Confirm `#how` still launches the existing interactive tutorial unchanged.
- Confirm 44px minimum tap target and no overlap with HUD, board, or system safe areas at 390px portrait and landscape.
- Confirm both new JS files are below 2,048 bytes and are classic scripts with no imports/exports.
- Run full server suite and client-size guard on the same SHA. Test a real phone; emulation is not physical-device evidence.

## Important corrections to the supplied trigger proposal

- The proposal calls `InkCodexPlate.show(src, caption, alt)`; implement that exact API, rather than silently dropping its third argument.
- `DOMContentLoaded` may already have fired when the game's dynamic loader evaluates a module; support both ready states.
- `body.ink-drawing` is not established by the inspected runtime source. Do not add a CSS-class dependency without implementing and testing its lifecycle.
- A fixed top-right button may cover existing HUD controls. Determine placement from the actual layout at phone dimensions before enabling it.
- The source art is currently a design reference, not a committed optimized runtime asset.

## Scope

This handoff is design/source documentation only. It does not add runtime code, a Codex button, a dialog, or an image asset. Claude owns runtime integration. Keep the separate Battle Report contrast fix ahead of cosmetic texture work.
