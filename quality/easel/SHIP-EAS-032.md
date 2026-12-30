# TICKET EAS-032 — Lock swell and seal thud (P3)

**Status:** ready after 019. Source: Gemini art team.

- Soft low swell when orders lock; muted thud on the three seals.
- Pen sound exists (`Sound.ink`): adjust it only if it needs it.
- Use `SND` and `Sound`, in `docs/sound/`. Synthesized, no files.

**Do not paste the supplied `fluid-feel.js`.** It connects to
`destination`, which skips the mute switch. Go through `S.master`.

Vibration (shown in the concept) is not approved. Owner decides.
