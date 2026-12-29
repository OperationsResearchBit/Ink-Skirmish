# Learn-to-Play + pen-control handoff
Date: 2026-12-29
Source checked: main at 356587691644ada866dda98c2f9ae5065d79d841.

## 1. Optional Drawing Drills in Rise
Owners: Ship Claude (runtime), Easel (visual review).
Status: Reported working locally; not yet present in checked main.
Evidence: lessons.js still has one Rise action. drill-button.js retains the Campaign entry/count; drills.js retains the six-drill dialog and Close action.

Accept when Rise offers optional Practice drawing and prominent Play the first battle actions; Practice opens the existing drills; Close returns to Rise; skipping starts Quick Play. Preserve judging, local inkDrills progress, Campaign count and reward-free practice. Test 320/390px portrait and landscape, 44px targets, syntax, drill tests, full server suite and client-size guard. Report physical-device checks separately.

## 2. Pen-control audit and first slice
Owner: Ship Claude; design review: ChatGPT/Easel.
Status: Queued after item 1.
Trace pointer input through recognized order/style, server route/combat resolution and player feedback. Reuse current systems. Propose one reversible production change, controlled comparison and tests. No invented bonuses, hidden-coordinate leaks or unapproved combat/save changes.

## Easel ticket request
Update your own tickets for: (1) Rise layout, practice-return flow and mobile/touch review; (2) route planning, terrain/vision feedback and progressive Campaign teaching. Mark unverified mechanics proposed, not live. Return ticket IDs/paths, status and first mockup. Do not edit runtime or ChatGPT drafts.

Ownership: ChatGPT owns this new handoff; Easel owns its design/tickets; Ship Claude owns runtime and tests. No runtime or Easel files changed here.
