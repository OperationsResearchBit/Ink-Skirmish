# Battle in Motion — campaign field reels

**Status:** presentation proposal and local prototype. No live campaign files changed.

## Existing campaign material

The campaign already has four authored chapters and hand-drawn maps:

1. **Dawn at the Bridge** — Ford, Bridge, Village.
2. **Orchard Crossroads** — Mill, Orchard, Crossroads, Barn.
3. **Night Harbour** — Dock, Warehouse, Lighthouse, Pier, Customs.
4. **Winter Ridge** — Pass, Cabin, Lake, Summit, Mine, Fort.

The current campaign art draws its map lines over 1.8 seconds, then reveals spots and order counts. That is already the foundation of a Battle in Motion documentary insert. Reuse its marker wobble, ink paths, parchment ground, red/blue faction marks, and location labels rather than replacing it with unrelated cinematic footage.

## Reel structure

Treat a campaign update as a short **field dispatch**, not a fabricated full-match replay.

1. **Dispatch title:** chapter name, chapter number, and the authored one-line briefing.
2. **Map draw-in:** animate the existing campaign map strokes; hold long enough to read the geography.
3. **Position report:** reveal the chapter's real spot names and, during the current battle only, the actual player and rival order placements.
4. **Battle result:** use the result returned by the existing campaign resolver to mark the spots actually won by each side.
5. **Campaign ledger:** show the saved chapter star grade and whether the next chapter is unlocked.

Keep captions short, legible with sound off, and in a serif field-note style. Use the documentary HUD treatment's restrained gold rule and title hierarchy as a visual companion, not a second live HUD. Avoid fast cuts, giant score graphics, invented casualty tallies, or false real-time radio chatter.

## Data truth and replay limits

The existing campaign is an offline/local progression flow:

- The campaign menu unlocks a chapter when the previous chapter has a saved win.
- The campaign result resolver returns current battle spot outcomes and awards up to three stars.
- Chapter star values are persisted under the localStorage key inkCamp.
- The campaign map animation is an authored hand-drawn map reveal, not a record of a past battle.
- The chapter's scout availability and briefing are authored in `CAMP` data; use `campHint` rather than inventing additional intel.

The existing saved record does **not** contain a timestamp, seed, exact historical attack/defense placements, step-by-step movement, or a battle replay. Therefore:

- A recap of a just-finished chapter may use the live result arrays while they remain in memory.
- A later campaign update may show completed stars and chapter unlocks, but must not pretend to reconstruct the previous fight.
- Do not label this as a globally synchronized campaign; the current record is local to the browser.
- Do not invent match dates, player names, casualties, kill/death counts, or battle events.
- A true replay archive would require a separately reviewed, versioned result snapshot and persistence decision. It is not part of this presentation-only proposal.

## Visual language

- Parchment field, imperfect marker edges, and map-first framing.
- Existing campaign colors: ink red for the player and blue for the rival; pale blue river, grey dashed roads, dark ridge marks, green tree marks.
- Chapter/location names are visual anchors; thin gold rules and serif captions distinguish dispatch title and result.
- Animate map ink with a short draw-on. Use one restrained pulse to identify a changed objective or newly earned star.
- Honor prefers-reduced-motion; the map and result remain understandable as static frames.
- Portrait and landscape layouts must keep all spot labels readable without covering the map.

## Prototype

The sandbox folder quality/drafts/sandbox/campaign-reels contains an isolated chapter-selector study. It previews the four chapter titles, briefings, spot lists, and an animated route. It is an archive-map treatment only; it does not read local campaign progress or claim to replay a fight.

## Claude handoff

Review docs/game/camp-a.js, camp-b.js, camp-art.js, camp-spots.js, camp-res.js, camp-play.js, and camp-menu.js. Build campaign dispatches into the existing campaign result/menu flow rather than adding another game-wide HUD. Reuse the existing map and actual result arrays. Keep chapter unlocks, order limits, scoring, and offline save semantics unchanged.

Before enabling historical recaps, decide whether a versioned campaign result snapshot should be persisted. Until that exists, saved campaign reels must be limited to the chapter map, completion stars, and unlock state.

## Acceptance checks

- All four chapter names, briefings, and spot labels match authored campaign data.
- A just-finished battle's spot highlights match the existing resolver output exactly.
- The campaign ledger agrees with inkCamp and existing chapter unlock rules.
- No unrecorded dates, names, placements, casualties, or replay sequences are invented.
- Replay presentation does not change campaign offline rules or battle scoring.
- Captions work with sound off; reduced-motion mode has a usable static view.
- 390px portrait and landscape layouts retain readable map labels and controls.
