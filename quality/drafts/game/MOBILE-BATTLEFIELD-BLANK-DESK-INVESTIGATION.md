# Mobile battle view: blank wooden desk investigation

**Priority:** P0 visual blocker for Android in-app browser playtest.
**Status:** screenshot-backed investigation and Claude handoff; root cause not yet proven. No runtime files changed.

## User evidence

A supplied Android screenshot from the Facebook in-app browser shows:
- The bottom battle HUD is present: **Units** and **Options**.
- The visible game surface is almost entirely the wooden desk texture.
- The parchment battlefield, objective labels, squad tokens and orders are not visible.
- A narrow strip of the lower banner/scroll artwork appears at the bottom edge.

This is not merely a missing Codex or menu button. The battle controls are present while the primary play surface is visually absent. Treat as a blocking rendering defect until reproduced or explained.

## Relevant source facts checked on current main

- `docs/game/hud-render.js` toggles `html.battle` whenever the current state is in the HUD action map. The plan state receives the Units and Options controls.
- `docs/game/hud-style-a.js` displays the HUD in battle and sets `html.battle #view` to a parchment background.
- `docs/game/style.css` sets the page and canvas backdrop to `desk.jpg`.
- `docs/game/cloth-gl.js` requests a WebGL context with alpha enabled and draws the textured banner mesh.
- `docs/game/frame.js` uploads the hidden `src` canvas to the WebGL texture only when `dirty` is set, then draws the mesh.
- `docs/game/fallback.js` paints the hidden 2D source canvas; in plan state it should paint the parchment field, spot rings and drawn orders.
- `docs/game/df.js` defines `deskFrame()` and describes the desk/scroll composition. Confirm the actual call path rather than assuming the function runs.

These facts narrow the investigation to the composition/render pipeline, texture upload, canvas sizing/alpha, or in-app-browser WebGL behavior. The screenshot alone does not establish which one failed.

## Claude: reproduce before patching

Use the supplied screenshot as the visual target. Test both a normal Chrome tab and the Facebook in-app browser on Android at the same device/viewport if possible.

Capture these values on the failing screen:
1. `state`, `document.documentElement.className`, `view.clientWidth/Height`, `view.width/height`, `devicePixelRatio`.
2. Whether `gl` exists, `gl.isContextLost()`, `gl.getError()`, and `gl.getParameter(gl.MAX_TEXTURE_SIZE)`.
3. Whether `src` has non-zero alpha and expected parchment pixels after `paintFallback()`; sample the center of the battlefield and a known desk/frame coordinate.
4. Whether `dirty` is set after `render()`, and whether `gl.texImage2D` succeeds after the source canvas changes.
5. Whether the scroll frame and parchment are actually painted in the source canvas for `state==='plan'`; trace the real call site of `deskFrame()`.
6. Console errors, failed image requests (especially `desk.jpg` and `battlefield.jpg`), WebGL warnings and context-loss events.



## Review of Claude's new Easel WebGL warning helper

Claude's Easel commit `2d4e686558f48fd8929b7b4ff49b19ad0b5f97c0` adds `quality/easel/gl-guard.js` (971 bytes) and updates the board to identify a 2D fallback as the next runtime task.

The warning concept is useful, but the current probe has an integration risk:
- It creates a **second canvas** and requests a separate WebGL context before the game initializes its real `#view` context.
- It calls `WEBGL_lose_context` to release that probe. This extension is not guaranteed to exist; if absent, the extra context may remain allocated.
- Mobile browsers impose finite WebGL context budgets. A probe can consume a slot or cause context churn before the actual game context is requested.
- The warning helper catches a null context and later `webglcontextlost` on `#view`, but it does not detect shader compile/link failure or a blank texture while the context remains alive.

**Recommendation before runtime hook:** do not create a disposable WebGL context. Either:
1. Attach the warning listener to the real `#view` canvas and let `cloth-gl.js` remain the single owner of context creation; have the actual initializer report success/failure through a small explicit signal, or
2. If the helper must probe, request WebGL on the actual `#view` canvas so the game's later `getContext('webgl')` reuses the same context. Confirm this exact load order and avoid a second context allocation.

A context-loss warning is only a symptom message. It does not restore playability. The next actual product fix remains the 2D presentation fallback using the existing hidden source canvas, while keeping a single source of battlefield drawing. The warning must not be mistaken for that fix.

### Updated status of the Facebook recovery work

- `inapp-notice.js` and `gl-guard.js` are Easel prototypes, not loaded by `docs/game/files.js`.
- The Facebook notice has only been tested against a simulated browser identifier; the real Android intent launch remains untested.
- The warning helper's real-browser context behavior is untested.
- No physical-device evidence confirms the user's screenshot is caused by WebGL denial.
- The runtime 2D fallback is still not implemented.

## New source finding: the current fallback is not a WebGL fallback

A deeper read of the current renderer reveals a higher-priority hypothesis:

- `docs/game/cloth-gl.js` assigns `const gl=view.getContext('webgl',{alpha:true,antialias:true})`, then immediately calls `gl.createShader(...)`. There is no null guard before WebGL initialization.
- `docs/game/frame.js` unconditionally calls `gl.viewport`, `gl.texImage2D`, `gl.clear`, `gl.bufferData` and `gl.drawElements`. A missing/lost context is not recovered here.
- `docs/game/fallback.js` is only a 2D painter for the hidden `src` canvas. `frame.js` uploads that canvas into a WebGL texture. It does not draw the battlefield directly onto the visible `#view` canvas when WebGL is unavailable.
- `docs/game/style.css` explicitly sets the visible `#view` background to `desk.jpg`. The HTML HUD is a separate layer and can still render if the WebGL canvas is blank.
- `docs/game/f.js` paints an opaque parchment rectangle in every non-menu state. Therefore, in a normal plan-state paint, the source canvas should contain parchment even if `battlefield.jpg` is not loaded. The latter is only composited during radio/done or the special `battleMarch&&!battle` condition.

**Updated leading hypothesis:** WebGL context acquisition or initialization failure (or subsequent context loss) can leave the desk background and DOM HUD visible while the source-canvas battlefield is never presented. This matches the screenshot particularly well. It is still a hypothesis until the Facebook browser is instrumented.

### Revised diagnostic order

1. Before anything else, record whether `view.getContext('webgl')` returns a context on the affected Facebook browser. Capture the first console exception and script-load completion.
2. If null, verify that `view.getContext('2d')` can be acquired on that same canvas (only if WebGL was not successfully created). Paint a visible test rectangle and the existing `src` canvas using the same `fit()` output.
3. If WebGL exists, record `isContextLost()`, `getError()`, shader compile/link status and texture upload errors; add `webglcontextlost` / `webglcontextrestored` listeners.
4. Verify the hidden `src` canvas after `paintFallback()`: sample the center of the 660×500 parchment field. If parchment is present there but not on screen, the defect is downstream of the 2D painter.
5. Compare Chrome and Facebook in-app browser on the same device, URL, orientation and viewport.

### Concrete implementation direction for Claude

Implement a renderer choice at initialization, not a second independent game renderer:
- If WebGL initializes successfully, keep the existing mesh/texture path unchanged.
- If WebGL is unavailable before context creation, acquire a 2D context on `#view` and present the existing `src` canvas directly using the same `fit(W,H)` transform and the same `Banner.X/Y/W/H` geometry. Repaint on `dirty`, resize and state transitions. Keep the current live-stroke layer and pointer coordinate mapping aligned.
- If the WebGL context is lost after initialization, stop issuing GL calls and switch to the 2D presentation path only if the browser permits acquiring it; otherwise show a clear recoverable browser-compatibility message. A canvas that already acquired WebGL cannot normally be changed to 2D, so do not assume context-loss recovery can obtain a 2D context on that same canvas.
- Keep the hidden source canvas as the single source of battlefield drawing. Do not duplicate map, token or order drawing logic.
- Guard every GL call behind a valid-context path. Do not simply catch the initial exception and leave the desk.
- Do not change gameplay, stroke geometry, hit testing, camera scale, order limits or the HTML HUD.

The visible 2D path may be visually flatter than the cloth mesh; that is preferable to a blank interactive desk. Test texture/canvas compositing and `Live` strokes at 390px portrait and landscape.

### Revised status

The source establishes that WebGL absence is currently unhandled and that the so-called fallback only paints an offscreen source canvas. This is a confirmed architecture gap. It does **not** establish that Facebook actually denied WebGL on the user's device. Physical-device reproduction and the renderer branch remain Claude's responsibility.

## Fix direction

- Restore a visible parchment battlefield and all current map contents in the normal rendering path.
- If the Facebook in-app browser cannot provide a usable WebGL context, use a real 2D presentation fallback or show an explicit recoverable error. Do not leave an apparently interactive blank desk.
- Do not hide the HUD as a workaround; Units and Options are correctly visible and do not replace the battlefield.
- Preserve existing attack/defense geometry, objective positions, squad positions, touch hit-testing, camera fit, and one-attack/one-defense rules.
- Do not introduce a second canvas renderer unless necessary. Prefer repairing the existing source-canvas-to-WebGL texture path and its existing fallback.
- Keep the wooden desk as the outer background only; the paper battlefield must remain opaque and legible.

## Acceptance checks

1. On the supplied portrait viewport, the full parchment field is visible between the top scroll hardware and bottom order controls.
2. Ridge/Bridge/Village or current map landmarks, squads and orders are visible and correctly positioned.
3. Units and Options remain usable and do not cover the main map.
4. Quick Play plan, radio playback and results all render; no blank texture after state transitions or resizing.
5. Chrome Android and Facebook in-app browser both render, or the unsupported browser gets a clear recovery message.
6. Rotate portrait/landscape, resize, background/foreground the app, and recover from WebGL context loss if supported.
7. Run syntax checks, full server suite and the 2,048-byte client-module guard on the same SHA. Record real-device evidence; emulation is not a physical-device pass.

## Ownership

Claude owns runtime diagnosis and changes under `docs/`. This document is the source-grounded investigation brief. Do not mark fixed until the actual Android in-app browser reproduces the repaired battlefield.

## Second user screenshot: persistent blank presentation (29 Dec 2026)

A second portrait capture was supplied from the Facebook in-app browser. Image dimensions are 787 × 1536 pixels. It independently shows the same failure state:

- The browser chrome identifies Facebook as the in-app browser and the GitHub Pages game host is open.
- The upper scroll/wooden frame and the lower edge of the illustrated banner are visible.
- The central play surface is a continuous wooden desk texture; no parchment battlefield, terrain, squads, objectives or drawn orders are visible.
- The **Units** and **Options** controls remain visible near the bottom of the play surface.
- This is consistent with the earlier screenshot: the outer page/frame and DOM HUD render, while the central battlefield presentation is absent.

This second capture strengthens the conclusion that the issue is persistent in the user's Facebook in-app-browser session rather than a one-off transient paint. It still cannot identify whether the failure is context acquisition, shader/program initialization, source-to-texture upload, frame-loop exception, or a layout/compositing fault. Do not state that WebGL is denied without device instrumentation.

### Updated reproduction priority

1. Reproduce the exact Facebook in-app-browser route and portrait layout first; capture the first JavaScript exception and whether the animation frame loop continues.
2. On the actual visible canvas, record its WebGL context, context-loss state, shader compile/link status, and GL errors. Do not allocate a diagnostic context.
3. Inspect the hidden source canvas after paintFallback(). If it contains the parchment while the visible canvas shows desk, isolate the failure to presentation/compositing; if it is blank, trace the painter and dirty lifecycle first.
4. Verify the canvas CSS box, backing dimensions, DPR and fit(W,H) result against the visible scroll frame. The screenshot shows a very tall portrait viewport, so test the actual mobile fit rather than desktop emulation alone.
5. Keep the 2D startup fallback as the product-level remedy for a null WebGL context, but do not let it distract from identifying a possible independent painter, upload or frame-loop exception.

**Evidence status:** two user-supplied Facebook in-app-browser screenshots show the same blank-desk symptom. Neither screenshot contains console, context, shader, texture, or source-canvas diagnostics. Physical-device root cause remains unverified.
