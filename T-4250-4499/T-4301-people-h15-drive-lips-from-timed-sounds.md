---
id: T-4301
title: People H15 — Drive lips from timed sounds
state: claimed
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-15
closed: null
pr: null
claimed_by: run 12/21/2026, 9:03:49 PM CT
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: 2026-12-22T03:03:50.168Z
decision: null
decision_answer: null
group: T-4295,T-4298,T-4299,T-4300,T-4301,T-4302,T-4303,T-4309,T-4311,T-4328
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
