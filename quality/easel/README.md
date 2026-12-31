# Easel (active)

`quality/drafts/` holds coordination and isolated prototypes. `quality/easel/` is the visual-design workspace.

**Ownership, by user instruction, Dec 29, 2026:**
- **Claude** is Easel: visual design, boards, specifications, Easel files and coordination.
- **ChatGPT** fills in on Easel only when Claude runs out of tokens.
- **Ship Claude** owns runtime implementation, tests and runtime commits.

Nothing here is loaded by the game unless Ship Claude explicitly hooks approved assets into the loader.

## Ship Claude implementation queue
- [Ticket index](TICKETS.md) · [Drafts check](DRAFTS-2.md) · [Intake 3](DRAFTS-3.md) · [Ready](READY.md)
- [Implementation tickets and handoff](SHIP-CLAUDE-TICKETS.md): tray implementation, eight-chapter campaign audit, campaign production art, Battle Report regression evidence, and future fog/targeting discovery.

## Current priority
- [Sliding field tray design](HUD-TRAY-SLIDE-DESIGN.md): three states, mobile height, gestures and Units-first color hierarchy.
- [Color hierarchy board](HUD-TRAY-COLOR-HIERARCHY.html): expanded tray visual reference; Units gold, Radio blue-grey, My Dots green, conditional Ability muted.
- [Tray interaction acceptance](HUD-TRAY-INTERACTION-ACCEPTANCE.md): source-reviewed runtime gaps and the verification gate.
- [Isolated gesture preview](../drafts/sandbox/hud-drawer-gestures/demo.html): gesture reference only, not live runtime.

## Campaign design
- [EAS-002 visual review](EAS-002-VISUAL-REVIEW.md): accepted at 320px with follow-ups.
- [Eight chapter boards](campaign-eight-chapter-boards.html): responsive maps in the approved story order.
- [Visual acceptance](CAMPAIGN-BOARD-VISUAL-ACCEPTANCE.md): design review, not runtime art.
- [Production-art inventory](CAMPAIGN-PRODUCTION-ASSET-INVENTORY.md): current runtime asset audit and proposed chapter-background contract.
- [Ship Claude handoff](CAMPAIGN-BOARDS-SHIP-CLAUDE-HANDOFF.md): source constraints and save warning.
- [Save strategy](CAMPAIGN-SAVE-STRATEGY-PROPOSAL.md): separate save approved; Classic four remain playable.
- [Balance tests](CAMPAIGN-BALANCE-TEST-PROPOSAL.md), [eight-mission plan](CAMPAIGN-EIGHT-MISSION-PLAN-PROPOSAL.md), and [candidate values](CAMPAIGN-MISSION-BALANCE-PROPOSALS.md).

## Codex seals
- [EAS-019 design](EAS-019-CODEX.md): proposal with preview board.

## Live counterparts / obsolete
- `codex-copy-1..4.js` and `inspect-copy.js` mirror files in `docs/units/`.
- `card-skin.js`, `reel.js`, and `reel-button.js` mirror files in `docs/game/`.
- `inapp-notice.js` mirrors `docs/game/inapp-notice.js`.
- `fix-card-colour.patch` is obsolete; the contrast fix is live in `docs/game/card-orders.js`.
- `gl-shim.js` and `gl-guard.js` are not the live 2D fallback; see `docs/game/gl2d.js`.

[Codex plate requirements](CODEX-PLATE-TRIGGER-INTEGRATION.md) · [Battle Report contrast](CARD-ORDERS-CONTRAST-FIX.md)
