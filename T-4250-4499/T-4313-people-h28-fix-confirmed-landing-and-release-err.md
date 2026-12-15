---
id: T-4313
title: People H28 — Fix confirmed landing and release errors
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

## H28 · Fix confirmed landing and release errors

P1 · Animation · 4D Chicago people audit, 2026-12-15. [Programme and handoffs](../PEOPLE-REALISM.md)

**Prerequisites** — T-4290, T-4312. Check dependencies before taking integration work. Independent fixtures and evidence may proceed early.

**Baseline** — Near gait passes the planted-foot unit checks. A separate 8 mm proximity window also counts movement at contact boundaries. Validate by phase. [Audit source](https://github.com/kevinrhaas/chicago/blob/8e370de44b51ba29fb023e813c80a7728e2da08c/chicago/4d/tools/human_walk_strip.html#L231-L275). Recheck current dev. Reuse [T-3904](https://github.com/kevinrhaas/chicago-tickets/blob/main/T-3750-3999/T-3904-keep-planted-human-shoes-grounded-through-walkin.md).

**Work** — For confirmed cases only, match foot velocity before impact and roll over the current pivot through release. Preserve cadence, leg reach and world-space turns. Retain the current solver where it passes. 

**Start in** [human-gait.js](https://github.com/kevinrhaas/chicago/blob/dev/chicago/4d/renderers/web/js/human-gait.js).

**Acceptance**

- [ ] No visible sweep at landing in slow replay. Loaded sole drift at most 10 mm per stance and p95 penetration at most 5 mm on flat ground. Document any false positives from the old proximity metric.
- [ ] Attach reproducible evidence with build, route or fixture, settings, results and limitations. For visual changes include matched before and after views in motion. Keep lower tiers and existing identities intact.
