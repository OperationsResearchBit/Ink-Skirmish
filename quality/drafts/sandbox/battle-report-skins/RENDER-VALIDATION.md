# Battle Report skin validation — execution sheet

**Purpose:** verify the narrow runtime change described in `../game/BATTLE-REPORT-SKIN-INTEGRATION.md` once Claude has implemented it. This is a new QA artifact; it does not change the existing comparison prototypes or runtime.

## Why this is a separate gate

The current share-card renderer is a real 1080×1080 Canvas export. The existing `skin-comparison.html` is an art-direction study, not a faithful execution of the four live skin algorithms. The production skin API draws into the caller's current Canvas state: stroke color, alpha, width and dash are meaningful inputs. Pencil temporarily changes dash geometry; Powder uses fillStyle and draws particles. Therefore the final implementation must isolate every skin draw with `save()` / `restore()`, then verify the exported pixels—not just inspect a CSS approximation.

## Required test matrix

Run every row with the same fixed resolved match fixture and compare against the neutral baseline.

| Skin | Side | Attack | Defense | Opponent |
|---|---|---|---|---|
| Ink | Red and blue | Own full path + solid arrowhead | Own dashed ring | Neutral gray, simplified path |
| Crayon | Red and blue | Own full path + solid arrowhead | Own dashed ring | Neutral gray, simplified path |
| Pencil | Red and blue | Own full path + solid arrowhead | Own dashed ring | Neutral gray, simplified path |
| Powder | Red and blue | Own full path + solid arrowhead | Own dashed ring | Neutral gray, simplified path |

Include a mixed-order card with both an own attack and own defense plus at least one opponent attack and defense. Test both sides as the viewer.

## Functional assertions

1. Changing the equipped skin changes only the player's own order texture.
2. The result title, spot count, objective ownership, map, order endpoints and team colors remain identical for all four skins.
3. The own attack still has a continuous, unmistakable arrowhead; the skin texture must not replace or obscure direction.
4. The own defense remains visibly dashed. Pencil and Powder must not turn it into a continuous ring.
5. Opponent marks remain neutral gray and reduced opacity; opponent attack geometry stays HQ-to-objective only. Assert no enemy `pts` are passed to a drawing function.
6. Skin rendering does not leak Canvas state into the next order: strokeStyle, fillStyle, globalAlpha, lineWidth, lineDash, lineCap and lineJoin after each draw must match the caller's saved state.
7. The renderer tolerates an unknown skin index by using the existing Ink fallback.
8. Sharing remains an explicit user action. The share sheet, cancel behavior and PNG-download fallback are unchanged; no automatic post, network request or stored match history is introduced.

## Visual capture protocol

- Capture each skin at 390 CSS px preview width and at the native 1080×1080 export.
- Use the same fixed battle fixture, same side and same order geometry for comparisons.
- Inspect the attack arrowhead at 200% zoom; inspect the defense dash gaps at 200% zoom.
- Check red and blue independently against the parchment background and neutral opponent marks.
- Compare outcome text and spot marks pixel-for-pixel across skins, allowing differences only inside the own-order stroke regions.
- Record browser, viewport, device pixel ratio, commit SHA and screenshot filenames. A desktop browser capture is not a phone test.

## Failure cases to deliberately exercise

- A skin draw followed immediately by a gray opponent order.
- A defense ring followed by a solid attack arrowhead.
- Powder after a dashed path and before a solid path (fillStyle and dash-state leakage).
- Pencil with short dash gaps and a small ring.
- Crayon with a tight arrowhead turn.
- Invalid/missing skin selection.
- Share cancellation and unsupported native file sharing.

## Exit criteria

- All functional assertions pass for both sides and all four skins.
- No outcome/map/order-geometry regression.
- 390px and 1080px captures are reviewed and attached to the implementation PR/commit.
- Full server test suite and client-module size guard pass on the same SHA.
- Physical phone share-sheet and download fallback are tested separately before calling the feature device-verified.

## Current status

**Not run.** This sheet is an execution plan, not test evidence. It is ready to use after Claude's runtime integration. Existing runtime files and the existing Battle Report design artifacts were not edited.
