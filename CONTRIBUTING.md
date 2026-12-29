# Contributing

Thanks for helping improve Ink Skirmish. Keep changes focused and follow the repository's [architecture guide](ARCHITECTURE.md).

## Run and test

The project has no client build step. GitHub Pages serves `docs/` directly. The server requires Node.js 18 or newer.

```sh
cd server
npm ci
node test/run.js
npm start
```

See the [README](README.md) for local play and deployment setup. Do not commit local server-address changes or wallet data.

## Architecture

- Keep browser code in `docs/` and server code in `server/`.
- New or substantially edited source files should start with the system header described in `ARCHITECTURE.md`.
- Strategy code must not depend on map or drawing code.
- Keep non-server source files under 2 KB; `server/`, `README.md`, and architecture Markdown files are exempt per `ARCHITECTURE.md`.
- Refactors should preserve gameplay behavior.

## Pull requests

Use the pull request template. Include the relevant server test results and mark every acceptance-gate area PASS, FAIL, or NOT TESTED with evidence. For UI changes, use the manual playtest checklist in `quality/PLAYTEST.md`; emulation is not a substitute for real-device testing where the checklist calls for it. Report security issues through the private process in [SECURITY.md](SECURITY.md), not in public issues or pull requests.
