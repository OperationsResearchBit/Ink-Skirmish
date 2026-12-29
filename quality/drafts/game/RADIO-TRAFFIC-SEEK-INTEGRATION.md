# Radio Traffic timeline — runtime integration brief

**Status:** source-grounded Claude handoff proposal. No runtime or server code was changed.

## Confirmed execution path

The active server package starts `server/server.js` (`server/package.json` → `node server.js`). That entry creates the WebSocket server with `server/lib/conn.js`. The live match flow is under `server/lib/`: `server/lib/conn.js` routes orders to `server/lib/orders.js`, which imports `server/lib/resolve.js`; `server/lib/match.js` also imports that same resolver.

`server/resolve.js` is a parallel/older root-level implementation and is not on the startup path traced above. Do not patch both resolvers automatically. Confirm deployment/package entry again before touching server code.

## Existing behavior and timing

- `server/lib/resolve.js` first broadcasts `march`, waits one `STEP`, then `fight()` computes `took` and broadcasts `battle` with `step`, `took`, and orders. It then sends the HQ radio line, schedules the three spot lines at `STEP`, `2*STEP`, and `3*STEP`, and sends the match result at `4*STEP`.
- `server/lib/config.js` sets `STEP` from the `STEP` environment variable, defaulting to 2600 ms. Its three spots are Ridge, Bridge, and Village.
- `docs/game/msgs.js` handles `battle` by creating `battle={...m,start:performance.now()}` and handles `radio` by appending `m.line` to the plain-string `log`.
- `docs/game/playback.js` advances the local `battle.clock` by `dt*speed`, with rates 0.5×, 1× and 2×; the replay cap is `battle.step*4+7000`. This is a client presentation clock, not a server clock.
- `docs/game/frame.js` calls `Playback.tick(now)` and redraws from the current `battle.clock`.
- `docs/game/be.js` uses `battle.said` to cache one-shot speech/impact cues and can trigger sound and vibration from the draw path.
- `docs/game/files.js` already registers `playback.js` and `drawers-playback.js`; the latter moves the existing controls. Do not add a second playback bar, loader, or HUD tree.

## Core synchronization issue

The server's radio timers continue in real time, while the player's playback clock runs at the selected local speed. At 2× the animation can reach a later objective before its server-scheduled radio line arrives; at 0.5× the line can arrive while the animation is still earlier in the sequence. The current plain-string `log` does not retain event offsets, and it cannot be scrubbed as a synchronized transcript.

Do not solve this by timestamping a line with the client's receipt time. Network delay and the selected playback rate make that timestamp misleading.

## Candidate data contract

Prefer one immutable, already-resolved replay event list carried with the `battle` presentation payload, built from the same `SPOTS`, `STEP`, and `took` values used by the active `server/lib/resolve.js` path. A candidate shape is:

```js
replay: {
  duration: step * 4 + 7000,
  events: [
    { id: 'hq', at: 0, kind: 'radio', line: '...' },
    { id: 'ridge', at: step, kind: 'radio', line: '...' },
    { id: 'bridge', at: step * 2, kind: 'radio', line: '...' },
    { id: 'village', at: step * 3, kind: 'radio', line: '...' },
    { id: 'result', at: step * 4, kind: 'result', line: '...' }
  ]
}
```

This shape is illustrative, not an established API. Build each line with the same wording and outcome logic as the existing radio broadcasts; do not duplicate or subtly fork the battle-report rules. The `battle` message already contains the resolved `took` values and revealed orders for this presentation phase, so the proposal is to organize already-resolved presentation data, not to reveal planning information earlier. Keep the existing `log` strings compatible with `docs/game/menus.js` until the UI migration is explicitly tested.

If the server continues to stream radio lines as they occur, keep that live feed explicitly separate from the scrubbed replay transcript. Do not imply that an unbuffered live feed is synchronized to an accelerated or rewound presentation clock.

## Seek and one-shot effect rules

1. The range slider changes only the local presentation clock. It must not call `tx`, send a WebSocket message, or mutate resolved orders/capture data.
2. Dragging/seeking pauses playback; releasing leaves it paused. Resume is an explicit action. Restart returns to time zero.
3. Visual event state must be deterministic from `battle.clock` and immutable event timestamps. A rewind must not depend on the order in which the user previously visited frames.
4. Remove event-cache mutation from render-time visual derivation. The current `battle.said[key]=t` pattern records the first rendered frame, not a stable event timestamp; negative `age` after a rewind can produce incorrect effects.
5. Sound and haptics are side effects, not drawing. Fire them only when normal forward playback crosses a known event time. Scrubbing, backward seeks, and initial rendering at a later timestamp should be silent. Explicit Replay may reset the playback-session side-effect set.
6. Preserve current reduced-motion behavior and the 44px minimum target size. Integrate the slider into the existing playback controls/drawer rather than introducing another overlay.

## Required tests before merge

- Test the active `server/lib/resolve.js` path with the default and an overridden `STEP`; assert HQ at zero, three objective offsets, result at `4*STEP`, and presentation end at `4*STEP+7000`.
- Assert `battle` carries a complete, ordered, immutable replay event list before local playback begins; compare event text against the existing radio message wording.
- At 0.5×, 1× and 2×, verify event transcript and visual checkpoints remain aligned to the same replay time regardless of network latency.
- Seek backward and forward across each event repeatedly. Visual labels/effects must be deterministic; no duplicate sound or vibration may occur during seeking.
- Verify normal forward playback emits eligible sound/haptic cues once, and Restart follows the documented reset policy.
- Verify slider input sends no WebSocket messages and cannot change `took`, orders, score, wallet, or match phase.
- Exercise keyboard, touch drag, pointer cancellation, small portrait/landscape and reduced-motion modes.
- Run the full server suite and client-module size checks on the same SHA; then test a real match on a phone.

## Ownership and non-goals

Claude owns `docs/`, `server/`, `unity/`, and `.github/`; this brief does not authorize or make any runtime changes. Do not edit existing draft files in `quality/drafts/game/`; this brief is a new file. Do not modify the parallel `server/resolve.js` unless a new source trace establishes that it is active. No persistence, asynchronous duel, match-history storage, or competitive-rule changes are part of this slice.