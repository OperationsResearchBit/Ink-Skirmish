# Review: live 2D battlefield fallback (29 Dec 2026)

**Observed repository change:** commit `becab514b62efba4545929b572a485396615a4eb` — “Draw the battlefield in 2D where WebGL is unavailable.”

## What is now in the live runtime

The commit adds `docs/game/gl2d.js`, loads it immediately before `cloth-gl.js` in `docs/game/files.js`, and changes the renderer initialization to:

```js
const gl=view.getContext('webgl',{alpha:true,antialias:true})||flatGL();
```

The fallback obtains a 2D context on the existing visible `#view` canvas. It maps the existing WebGL-style calls used by the frame loop to:
- `clear()`: clear the visible canvas;
- `drawElements()`: draw the existing hidden `src` canvas into the rectangle described by the mesh's first and last positions, with the visible canvas DPR scale.

All other methods accessed through the returned Proxy become no-ops. This preserves the existing hidden source canvas as the battlefield painter rather than creating a second map/token/order renderer. The fallback is intended for startup when WebGL context acquisition returns null; it is not a recovery mechanism for a context that was successfully acquired and later lost.

## Important implementation risks to verify

1. **2D context availability:** `flatGL()` does not check whether `view.getContext('2d')` returned null. If it did, `clearRect` / `drawImage` will throw during animation.
2. **Geometry and DPR:** `drawElements()` assumes the first and last entries in `pos` describe the full rectangular sheet and applies `view.width/view.clientWidth` uniformly. Verify this against `mesh()` at portrait and landscape sizes, including non-integer DPR.
3. **Browser compatibility:** `pos.at(-1)` requires support for `Array.prototype.at`; test the actual Android WebView/in-app-browser targets or use index access if the supported browser floor does not guarantee it.
4. **Canvas sizing:** the code assumes non-zero `view.clientWidth` and that the mesh positions are screen-pixel coordinates compatible with the DPR multiplication.
5. **Flat-only rendering:** the 2D fallback intentionally ignores shader, texture, lighting and mesh effects. Current `frame.js` sets `amp=0`, so a flat sheet is consistent with the current frame; future cloth deformation/effects will not be reproduced automatically.
6. **Failure scope:** this only handles a null WebGL context. It does not handle non-null contexts with shader compile/link failures, texture upload errors, or context loss after initialization.
7. **Loop behavior:** frame loop continues issuing GL-shaped calls through the Proxy. Confirm all current and future calls are either harmless no-ops or explicitly implemented in the shim.

## Evidence and status

- Confirmed by GitHub source: `gl2d.js` exists, is loaded before `cloth-gl.js`, and `cloth-gl.js` selects it only when WebGL acquisition returns null.
- Confirmed by source: `frame.js` continues to call the same rendering interface and the fallback's `drawElements()` presents `src`.
- Not established: whether this is exactly the user's uncommitted Codespaces fix, whether the commit is deployed to GitHub Pages, or whether it has been tested on a physical Android device/Facebook in-app browser/mobile app wrapper.
- No independent runtime test or device test was performed in this review.

## Next validation

1. On the exact failing Android target, force/observe the null-WebGL branch and confirm parchment, terrain, squads, objectives and orders render.
2. Verify pointer hit-testing and live stroke alignment in portrait and landscape.
3. Confirm resize, foreground/background transitions and state changes repaint correctly.
4. Exercise both branches: normal WebGL and 2D fallback.
5. Run `node --check` for affected scripts, the full server suite, and the 2,048-byte client-module guard on the same tested SHA.
6. Record device, browser/WebView version, orientation, tested SHA and screenshot/video evidence.

## Ownership

This is a source review only. Claude owns runtime files under `docs/`; Easel Claude owns `quality/easel/`. ChatGPT's work remains in `quality/drafts/` and the mission tracker. No runtime or Easel files were modified.
