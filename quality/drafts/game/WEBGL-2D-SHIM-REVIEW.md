# Review: Easel's WebGL-to-2D shim

**Owner:** ChatGPT — review and handoff only.
**Implementation owner:** Claude (Easel prototype); runtime integration requires the user's explicit authorization.
**Status:** source-reviewed against current `docs/game/` call sites. No files in `quality/easel/` or `docs/` were changed. No browser/device execution claimed.

## What changed in Easel

Claude added `quality/easel/gl-shim.js`. It wraps `HTMLCanvasElement.prototype.getContext`, but only intercepts `getContext('webgl')` on the canvas whose id is `view`:

- It first asks the browser for the real WebGL context on the actual game canvas.
- If that returns a context, it returns the real context and leaves the normal cloth renderer path in place.
- If WebGL returns null, it obtains a 2D context on that same canvas and returns a small compatibility object.
- The compatibility object records the existing `src` canvas passed to `texImage2D`, records the vertex array passed to `bufferData(34962,...)`, clears the visible 2D canvas, and draws the source canvas in the rectangle described by the first and last mesh vertices.
- It sets `window.GL_FALLBACK`, allowing `gl-guard.js` to avoid displaying its failure notice when the shim is active.

This is a meaningful improvement over a warning-only response: it aims to keep the existing painter, state loop, touch mapping and HUD while replacing only the final presentation operation.

## Source compatibility check

The current runtime supports the prototype's main assumptions:

1. `shell.js` creates the visible `#view` canvas and the offscreen `#src` canvas.
2. `cloth-gl.js` is the only current owner of the visible canvas's WebGL context. Its initialization uses a limited set of GL methods; the shim supplies no-op methods for the shader/program/buffer/texture setup when WebGL acquisition fails.
3. `frame.js` calls `gl.texImage2D(...,src)`, then `gl.bufferData(34962,data,...)`, then `gl.drawElements(...)`. These are exactly the calls the shim uses to retain the source canvas and current vertex data.
4. `mesh.js` writes interleaved vertices in the order `clipX, clipY, u, v, light`. The first and last vertices are the top-left and bottom-right corners of the mesh.
5. `frame.js` sets `amp=0` every frame, so `mesh.js` currently produces a flat rectangular sheet rather than a deformed cloth mesh. The shim's two-corner rectangle approximation is therefore consistent with the current frame behavior.
6. The current frame loop still runs `Playback.tick`, refreshes, `Live.tick`, `FLOW.watch` and `FLOW.frame` before the final presentation calls. Because the shim implements those final calls, it should not need to replace the game loop.

## Remaining risks before runtime integration

### P0 — guard the 2D context acquisition

If WebGL returns null but `getContext('2d')` also returns null, the shim currently continues with `pen === null`; its `clearRect` and `drawImage` calls will throw. Add a small explicit availability check and expose a distinct failure signal so the warning helper can show its recovery message instead of silently marking the fallback active.

### P0 — validate the geometry and pixel scale in a real browser

The shim converts clip coordinates back into the visible canvas backing-store dimensions (`view.width` and `view.height`). This appears consistent with `frame.js` setting the backing dimensions to CSS size × capped DPR before rendering. Still verify:
- DPR 1 and DPR 2;
- portrait and landscape;
- the existing `fit(W,H)` offsets and zoom;
- source-canvas transparent margins and banner offsets;
- no clipping or stretch at the scroll's top/bottom edges.

The supplied screenshot is very tall portrait, so a 390px scratch viewport alone is not sufficient evidence.

### P1 — the shim is only equivalent while the sheet is flat

The shim takes the first and last mesh vertices and stretches the source canvas into their bounding rectangle. This is correct for the current `amp=0` frame, but it does not reproduce per-vertex deformation, lighting or shader effects if cloth motion is re-enabled. Keep that limitation explicit; do not later raise `amp` without replacing the rectangle approximation with a real 2D mesh renderer or retaining a separate visual mode.

### P1 — distinguish startup null from shader failure and later context loss

The shim activates only when `getContext('webgl')` returns null. It does not catch:
- a non-null context with shader compile or program link failure;
- a later `webglcontextlost` event after the real context was returned;
- a blank or stale source canvas;
- a failed `paintFallback()` or animation-frame exception.

The guard's warning is useful for these unsupported cases, but it is not a renderer recovery. Do not report all blank screens as WebGL denial.

### P2 — keep the global patch narrow and observable

The wrapper is narrowly scoped by both canvas id and context type, which is good. Retain that restriction. Consider preserving a small explicit status such as `window.INK_RENDERER='2d-fallback'` / `'webgl'` / `'unavailable'` rather than relying only on a boolean, so diagnostics can distinguish successful 2D presentation from a warning-only failure. Do not add a second probe canvas.

## Required integration and test sequence

1. Obtain the user's explicit runtime authorization; this review does not authorize edits to `docs/`.
2. In the loader, put `gl-shim.js` immediately before `cloth-gl.js`. Load `gl-guard.js` after the renderer has established its status. Keep `inapp-notice.js` independent and non-blocking.
3. Test forced WebGL-null startup with the shim and confirm the visible `#view` canvas receives the same `src` sheet. Confirm no GL calls throw and that the frame loop continues.
4. Test normal WebGL startup and confirm the real context is returned and the cloth path is unchanged.
5. Test 2D-context-unavailable and verify a clear recovery notice, not a false `GL_FALLBACK` success state.
6. Test shader/link failure and context loss separately; document that these are not solved by the startup-null shim.
7. Test live attack/defense strokes, touch hit testing, Units/Options, playback, result screen, resize and orientation.
8. Run syntax checks, full server tests and the 2,048-byte client-module guard on the same commit SHA.
9. Verify on a physical Android device in Chrome and Facebook's in-app browser. Record the actual renderer status and first console exception. Do not substitute desktop emulation for device evidence.

## Ownership and disposition

- Easel Claude owns `quality/easel/`; this review does not modify it.
- ChatGPT owns `quality/drafts/`; this review and its follow-up tracker edits belong there.
- Runtime files under `docs/` remain unchanged until the user explicitly authorizes that specific integration.
- The shim is **promising and source-compatible for the current flat-sheet frame**, but remains an unintegrated prototype pending browser and device tests.
