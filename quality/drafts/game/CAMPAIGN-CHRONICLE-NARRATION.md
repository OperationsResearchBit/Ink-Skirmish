# Campaign Chronicle — narration
Proposal only; no runtime changes.

## Ground truth
- Four chapters: `camp-a.js` / `camp-b.js`.
- `camp-play.js`: local tap-to-place Attack/Defend orders, then Ready.
- `camp-res.js`: resolves spot counts, win/tie/loss and stars; saves best stars. No squad events or historical replay.
- Field Reel line is illustrative, not a recorded battle; locked chapters are gated.

## The Chronicler
One narrator records the Ink Wars in an epic storybook voice.
1. **Reveal:** parchment/map, title and stakes-setting line grounded in chapter facts.
2. **Briefing:** add to existing briefing/scout info; never contradict it.
3. **Command:** narration/motion stop; keep map, targets, counts and Ready clear.
4. **Result:** after `campResolve`, react only to actual outcome/counts/stars; distinguish win, tie and loss.
5. **Finale:** optional illustrated page after the last chapter; never block Retry, Next or Chapters.

## Guardrails
- 1–2 short sentences per beat; captions always available.
- Text-first; optional voice, Skip and Mute. Respect sound settings and reduced motion.
- No forced waits, order-phase autoplay or essential audio-only information.
- Never invent arrivals, flanks, casualties, squad actions or route events.
- Label Field Reel line illustrative; preserve locked-chapter gating.
- No changes to combat, budgets, unlocks, stars, rewards or `inkCamp` saves.

## Handoffs
**Easel:** storyboard four reveals, briefing/results and finale; mobile-first with captions, Skip and Mute. Use Easel-owned files.

**New Ship Claude session:** audit sound/mute hooks and script loading; estimate integration from current chapter/result data only. No runtime edits before Easel review. Test win/tie/loss, retry/next, locked chapter, mute, reduced motion and save invariance.

**Acceptance:** epic, non-interruptive, fact-based narration; unchanged Campaign loop/progression.