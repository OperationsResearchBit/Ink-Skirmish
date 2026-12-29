# Eight-Chapter Campaign — source review
Design review only; no runtime changes.

## Verdict
Strong art direction, but Gemini's `campaign-chapters.js` is not a drop-in implementation.

## Live structure
- Four playable `CAMP` records are defined in `camp-a.js` / `camp-b.js`. Each needs `n,t,a,d,ea,ed,sc,sp,art`; `id,title,drill` cannot create a mission.
- Existing spots: Ford/Bridge/Village; Mill/Orchard/Crossroads/Barn; Dock/Warehouse/Lighthouse/Pier/Customs; Pass/Cabin/Lake/Summit/Mine/Fort. Drills must target spots actually present in each `sp`.
- Rivals use fixed `ea/ed` arrays and scout hints, not Campaign bot personalities; archetypes can be narrative labels only.
- Campaign UI is `camp-menu.js`; `lessons.js` is the tutorial; `msgs.js` handles network messages. `files.js` loads Campaign data; `extra-files.js` loads drills/reels. New code needs loader integration and must feed real `CAMP` records.

## Save and practice
- `inkCamp` is an index-based star array. Replacing/reordering chapters changes what existing stars mean. Safest additive path: keep indexes 0–3 intact; append missions at 4–7. Retheming old missions needs an explicit progress-migration decision.
- Stroke drills use real drawing checks, but `drillWin` writes `inkDrills`. Strict zero-save Practice Route must not call `drillWin`, `drillSave`, `campResolve`, or write `inkCamp`. Test storage before/after.
- Campaign tap-to-place and live 5v5 strokes are separate. Keep route practice optional and separate.

## Art and handoff
Eight banners under 45 KB each could total 360 KB. An all-eight total under 150 KB requires under 18.75 KB average; otherwise lazy-load and define a first-view budget.

**Easel:** map each scene to actual spots; flag new map/objective requirements.
**Ship Claude:** audit loader/save behavior only; wait for approved chapter order, map data and Easel boards before runtime changes.

No gameplay or progression changes in this review.