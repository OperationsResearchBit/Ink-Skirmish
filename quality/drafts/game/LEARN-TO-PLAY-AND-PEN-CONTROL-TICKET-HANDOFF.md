# Learn-to-Play + pen-control handoff
Date: 2026-12-29
Source checked: main at 1e89406030a6500e14f3860cae7f4a36d3d11928.

## 1. Optional Drawing Drills in Rise
Owners: Ship Claude (runtime), Easel (visual review).
Status: Runtime change merged to main. Rise now offers Practice drawing and Play the first battle; drill close returns to Rise, and practice navigation preserves that return path.
Evidence: docs/game/lessons.js and drills.js changed in 1e89406. Server test workflow and itch.io deploy workflow both succeeded. No browser/mobile evidence checked here.
Review note: Easel's drill-picker mockup should be compared with runtime: current code opens the first incomplete drill directly, not a separate picker screen. Confirm whether direct entry is intended or a picker remains a design follow-up.
Still verify: 320/390px portrait and landscape, six-drill completion/re-entry, close/escape return, skip-to-Quick-Play, Campaign entry/count, 44px targets and client-size guard.

## 2. Pen-control audit and first slice
Owner: Ship Claude; design review: ChatGPT/Easel.
Status: Source audit committed; first reversible UI-only slice remains next. Trace pointer input through recognized order/style, server route/combat resolution and player feedback. Reuse current systems. No invented bonuses, hidden-coordinate leaks or unapproved combat/save changes.

## Easel ticket request
Update your own tickets for: (1) Rise layout, practice-return flow and mobile/touch review, including the picker-vs-direct-entry decision; (2) route planning, terrain/vision feedback and progressive Campaign teaching. Mark unverified mechanics proposed, not live. Return ticket IDs/paths, status and first mockup. Do not edit runtime or ChatGPT drafts.

Ownership: ChatGPT owns this handoff; Easel owns its design/tickets; Ship Claude owns runtime and tests.