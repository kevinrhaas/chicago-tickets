---
id: T-4307
title: People H21 — Make hands hold objects and reins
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

## H21 · Make hands hold objects and reins

P1 · Animation · 4D Chicago people audit, 2026-12-15. [Programme and handoffs](../PEOPLE-REALISM.md)

**Prerequisites** — T-4306. Check dependencies before taking integration work. Independent fixtures and evidence may proceed early.

**Baseline** — Reproduce the named remaining item on current dev before repair. Skip any resolved part and add a regression test. [Audit source](https://github.com/kevinrhaas/chicago-tickets/blob/main/T-3500-3749/T-3553-finish-people-s-clothing-no-breakthrough-in-moti.md). Recheck current dev. Reuse [T-3553 P2 P5](https://github.com/kevinrhaas/chicago-tickets/blob/main/T-3500-3749/T-3553-finish-people-s-clothing-no-breakthrough-in-moti.md).

**Work** — Place grip sockets on tools, baskets and reins. Solve both arms with finger curl, thumb opposition and wrist limits. Review hoe orientation and hand-to-hip rest. Own the grip system, including reins, from T-3553 P2/P5. The seating ticket consumes its sockets.

**Start in** [human-tasks.js](https://github.com/kevinrhaas/chicago/blob/dev/chicago/4d/renderers/web/js/human-tasks.js).

**Acceptance**

- [ ] Check grip from acquisition to release at 60 Hz. p95 palm-to-handle error under 10 mm, no inverted palm, missed handoff, open rein hand or visible knuckle penetration.
- [ ] Attach reproducible evidence with build, route or fixture, settings, results and limitations. For visual changes include matched before and after views in motion. Keep lower tiers and existing identities intact.
