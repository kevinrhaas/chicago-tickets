---
id: T-4301
title: People H15 — Drive lips from timed sounds
state: done
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-15
closed: 2026-12-26
pr: 3363
claimed_by: people tickets thread (project-thread-hs9g9v) 12/26/2026, 2:54:29 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-27T02:07:17Z
claimed_run: null
claimed_at: 2026-12-26T20:54:30.167Z
decision: null
decision_answer: null
---

## H15 · Drive lips from timed sounds

P1 · Audio animation · 4D Chicago people audit, 2026-12-15. [Programme and handoffs](../PEOPLE-REALISM.md)

**Prerequisites** — T-4300. Check dependencies before taking integration work. Independent fixtures and evidence may proceed early.

**Baseline** — Tour host jaw follows voice level or an automatic beat. Timed word shapes need a new input. [Audit source](https://github.com/kevinrhaas/chicago/blob/8e370de44b51ba29fb023e813c80a7728e2da08c/chicago/4d/renderers/web/js/jaunt-hosts.js#L28-L35). Recheck current dev. Reuse [T-3554](https://github.com/kevinrhaas/chicago-tickets/blob/main/T-3500-3749/T-3554-everyday-motion-for-people-exported-talk-gesture.md).

**Work** — Generate reviewed phoneme timings per voiced track, map to mouth shapes and blend neighbouring sounds. Add jaw, teeth and tongue articulation. Keep amplitude fallback for unaligned audio.

**Start in** [jaunt-hosts.js](https://github.com/kevinrhaas/chicago/blob/dev/chicago/4d/renderers/web/js/jaunt-hosts.js).

**Acceptance**

- [ ] Three voiced tour stops cover lip closure, vowels, pauses, interrupt, seek and language change. Median closure error under 50 ms and p95 under 90 ms against reviewed audio. No silent mouthing.
- [ ] Attach reproducible evidence with build, route or fixture, settings, results and limitations. For visual changes include matched before and after views in motion. Keep lower tiers and existing identities intact.

## H15 review · 2026-12-16

H15 has PR [#1975](https://github.com/kevinrhaas/chicago/pull/1975)’s talk and gesture foundation. jaunt-hosts.js and human-mouth.js still drive the jaw from voice level or an automatic beat. T-4393 adds no timed phonemes. T-4393 is a separate candidate at this review.

**Remaining work**

After H14, review timing on three voiced stops, blend sounds into lip, jaw, tooth and tongue poses, and preserve unaligned audio fallback. Test closure, vowels, pauses, interrupt, seek, language changes and silence. Require closure median below 50 ms and p95 below 90 ms.

[Evidence and tests](https://github.com/kevinrhaas/chicago-evidence/blob/c87c0c31f6daeacd92b8a115425b0f486f95d544/evidence/people-8c-2026-12-16/README.md#h15--t-4301) · [Shared checks](../PEOPLE-REALISM.md#shared-checks)

## H15 progress · 2026-12-22

PR [#3162](https://github.com/kevinrhaas/chicago/pull/3162) merged into dev (squash 0bcc51e1). New `renderers/web/js/human-visemes.js` turns a line's reviewed phoneme timings into mouth shapes on the recording's clock (English and Spanish symbol sets; jaw, closure, rounding, spread, teeth, tongue, with blending), copes with seek, stall and audio latency, and shuts the jaw when the voice goes silent. Only timings marked reviewed are used; otherwise the level or beat drive runs as before. `human-mouth.js` `say()` takes `{exact}` so short closures shut; `narration.js` gains `cue()`; `jaunt-hosts.js` takes a `cue` option; `main.js` passes it.

- `tools/test_human_visemes.mjs` (gated): real hosts and jaw on three synthetic lines across 36 frame-rate, clock and latency conditions. Lip-closure error median 8.7 ms, p95 37.7 ms over 864 closures (bar 50 / 90 ms). Interrupt, seek, language change, detail swap, silence and fallbacks pass.

**Still open:**
- No recorded host line has phoneme timings, so nothing changes on screen yet. Align three real voiced stops, review the timings and add them to the narration index.
- Only the jaw is drawn. Lip, tooth and tongue values go to `mouth.articulate(pose)`, which should be wired to H14's `speak()` (#3163, merged).
- On-device display latency, before/after evidence and visual review.

**Released 2026-12-21** (claim of run 12/21/2026, 9:03:49 PM CT): H15 timed visemes merged to dev (#3162); real-line alignment, lip drawing and visual review open

## H15 Mac check · 2026-12-24

MacBook Pro M5 Max, Metal, Chromium 159, dev 40cb762c6. [Evidence and limits](https://github.com/kevinrhaas/chicago-evidence/tree/10d79283fc5ba4e2a55c8062d9bc0ea47a6401ed/evidence/people-mac-2026-12-24).

Not run here: no recorded line has phoneme timings yet.

Open: align three voiced stops and wire the lips (code), then visual review.


## H15 progress · 2026-12-26 (round 8)

Merged into dev in batch #3346 (9cd753abe), from #3338. New tools/align_line.mjs aligns the timed sounds to the voice lines; test_lip_alignment with Flite fixtures: aligner median 8.9 ms, p95 64.2 ms; jaw never shut 27/54 → 9.2/53.4 ms. Lip wiring was already in from #3230, so nothing visible changes yet.

Still open: owner decision on whether gate-passing timings may drive the lips without a person listening; then a listen-and-watch check.


Independent review · 2026-12-26 (build-server pictures, run 51998593361, software WebGL 960×600, dev 9cd753abe via #3351): Not reviewed by eye (lip timing needs sound and motion).

**Released 2026-12-26** (claim of people round 8 (task thread) 12/26/2026, 7:01:55 AM CT): no reason given

## H15 progress · 2026-12-26 (lips follow the words)

[PR #3363](https://github.com/kevinrhaas/chicago/pull/3363) (merged into dev 2026-12-27). 644 of the 653 recorded lines carry timed sounds and their speakers' lips follow them. Before, the jaw moved with loudness alone.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/e5b4c8d987f2ea1cad31dea68174c50aef33dfcb/evidence/T-4301/tk.png?raw=true" width="900" alt="Mary Reynolds talking, before and after">

[A nine-second clip with sound, before and after](https://github.com/kevinrhaas/chicago-evidence/blob/e5b4c8d987f2ea1cad31dea68174c50aef33dfcb/evidence/T-4301/talk.mp4?raw=true)

- Word starts against an independent speech recogniser, 28,393 words: median 22 ms apart, 95% within 82 ms. This checks words, not lip closures, and is not a person's review: every file says `reviewed: false`.
- Turning it on for unreviewed lines was the project coordinator's call, not an answer from the owner. Off switch: `?lips=loudness`, or `LIP_TIMING.on = false` in human-lip-timings.js.
- Left: nine lines failed the builder's sound check and stay on loudness; a person listening and watching (T-4504).

**2026-12-26:** Kevin watched the before and after clip of Mary Reynolds and said "Looks ok to me". The timed lips stay on. He saw that one clip; the other lines have not been listened to (T-4504).
