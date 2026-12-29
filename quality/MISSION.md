# Ink Skirmish mission tracker

This is the gameplay mission, not a list of supporting marketing tasks.

## Mission order

1. **Minimal architecture boundaries** — preserve classic scripts, hitboxes/scaling, capture rules, equal deployment budget, max two bonds and phase isolation. No file splits before 1.0.
2. **Codex battlefield and command loop** — make ATTACK, DEFEND and READY unmistakable; teach drawing, acknowledge and lock orders; explain blocked/breakthrough outcomes without sound; validate first-match comprehension.
3. **War Council and army customization** — inspect and field a dot, choose one active synergy, distinguish battle effects from personality-only synergies, and validate touch at 390px.
4. **Balance existing personalities and rosters** — run trained/new simulations (10,000 matches; trained win rate <=52%), measure haste/synergy/doctrine, resolve owner-harming effects, and confirm appearance never changes outcomes.

## Release-critical evidence before closing 1.0

- Current full server suite and 2,048-byte client-module guard pass on the same recorded SHA.
- Quick Play completes with drawn orders; two-client 5v5 reaches results.
- Physical-phone planning and match tests pass in portrait and landscape.
- Tested SHA is deployed; live match and wallet/Supabase persistence are verified.
- Four of five new players complete unaided and explain a failed attack.

## Current boundary and status

Claude owns `docs/`, `server/`, `unity/` and `.github/`. ChatGPT work stays in `quality/` and disconnected proposals. The release checklist is authoritative for evidence; do not mark an item complete from a prototype or emulation alone.

The contact-strokes sandbox is a review-only targeting experiment. It is not a completed gameplay mission and is not loaded by the game.
