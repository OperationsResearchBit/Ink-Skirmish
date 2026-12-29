# Codex reference plates and safe lightbox

**Status:** art-direction and accessibility prototype only. No runtime files, combat rules, onboarding flow, or live assets changed.

## 1. Visual direction from the art-team brief

Use this palette for Codex editorial plates and prototypes:

| Role | Color | Use |
|---|---|---|
| Vellum | `#fdfaf2` | paper / canvas |
| Gold leaf | `#d4af37` | thin frame, section markers, emphasis |
| Crimson | `#b8292f` | attack illustration |
| Cobalt | `#1f5aa6` | defense illustration |
| Dark umber | `#2b2117` | readable labels and linework |

**Do not silently replace live team colors.** The current Battle Report uses `#d92d20` and `#2f5bea`; battlefield renderers also take their color from live team state. Keep this Codex palette scoped to the reference artwork until the art team and owner approve a shared palette migration.

Keep the command hierarchy redundant: attack is solid and directional; defense is dashed. Do not make team or order meaning depend on hue alone. Landmark linework, paper grain and gold frame must sit behind paths and squad marks, not compete with them. Review every plate at 390px.

## 2. First verified teaching plate

The first sandbox plate is **Two Orders, One Plan**:
- Attack the Village with a solid crimson route.
- Hold the Bridge with a dashed cobalt defense line.
- Ridge is shown as a landmark, not as a new scoring rule.

This wording follows the existing tutorial copy in `docs/game/tutor.js`. It teaches the two existing orders and avoids inventing a maneuver bonus.

Do not publish Direct / Flank / Envelopment as live mechanics yet. They may be explored as concept-art or future Codex research, but a diagram must not imply a capture bonus or resolver behavior that the authoritative rules do not implement. The contact geometry work reviewed elsewhere is not automatically a live combat rule.

## 3. Lightbox helper review

Gemini's draft has the right idea—one compressed local image, a short animation and a tap-to-close reference—but should not be copied verbatim.

Issues in the supplied snippet:
- Dynamic `imgSrc` and `caption` are interpolated into `innerHTML`. This is an injection risk and needlessly creates markup from data.
- A clickable full-screen `div` has no native dialog semantics or keyboard behavior.
- There is no explicit close button, accessible image description, focus management or reduced-motion handling.
- It does not constrain image URLs to local assets.

The repository already uses native `<dialog>` and `showModal()` in its lesson and post-match UI. The sandbox helper therefore uses a native modal dialog, creates DOM nodes directly, catches malformed URLs, assigns `img.src` only after same-origin and file-type checks, sets captions with `textContent` and `aria-describedby`, supplies alternative text and a close button, supports the browser's Escape/focus behavior, and disables its 220ms animation for reduced-motion users.

## 4. Prototype files and limits

- `drafts/sandbox/codex-plate/codex-plate.svg`: small vector Codex illustration, 2,945 bytes.
- `drafts/sandbox/codex-plate/codex-plate.js`: isolated lightbox helper, 1,811 bytes; classic script, no imports.
- `drafts/sandbox/codex-plate/demo.html`: preview page.

The SVG is a sandbox reference, not a final production asset or a pixel-perfect runtime screenshot. Generated raster art selected for `docs/` should be compressed to WebP and remain below 150 KB, with dimensions chosen for the actual mobile display. Keep large originals out of the live client directory.

## 5. Runtime handoff to Claude

Claude owns `docs/`. Before integration:
1. Review this source-grounded prototype and current `docs/game/lessons.js`, `docs/game/codex.js`, `docs/game/files.js` load order and active menu flow.
2. Choose a quiet, discoverable entry in How to Play / Tactics or the pre-match Codex. Do not open it automatically during a live match, active stroke, READY lock or result transition.
3. Keep the image URL local and versioned. The server does not need to know about Codex art.
4. Preserve the user's previous interaction and return focus when the dialog closes.
5. Add the helper only if there is a real reachable UI entry point; an unused utility is not a shipped feature.
6. Keep the helper below the 2,048-byte client limit and use the existing classic-script loader. No module imports, new framework, or new network dependency.

## 6. Acceptance checks

- Keyboard: open, close button, Escape, and focus returns to the trigger.
- Screen reader: dialog name, image alternative text, concise caption and close action are announced.
- Safety: no dynamic `innerHTML`; reject cross-origin URLs and unsupported file types.
- Motion: the 220ms transition is disabled under `prefers-reduced-motion`.
- Layout: image remains inside 92vw / 78vh, scroll-free at 390px, and readable in portrait and landscape.
- Flow: opening the guide never blocks an in-progress order or silently changes gameplay state.
- Assets: live raster plate is WebP under 150 KB; original high-resolution artwork stays outside `docs/`.
- Quality: run syntax checks, client-size guard and relevant UI/browser tests on the same SHA.

## 7. Current verification

The sandbox helper was checked with `node --check` after URL and caption hardening and measured at 1,811 bytes. A temporary mocked-DOM smoke harness passed six checks: cross-origin rejection, non-image scheme rejection, malformed URL rejection, same-origin WebP opening, caption/alt text assignment, and one-time style insertion. These checks do not prove native browser dialog behavior, screen-reader behavior, physical-phone layout, or production integration.
