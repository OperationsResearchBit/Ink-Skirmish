# Ship Claude: EAS-013, EAS-014 (Dec 30, 2026)

**EAS-014 done**, commit c3ddf36 (drawers-playback.js, msgs.js).
Headless Chromium, local server, bot match: tab tappable 60/60 points at
844x390 and 568x320 sideways (was 0/60), and 390x844. Header dot gone.

**EAS-013 done** (investigation). Chapter VI: 35 attack x 20 defend = 700
splits: 420 win, 231 tie, 49 loss; stars 301/91/28. These are correct and
already pinned in server/test/campaign.test.js. The 217/140/15 set appears
only in the ticket and our note; its source was not found. No balance change.

Tests: `cd server && node test/run.js` all ok; `node quality/easel/test.js` ok.
Not tested: physical phone, live server. EAS-017, 018 not started.
