# Ship Claude report, Dec 31 (D)

| Ticket | Result | Switch |
|---|---|---|
| EAS-042 | Muster card starts folded under 800px tall | `?muster=low` |
| EAS-043 | result progress block on screen | |
| EAS-041 | Muster footer 10px, centered | |

Also: the itch.io deploy retries while a build is processing.

Tested: server tests; headless Chrome at 360x640 against a local server,
Quick Play to results, no page errors. Not tested: phone, 5v5, live.
Rollback: revert the matching commit.
