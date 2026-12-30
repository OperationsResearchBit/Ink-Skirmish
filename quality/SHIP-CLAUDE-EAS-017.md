# Ship Claude: EAS-017 (Dec 30, 2026)

**Status: done.** Follows the hold-lifted note.
- Perfect Timing, Disciplined: not awarded until EAS-024.
- Saved marks kept. Their tap checks stay dormant; no stand-in rule.

March tap removed (conn.js, resolve.js, tap.js, files.js,
trails-drawmarch.js; tapmarch.js deleted).
Server and easel tests ok. Simulation (2v2 random, 30% of seats tapping
attack, then none): score differs 15.6%, captures 2.926 -> 2.760.

bbe9b76 briefly added a stand-in; the next commit removes it. March pause unchanged.
Not tested: phone, live server. Render needs a redeploy.
