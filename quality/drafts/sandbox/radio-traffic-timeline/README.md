# Radio Traffic replay timeline lab

**Status:** isolated interaction prototype. It is not loaded by the game and does not read or write live match state.

Open `demo.html` in a browser. It models replay pause/play, the existing 0.5× / 1× / 2× rates, a seek slider, and previous/next checkpoint navigation. The `?test=1` query runs deterministic smoke checks in the page. A non-default server step can be previewed with `?step=3200` (allowed range 250–10,000 ms).

## Why this is the next useful slice

The current runtime already has pause, speed, replay, and squad-follow controls. The drawer wrapper in `docs/game/drawers-playback.js` only changes their placement. A second playback-control prototype would duplicate existing behavior. The missing interaction worth examining is safe timeline navigation.

## Source alignment

The checkpoints are grounded in current source:

- `docs/game/playback.js` advances `battle.clock` and caps the presentation at `battle.step * 4 + 7000`; the existing Replay button resets `battle.clock` and `battle.said`.
- `server/lib/config.js` defines three objective spots—Ridge, Bridge, Village—and a default `STEP` of 2600 ms (environment-overridable).
- `server/lib/resolve.js` sends the HQ line immediately, schedules the three objective radio lines at `STEP * (i + 1)`, and sends the match result at `STEP * 4`.
- `docs/game/msgs.js` currently appends radio lines as strings; `docs/game/menus.js` displays the last eight. The log does not preserve event timestamps.
- `docs/game/be.js` uses `battle.said` to ensure battle speech/impact events occur once and can trigger sound and vibration. Therefore, assigning arbitrary times to the live battle clock is not yet a safe seek implementation: the event cache and side effects need an explicit policy.

The lab labels Ridge, Bridge, Village and Result as navigation checkpoints, not exact timestamps for each displayed radio string. It shows the additional 7,000 ms as a separate ink-settling tail after the server result checkpoint. Sample status text and the route graphic are illustrative.

## Acceptance checks

1. Drag and keyboard-operate the range slider; seeking pauses playback and updates the checkpoint label, clock and progress marker.
2. Previous/next controls land on the six known positions: HQ, Ridge, Bridge, Village, Result and End.
3. Playback supports pause/resume and all three existing rates; Restart returns to zero.
4. Result occurs at four STEP intervals; the presentation tail ends 7,000 ms later. Changing `?step=` moves every checkpoint and tick consistently.
5. At 360–390 px portrait, 390 px landscape, and desktop widths, controls remain visible and do not overlap.
6. Reduced-motion preference removes transitions; focus remains visible and controls are keyboard accessible.
7. A runtime handoff must separately decide how backward/forward seeking rebuilds `battle.said`, whether audio/haptics replay, and how timestamped radio lines are stored. Do not mutate server state or reinterpret replay input as a new command.

## Smoke test

Open `demo.html?test=1`. It reports pass/fail for timeline initialization, checkpoint arithmetic, seeking, previous/next navigation, result-versus-finish ordering, and slider synchronization. This validates only the disconnected prototype, not live playback or device behavior.

No runtime, server, loader, or existing draft file was changed. No live-match or physical-device test is claimed.

## Runtime handoff

See [RADIO-TRAFFIC-SEEK-INTEGRATION.md](../../game/RADIO-TRAFFIC-SEEK-INTEGRATION.md) for the traced active server path, replay-clock synchronization issue, candidate immutable event contract, and acceptance tests for Claude. The brief is design guidance only; no runtime change has been made.
