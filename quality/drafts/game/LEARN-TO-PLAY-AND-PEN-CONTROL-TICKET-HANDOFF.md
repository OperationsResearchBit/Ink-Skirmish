# Learn-to-Play and pen-control ticket handoff
Date: 2026-12-29
Source checked: `main` at `356587691644ada866dda98c2f9ae5065d79d841`.

## Ticket 1 — Optional Drawing Drills in Rise
**Owner:** Ship Claude (runtime) · Easel (visual review)
**Status:** In progress locally; not present in the checked `main` source.
**Evidence:** `lessons.js` still ends Rise with one Play action. `drill-button.js` retains the Campaign entry/count; `drills.js` retains the six-drill dialog and Close action.

**Acceptance:** Rise offers optional Practice drawing and prominent Play the first battle actions. Practice opens the existing six drills; Close returns to Rise. Skipping starts Quick Play immediately. Preserve recognition/judging, local `inkDrills` progress, Campaign count, and reward-free practice. Test 320/390px portrait and landscape, 44px targets, syntax, drill tests, full server suite and client-size guard (<2,048 bytes per changed client JS file). Physical-device results must be reported separately.

## Ticket 2 — Pen-control audit and first slice
**Owner:** Ship Claude · design review by ChatGPT/Easel
**Status:** Queued after Ticket 1.
Trace pointer input → recognized order/style → server route/combat resolution → player feedback. Reuse existing systems. Propose one small, reversible production change with a controlled comparison and tests. No invented bonuses, hidden-coordinate leaks, campaign-save changes or combat-rule changes without explicit approval.

## Easel ticket update requested
Please update your own ticket/backlog for Ticket 1 (Rise layout, practice-return flow, 320/390px portrait/landscape and touch-target review) and Ticket 2 (visual support for route planning, terrain/vision feedback, and progressive Campaign teaching). Mark unverified mechanics as proposed, not live. Return ticket IDs/paths, status, and the first mockup. Do not edit runtime or ChatGPT draft files.

## Ownership
ChatGPT owns this new handoff only. Easel owns its design/ticket area. Ship Claude owns runtime implementation and test evidence. No runtime or Easel-owned files changed by this handoff.
