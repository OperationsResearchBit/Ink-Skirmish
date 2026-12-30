# E2 design-ticket completion record

**Branch:** `easel-2`  
**Status:** Three design-only deliverables committed. None is approved production UI/art.

| Ticket | File | Deliverable commit |
|---|---|---|
| E2-001 | `E2-001-DOT-IDENTITY-CARD.svg` | `0fea2309b0c2b29ba3eac2801aae5e100a0f9c05` |
| E2-002 | `E2-002-CHAPTER-1-BACKGROUND.svg` | `e14364041e2672d44b787cfc849e49acb51ef1c3` |
| E2-003 | `E2-003-SENSING-CUE-STUDY.md` | `e5f54fdc2ec18e112b875ed684e4c6bb6083d765` |

All three files are kept under 2 KB. E2-001 uses only the existing Solar catalog name/glyph and makes the absent permanent identity explicit; it shows no fabricated XP, learning or drift. E2-002 is a style sample, not final production art, and does not assume spot positions are final. E2-003 is proposal-only: EAS-005 still needs owner approval and a server-owned sensing fact.

No runtime files, `docs/`, `server/`, or `quality/easel/` files were changed. Easel may now record/review these completed tickets.

## Ink / water refinement — 2026-12-29

Owner direction: smoother ink, richer water texture, fewer web-form-looking controls.

- E2-001 revised as an open parchment folio, with hand-drawn close mark: `61ec582`.
- E2-002 revised with layered translucent water, soft bloom and fluid shore marks; objective halos remain quiet: `1dc30e9`.
- E2-004 interaction direction and command-ribbon sample: `bae5706`, `8098a7f`.

See [E2-004 direction](E2-004-INK-FIRST-DIRECTION.md). Design-only on `easel-2`; no runtime/gameplay files changed. Claude artifact URL was inaccessible here; this follows the owner's written direction, not a claimed reproduction. Visual studies only, not production-approved.


## E2-005 — wet-paper battlefield study — 2026-12-29

- Added `E2-005-WET-PAPER-BATTLEFIELD.svg` and `E2-005-WET-PAPER-BATTLEFIELD.md` as a paired visual study and implementation acceptance brief.
- Water treatment: overlapping translucent flow bands, soft blooms, sparse ripples and quiet banks.
- Interaction treatment: continuous ink order path, painted command ribbon and visible map-native contextual fan; selection uses pressure and underline rather than a box.
- Four supplied Claude artifact URLs were inaccessible to this environment. This is based on written direction and existing repository style, not a claimed reproduction.
- Design-only. No runtime, gameplay, server, or production assets changed.


## E2-006 — flowing ink and water visual language — 2026-12-30

- Added E2-006-FLOWING-INK-WATER-BOARD.svg and E2-006-FLOWING-INK-WATER-BOARD.md as a paired concept board and implementation acceptance brief.
- Develops the direction with broad layered river washes, pigment blooms, tapered continuous order strokes, tabletop-style squad tokens, handwritten map annotations and a painted command ledger.
- Four supplied Claude artifact URLs were attempted but remain inaccessible; no claim is made that their contents were inspected or reproduced.
- Design-only. No runtime, gameplay, server, balance, or production assets changed. Not production-approved.


## E2-006 guardrail decision — 2026-12-30

- Added E2-006-GUARDRAIL-REVIEW.md after checking quality/GATE.md, quality/PLAYTEST.md, architecture and current Ship activity.
- Design-direction and no-gameplay-change checks pass; production gate is NOT CLEARED because integrated readability, real-device mobile/touch, performance, accessibility behavior and runtime regression evidence are not available.
- Disposition: retain as a design-approved prototype candidate for Ship Claude review. No production/runtime paths changed; Ship retains runtime implementation and tests.


## E2-006 — Ship handoff prepared — 2026-12-30

- Latest visible Ship commit/ticket checks showed no E2-006 or watercolor-treatment work; Ship's latest report covered EAS-010–012. Local uncommitted work remains unknown and must be checked by Ship before editing.
- Handed Ship Claude an isolated, opt-in watercolor prototype scope through the central Ink-Drafts/easel/EASEL-2.md register.
- Exact runtime allowlist: docs/game/pixi-wash.js, new docs/game/pixi-wash-texture.js if required, and docs/game/extra-files.js. docs/game/files.js is explicitly excluded because it is already at the 2,048-byte ceiling.
- Prototype only, gated by ?pixi=1; no gameplay/default rendering/deployment changes authorized. Ship owns implementation and tests; Easel owns design review.
