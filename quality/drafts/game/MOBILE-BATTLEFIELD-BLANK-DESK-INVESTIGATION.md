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
