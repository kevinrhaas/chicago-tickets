---
id: T-4327
title: People H42 — Protect motion under changing GPU load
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
claimed_by: run 12/20/2026, 9:12:40 PM CT
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: 2026-12-21T03:12:41.460Z
decision: null
decision_answer: null
---

## H42 · Protect motion under changing GPU load

P1 · Performance · 4D Chicago people audit, 2026-12-15. [Programme and handoffs](../PEOPLE-REALISM.md)

**Prerequisites** — T-4287, T-4291, T-4325. Check dependencies before taking integration work. Independent fixtures and evidence may proceed early.

**Baseline** — Software rendering cannot certify desktop performance. Use real hardware counters and vsync traces with the full town rendered. [Audit source](https://github.com/kevinrhaas/chicago/blob/8e370de44b51ba29fb023e813c80a7728e2da08c/chicago/4d/tools/measure_frame_costs.mjs#L1-L32). Recheck current dev. Reuse [T-3555](https://github.com/kevinrhaas/chicago-tickets/blob/main/T-3500-3749/T-3555-a-living-town-at-a-phone-s-cost-far-people-as-im.md).

**Work** — Use rolling frame-time headroom to stage optional detail changes with cooldown. Preserve the speaker and moving bodies. Expose real render dimensions, pose rate and governor transitions.

**Start in** [frame-governor.js](https://github.com/kevinrhaas/chicago/blob/dev/chicago/4d/renderers/web/js/frame-governor.js).

**Acceptance**

- [ ] Repeat dense entry, fast turn and idle at fixed and adaptive settings. No rapid quality oscillation, low-frequency facial poses, silently reduced population or unlabeled upscaling. Meet the chosen display target.
- [ ] Attach reproducible evidence with build, route or fixture, settings, results and limitations. For visual changes include matched before and after views in motion. Keep lower tiers and existing identities intact.

## H42 review · 2026-12-16

[#2967](https://github.com/kevinrhaas/chicago/pull/2967) added frame-time control for crowd detail. The merged governor and budget policies have automated coverage. H01 still shows missed frame targets on the full street.

**Remaining work**

Use H01 and H40 traces for matched fixed and adaptive turns, entries and idle periods. Record active dimensions, speaker pose cadence, population and cooldown transitions. Verify the chosen display target.

[Evidence and tests](https://github.com/kevinrhaas/chicago-evidence/blob/c87c0c31f6daeacd92b8a115425b0f486f95d544/evidence/people-8c-2026-12-16/README.md#h42--t-4327) · [Shared checks](../PEOPLE-REALISM.md#shared-checks)
