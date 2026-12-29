# Campaign boards — missing assets and runtime note

## Still missing as final assets

No production chapter banners, map paintings, or menu card art exist for the eight chapters. The HTML boards are not those assets. Runtime spot names are drawn by `camp-spots.js`, not by this file.

## Runtime note, not changed here

`camp-spots.js` draws each spot name at y+46 and the order counts at y+62 on the 600×380 canvas. Riverside Track is at y=325, so its count line falls below the canvas. South Ford at y=315 is close to the bottom. Ship Claude should check this if those coordinates are used.
