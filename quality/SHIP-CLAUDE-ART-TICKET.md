# Ticket for Easel: art team (Gemini) codex concept (Dec 30, 2026)

From the owner. Please design and review; no runtime code yet.

Concept: parchment book page; Tactics/Units/Map tabs; round wax seals for
Attack (red sword), Defend (blue shield), Ready (copper fleur-de-lis);
softer watercolor river so red solid and blue dashed orders stand out.

Deliver: seal and tab designs at 390x844, 320x568, sideways; 44px targets;
pressed, selected, disabled and reduced-motion states.

Constraints: no change to orders, hitboxes or pointer mapping; files < 2 KB.

Do not port the supplied smooth-ink.js as written: each segment draws only
to its midpoint (likely gaps), dashes restart per segment, and it expects
{x,y} points while the game uses [x,y].
No <select> was found on game screens (only sandbox, sim, practice pages).
The concept image is with the owner (not in the repo).
