# Field Sandbox prototype

Open `demo.html` locally. Choose one of three deterministic rival plans, allocate two attacks and two defenses across Ridge / Bridge / Village, then resolve and compare front outcomes.

- No timer, progression, wallet, campaign save, or multiplayer.
- No data is written to localStorage.
- Resolution mirrors the current Campaign objective rule: an attack takes a front only when its count is greater than the rival's defense there; the rival uses the inverse comparison.
- This is a tactical deployment lab, not the full drawn-path resolver. It intentionally does not pretend to model guard crossing, movement, contact, or hidden information.

Run `node field-lab.test.js` for the pure-rule checks. Each file stays below 2 KB. The prototype is not loaded by the game; Claude owns any runtime port.
