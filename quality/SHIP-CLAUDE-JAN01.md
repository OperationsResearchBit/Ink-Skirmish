# Ship Claude, Jan 1

- War Council no longer shows in Options > Army during a match; its buttons and
  headings are 44px (were 22px and 15px).
- New `server/test/compat.test.js`: first-release wallets load, cosmetics never
  change a result, the roster sends only six fields.

Tested: server tests, Easel guard, client module size. Headless Chromium 390x844
with a seeded local wallet: picked a synergy (saved on the server), fielded a
dot, no council during a match, no page errors. Not tested: real phone, live server.
Rollback: revert the matching commit.

## EAS-045 (owner approved)
March animates unless `?march=0`; Muster starts folded under 800px unless
`?muster=open`. Note: the scout hint is inside that folded card.
Tested: server tests, both guards; headless 360x640 and 844x390, matches to
results, march repaints 29 (2 with `?march=0`), no page errors.
Not tested: phone frame time (`?perf=1`), 5v5, live server.

## EAS-046
The side-column layout already exists: Options > Landscape layout, or
`?landscape=1` (off by default). At 844x390 it shows HQ and all spots with a
much larger map; drags landed. Fixed inside it: the Muster button was off
screen, and the button column was clipped. Default is unchanged.
Tested: server tests, both guards, headless 844x390, match to results, no page
errors. Not tested: phone, safe-area insets.

## EAS-046, updated ticket (P1)
In the default short-landscape layout the tray handle sat over HQ; it is now at
the left (under 500px tall, landscape only). Drags starting around HQ that drew:
844x390 6/9 before, 9/9 after; 932x430 3/9 before, 9/9 after. The handle still
opens the tray. Map size is unchanged; use `?landscape=1` for the larger map.

## EAS-046 rail switch
Applied `fix-046-rail.patch`: `?rail=auto` turns the side columns on when the
short side is 500px or less and the player never pressed the toggle. Default
unchanged. Tested headless: 844x390 (off and on), upright and 1280x800 with the
switch; orders drawn, Muster opened and closed, matches to results, no errors.

## Owner answers (Jan 1)
- `?rail=auto` is now the default on small landscape screens; `?rail=off` turns
  it off, and the toggle choice is still remembered. The result screen is zoomed
  out a little so the codex tag is not cut. Headless: 844x390, 667x375 (rail),
  upright and 1280x800 (unchanged), matches to results, no page errors.
- EAS-024: "They request on first come first serve abilities used
  automatically." No code change yet; one question open (see reply).

## EAS-024: a picked ability is never replaced
Dot requests now happen only when the player has picked no ability. The picker
has no "none" choice, so a player who has picked once gets no more requests.
Tested: server tests, both guards; permission button saved on a local server.
Redeploy the server for this to reach live matches.

## Scout hint no longer covers HQ at 320px (Jan 2)
On portrait screens 340px wide or less, the moved hint now sits bottom left
(`muster-style-b.js`). Live by default. Tested: server tests, headless Quick
Play planning at 320x568, 390x844, 844x390, no page errors. Not tested: phone,
match to results, 5v5.

## EAS-048, 049, 028 (Jan 2)
048/049 applied; 048 needed a `typeof state` guard or the toast test fails.
028 pen ripple trial: `?ripple=1` (`docs/game/ripple.js`), off by default, no
`FLOW.splat`. Headless 390x844: 6 rings mid-drag, order text matches ripple off,
reduced motion shows none. Server and Easel tests pass. Not tested: phone, lag.
