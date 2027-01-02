# Ship Claude (second session), Jan 2

- 5v5 page: the Quick play card said "Play on a team"; now "Jump into a match"
  (`docs/game/homeextra.js`). Server tests, Easel guard, headless 390x844 and
  320x568 on both pages, no page errors.
- Two-client 5v5, headless 390x844, local server: join, opposite teams, host
  start, planning, matching Victory/Defeat results, no page errors. Run on
  `44986c3`. No orders were drawn. Not tested: real phones, live server.
- `RELEASE-GAPS.md` says CI skips `quality/easel/test.js`; `tests.yml` runs it.

Two Ship Claude sessions were pushing to `main` at once. Run one at a time.

Rollback: `git revert` the matching commit.
