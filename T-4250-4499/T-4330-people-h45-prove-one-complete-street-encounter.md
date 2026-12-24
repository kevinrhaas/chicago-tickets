---
id: T-4330
title: People H45 — Prove one complete street encounter
state: open
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-15
closed: null
pr: null
claimed_by: null
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: null
decision: null
decision_answer: null
---

## H45 · Prove one complete street encounter

P1 · Production · 4D Chicago people audit, 2026-12-15. [Programme and handoffs](../PEOPLE-REALISM.md)

**Prerequisites** — T-4292, T-4293, T-4297, T-4298, T-4301, T-4302, T-4307, T-4308, T-4313, T-4318, T-4323, T-4325, T-4329. Check dependencies before taking integration work. Independent fixtures and evidence may proceed early.

**Baseline** — Software rendering cannot certify desktop performance. Use real hardware counters and vsync traces with the full town rendered. [Audit source](https://github.com/kevinrhaas/chicago/blob/8e370de44b51ba29fb023e813c80a7728e2da08c/chicago/4d/tools/measure_frame_costs.mjs#L1-L32). Recheck current dev. Reuse [T-3553](https://github.com/kevinrhaas/chicago-tickets/blob/main/T-3500-3749/T-3553-finish-people-s-clothing-no-breakthrough-in-moti.md).

**Work** — Follow John and Mary from across Prairie Avenue to conversation distance, then through a task and departure. Include a nearby passerby from another face page. Compare against current Full with fixed camera and time. For the filmed encounter use H01 timing targets, no people-attributable warm stall over 50 ms, at least 8 of 10 blind paired preferences and zero critical contact, identity or continuity faults. Defer bulk rollout until reviewed.

**Start in** [measure_people_ready.mjs](https://github.com/kevinrhaas/chicago/blob/dev/chicago/4d/tools/measure_people_ready.mjs).

**Acceptance**

- [ ] Record uncut 60 s before/after footage, native stills, blind votes and timing logs. Pass the visual and performance criteria in the audit before mass production. Record failed shots by ticket.
- [ ] Attach reproducible evidence with build, route or fixture, settings, results and limitations. For visual changes include matched before and after views in motion. Keep lower tiers and existing identities intact.

## H45 review · 2026-12-16

Dev [#2999](https://github.com/kevinrhaas/chicago/pull/2999) measured loader callbacks. [#2993](https://github.com/kevinrhaas/chicago/pull/2993) and [#3005](https://github.com/kevinrhaas/chicago/pull/3005) cover selected walking shots. T-4393 adds matched greeting and jacket views. These are pieces of the encounter. T-4393 is a separate candidate at this review.

**Remaining work**

Record uncut 60 s before and after on Prairie Avenue with John, Mary, another face page, conversation, task and departure. Require fixed settings, native stills, H01 timing, no warm people stall over 50 ms, at least 8 of 10 blind votes and zero critical contact, identity or continuity faults.

[Evidence and tests](https://github.com/kevinrhaas/chicago-evidence/blob/c87c0c31f6daeacd92b8a115425b0f486f95d544/evidence/people-8c-2026-12-16/README.md#h45--t-4330) · [Shared checks](../PEOPLE-REALISM.md#shared-checks)

## H45 Mac check · 2026-12-24

MacBook Pro M5 Max, Metal, Chromium 159, dev 40cb762c6. [Evidence and limits](https://github.com/kevinrhaas/chicago-evidence/tree/10d79283fc5ba4e2a55c8062d9bc0ea47a6401ed/evidence/people-mac-2026-12-24).

Not run: H06, H07 and H40 fail here and are prerequisites.

Open: waits on those, then needs blind votes.
