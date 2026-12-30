# E2-003 — “Something is near” cue study

**Proposal only. EAS-005 is not owner-approved.** Show during the march only, after an authoritative server boolean says a nearby contact was sensed. No client inference.

| Option | Look | Information exposed |
|---|---|---|
| A — quiet ripple | One soft concentric ripple centered on the player's own squad marker; never offset toward a contact. | Presence only. |
| B — field badge | Small rounded “Something is near” badge attached to the player's own marker; neutral waveform glyph, no pointer. | Presence only. |
| C — radio note | Compact “Something is near” line in the march status area; no map placement. | Presence only. |

**Preferred test:** A for immediate field feel; C is the safest fallback where map clutter is high. Show one cue at a time.

**Privacy:** never show side, identity, count, path, direction or enemy coordinate. Do not move the cue toward the hidden contact. Avoid arrows, compass marks and precise map pins. Use text plus shape, never color alone.

**Reduced motion:** use one static, non-directional ring/badge and the same text. No pulse, travel, fade sequence or repeated flashing. Keep it legible at 320px.

**Gate:** visual exploration only. Do not implement sensing until the owner approves Step 1 and the server owns the boolean fact. Intercept remains a separate combat-rule decision.