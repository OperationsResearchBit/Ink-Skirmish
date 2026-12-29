# Campaign save strategy — owner decision

**Status:** Strategy approved by the owner, Dec 29, 2026: separate save, classic four stay playable. Not implemented.

## Current save

`inkCamp` is a star array indexed by the current four `CAMP` records in `camp-a.js` and `camp-b.js`:

| Index | Mission | Spots |
|---:|---|---:|
| 0 | Dawn at the Bridge | 3 |
| 1 | Orchard Crossroads | 4 |
| 2 | Night Harbour | 5 |
| 3 | Winter Ridge | 6 |

`camp-res.js` stores `sv[i]=Math.max(sv[i]||0, stars)`. `camp-menu.js` unlocks index i when `i===0` or `sv[i-1]>0`. `reel-button.js` uses the same lock. Replacing or reordering `CAMP` would change what those indexes mean.

The eight approved chapters are not the same missions. Misty Ford, Lantern Harbor and Frozen Pass only resemble Dawn, Night Harbour and Winter Ridge. Spot counts differ, and Lantern Harbor and Frozen Pass are chapters V and VII.

## Approved strategy

Keep the current four records and `inkCamp` unchanged, as a classic campaign. Give the eight-chapter campaign its own key, proposed name `inkCamp8`, and its own unlock chain starting at chapter I.

This preserves the meaning of every existing `inkCamp` index, because nothing writes a new mission into those slots. The new campaign can still be exactly the eight-chapter journey.

## Rejected alternative

Replace the four records with the eight and migrate stars by a mapping the owner names. No index-preserving mapping exists: old index 2 is Night Harbour, while new index 2 would be Timber Span. Copying a star onto a different puzzle would change what that star means. Appending the eight to the four would make twelve missions, which is not the approved journey.

## Owner decision

Save the eight chapters separately. The classic four stay visible and playable with their existing stars. The key name `inkCamp8` is a proposal; Ship Claude may adjust it.
