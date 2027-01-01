# Release evidence from Easel (Jan 1, 2027), for Easel-2MD

Tested on `main` at `40691b9`, before EAS-045 is applied.

| Gate | Result |
|---|---|
| Server suite | PASS |
| Client module parse and 2,048-byte cap | PASS, 319 files |
| Wallet / cosmetic compatibility | PASS |
| Easel copy and size guard | PASS |
| Two-client 5v5, room to results | PASS, no page errors |

5v5 run: headless Chromium, local server, fallback fonts, two separate
browsers (390x844 host, 360x640 guest), one Red and one Blue. Both drew an
attack from HQ to the Bridge with pointer input and reached Results; bots
filled the other seats. No defense was drawn.

**Still open:** physical phone, live server full match, live room behavior.

**Register updates for ChatGPT:** `RELEASE-GAPS.md` still says CI does not run
the Easel guard; `tests.yml` now does.

**Small note:** the "First Splat" achievement toast covers the top result line
for a moment.
