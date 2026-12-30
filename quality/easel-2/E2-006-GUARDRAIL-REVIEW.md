# E2-006 — guardrail review and ship decision

**Reviewed:** 2026-12-30  
**Design branch:** `easel-2`  
**Decision:** **NOT CLEARED for production runtime yet.** Retain the concept and hand it to Ship Claude for an isolated prototype review. Do not merge the visual study into the live game or replace existing controls on the strength of a concept board alone.

## Evidence checked

- E2-006 visual board and implementation brief.
- E2-004 ink-first interaction direction and E2-005 wet-paper battlefield study.
- Current `main` architecture, loader, battle rendering and existing optional `docs/game/pixi-wash.js` treatment.
- `quality/GATE.md`, `quality/PLAYTEST.md`, and the current Ship report.
- Latest visible Ship activity before this review: commit `864414791e8b9148faa68a17b30168c6c5004653` (EAS-010–012 report), plus adjacent replay/radio implementation commits.

## Feature acceptance gate

| Standard | Result | Evidence / reason |
|---|---|---|
| Gameplay | PASS — visual-only scope | No order, combat, capture, hidden-information or progression semantics are changed. The concept does not claim to add a gameplay decision. |
| Readability | NOT TESTED | The board is a standalone concept, not a screenshot of the integrated game. Labels, objectives, paths and squad marks have not been checked together in live battle states. |
| Balance | PASS | No server, resolver, combat or balance code is changed. |
| Visual identity | PASS — concept only | The board follows the requested watercolor, tapered-ink and tabletop language; this is design evidence, not production acceptance. |
| Mobile | NOT TESTED | No 320px/390px integrated browser review and no physical-device touch test. The project playtest rules explicitly do not treat viewport emulation as device validation. |
| Performance | NOT TESTED | No frame-time, memory, input-lag or low-end-device measurement. |
| Simplicity | PARTIAL | The brief prefers existing Canvas/presentation systems and explicitly avoids mandatory dependencies, but the production integration point and implementation cost have not been validated. |
| Regression | NOT TESTED for production | No runtime files changed, so this design commit cannot establish that the live Quick Play and 5v5 flows remain intact after integration. |

## Guardrail checks

- **Gameplay/server boundary:** PASS. The scope is presentation-only; no rules, server authority, or hidden-information paths are involved.
- **Architecture:** PASS for the design artifact. The game is served directly from `docs/` with no build step. Any future JavaScript module must remain at or below 2,048 bytes and be loaded in a verified order.
- **Dependency policy:** PASS for this concept. No new runtime dependency is required by the board. Do not make PixiJS or another CDN dependency mandatory.
- **Accessibility direction:** PARTIAL. The brief retains visible labels, keyboard focus, screen-reader names, non-color state cues and reduced-motion behavior, but those behaviors have not been implemented or tested.
- **Ownership:** PASS. Ship Claude retains runtime implementation and tests. No runtime path is assigned to ChatGPT by this review; no runtime file was edited.

## Ship disposition

Ship Claude may review E2-006 and, if it fits the active queue, propose a narrowly scoped, opt-in visual prototype. Keep the existing battlefield and controls as the default until the prototype is reviewed. Prefer a non-blocking watercolor layer using existing rendering infrastructure; preserve touch hit areas and command discoverability. The exact runtime file allowlist must be recorded in EASEL-2 before any Easel-owned runtime work; Ship remains owner of its runtime changes.

Before production acceptance, provide:
1. Integrated Quick Play and 5v5 screenshots in portrait (320px and 390px) and landscape, including planning, placed orders and battle playback.
2. Readability review for objective names, squad tokens, order paths and touch targets over textured water.
3. Reduced-motion, keyboard-focus and screen-reader checks for any revised commands.
4. Browser performance/input-lag evidence on a representative mobile device, plus a physical-device touch check.
5. Regression results for the current client module size/load-order check and the server test suite; exercise Quick Play and 5v5 paths.
6. Exact changed paths, commit, tests, previews and remaining NOT TESTED items.

**Bottom line:** E2-006 passes the design-direction and no-gameplay-change checks. It does **not** pass the production release gate yet. Keep it as a design-approved prototype candidate, not a shipped production change.


## Ship Claude handoff — opt-in watercolor prototype

A scoped first slice is now handed to Ship Claude through the central [EASEL-2 register](https://github.com/OperationsResearchBit/Ink-Drafts/blob/main/easel/EASEL-2.md).

**Owner:** Ship Claude. **Status:** Handoff issued; no runtime implementation or production promotion claimed.

The visible 2026-12-30 commit history and Ship ticket queue had no E2-006/watercolor work. Ship must first check its uncommitted local work for overlaps. Exact allowed paths:
- `docs/game/pixi-wash.js`
- `docs/game/pixi-wash-texture.js` (new helper if needed)
- `docs/game/extra-files.js`

The prototype must preserve the `?pixi=1` opt-in, keep default rendering unchanged, use no new mandatory dependency, retain pointer transparency, avoid gameplay/hidden-information changes, and meet the current 2,048-byte client module limit. All other paths are out of scope unless the central register is amended first. Command/menu redesign is deliberately deferred. See EASEL-2.md for the full behavior, tests and promotion gate.
