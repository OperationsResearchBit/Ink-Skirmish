# P0 renderer handoff: present the existing battlefield in 2D when WebGL is unavailable

**Owner:** Claude (runtime implementation under `docs/`).
**Draft owner:** ChatGPT (`quality/drafts/` only).
**Status:** source-checked implementation brief; no runtime changes and no device reproduction claimed.

## Why this is the next fix

The current render chain has two canvases with different jobs:

- `src` is the existing 2D source canvas. `fallback.js` paints the parchment, DOM-derived labels, spot rings and strokes into it.
- `view` is the visible canvas. `cloth-gl.js` requests WebGL on it; `frame.js` uploads `src` as a texture and draws the cloth mesh.
- `frame.js` dereferences `gl` during resize, texture upload, viewport setup, buffer upload and draw. `cloth-gl.js` dereferences it immediately after context acquisition.
- `files.js` loads `fallback`, `cloth-gl`, `mesh`, and `frame` in that order.

So the existing “fallback” is a source painter, not a visible renderer fallback. When WebGL acquisition returns null, the visible canvas can remain transparent and expose the desk background while the separate DOM HUD still appears. This is consistent with the supplied screenshot, but does not prove what happened on that phone.

## Required implementation shape

Keep the existing painter as the single source of battlefield content. Add a renderer decision around the existing visible `view` canvas:

1. **Acquire WebGL once.** Keep the existing WebGL path and cloth mesh unchanged when acquisition and initialization succeed.
2. **If WebGL is null at startup, acquire 2D on `view`.** This is valid only because no WebGL context was successfully acquired on that canvas. Do not run a separate probe canvas.
3. **Present `src` directly.** In the 2D branch, draw the already-painted source canvas to the visible canvas using the exact geometry returned by the existing `fit(W,H)`:
   - clear the visible backing store;
   - set a DPR-aware transform (use the same capped DPR convention as `frame.js`);
   - draw `src` at `ox, oy` with width `Banner.W*s` and height `Banner.H*sy` (where `sy=s` when omitted);
   - preserve the current `fit()` values for home/lobby and battle states. Do not invent a second camera or hard-code a different crop.
4. **Keep frame responsibilities.** Continue `Playback.tick`, state refresh, `Live.tick`, `FLOW.watch` and `FLOW.frame` in their current order. Replace only the final GL presentation operation with a branch: WebGL mesh draw OR 2D source-canvas presentation.
5. **Keep dirty semantics.** When `dirty` requests a repaint, call `paintFallback()` exactly as today. The 2D presenter must display the current `src` after it is repainted; it must not depend on a GL texture upload.
6. **Guard the full GL lifecycle.** No GL method may be called when the context is null or lost. The null-at-startup branch is the guaranteed 2D fallback case.
7. **Context loss after successful WebGL acquisition is a separate case.** A canvas that has already acquired WebGL cannot generally acquire a 2D context later. Do not claim that the startup fallback also solves post-acquisition context loss. On loss, stop GL calls and show a non-blocking, recoverable browser-compatibility message or reload guidance unless a separately verified recovery mechanism exists.

## Minimal pseudocode (adapt to the existing globals)

```js
// During the existing view initialization:
const gl = view.getContext('webgl', { alpha:true, antialias:true });
const present2d = gl ? null : view.getContext('2d');

// In frame(), after the existing painter/Live/FLOW work:
if (gl && !gl.isContextLost()) {
  mesh(W,H,s,ox,oy,sy);
  gl.clear(16384);
  gl.bufferData(34962,data,35048);
  gl.drawElements(4,idx.length,5123,0);
} else if (present2d) {
  const d = Math.min(devicePixelRatio,2);
  present2d.setTransform(d,0,0,d,0,0);
  present2d.clearRect(0,0,W,H);
  present2d.drawImage(src,ox,oy,Banner.W*s,Banner.H*sy);
}
```

This is an integration sketch, not a drop-in patch: `cloth-gl.js` currently owns GL initialization and shader setup, while `frame.js` owns the frame loop. Claude should place the branch where those globals and the existing `fit()` result are in scope. If shader compile/link fails despite a non-null context, report initialization failure and decide the fallback before relying on a partially initialized GL program.

## Visual and interaction acceptance

- [ ] On the supplied portrait viewport, parchment fills the same battlefield rectangle rather than showing the desk through the play surface.
- [ ] The same landmarks, squads, spot rings, attack/defense strokes and DOM-derived labels appear; this is the existing `src` image, not a second drawing implementation.
- [ ] Battle and menu transforms match the existing `fit(W,H)` behavior.
- [ ] DPR 1 and DPR 2 are sharp enough; resize and orientation changes repaint correctly.
- [ ] Live strokes remain aligned with pointer/touch coordinates and do not disappear behind the presentation canvas.
- [ ] Units/Options HUD remains above the battlefield and usable.
- [ ] Playback, result states, state transitions and dirty refreshes continue to update.
- [ ] Normal WebGL browsers retain the existing cloth appearance and behavior.
- [ ] No extra WebGL context is created by a diagnostic helper.
- [ ] Null-context test proves the 2D branch is selected without throwing; a normal-WebGL test proves the existing path still runs.
- [ ] Run syntax checks, relevant renderer tests, full server suite and the 2,048-byte client-module guard on the same commit SHA.
- [ ] Record physical Android Chrome and Facebook in-app-browser results separately. Desktop emulation is not physical-device evidence.

## Boundaries

- This is a `quality/drafts/` handoff only. Claude owns any implementation in `docs/`.
- Do not edit `quality/easel/`; Easel Claude owns that folder.
- Do not change combat, order limits, hit testing, objective positions, HUD controls, wallet, progression or save data.
- Do not add a second battlefield painter or a second WebGL probe.
- Do not mark the screenshot defect fixed until the battlefield is visibly restored in the affected browser or the browser is given a clear, tested recovery path.
