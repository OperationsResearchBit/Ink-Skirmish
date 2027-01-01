# TICKET EAS-044: the march is a still picture (P1, ready)

`frame.js` repaints every frame in planning and battle, not in the march. Own
attackers stay at HQ, so the EAS-025 wakes never show. Reduced motion is not
affected (it draws one frame, 35% along).

**Patch:** `git apply quality/easel/fix-044-march.patch`
Changes nothing unless the link has `?march=1`. If the owner likes it, drop
the switch.

**Checked (headless Chromium 390x844, local server, 3000 ms step):** switch
off, 2 march draws; on, 34, dots and wakes move. Both runs reached results, no
page errors. `frame.js` is 2045 B.

**Not tested:** phone frame time (use `?march=1&perf=1`), 5v5, live server.

**Rollback:** `git apply -R quality/easel/fix-044-march.patch`
