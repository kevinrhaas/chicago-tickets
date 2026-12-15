---
id: T-4308
title: People H22 — Correct collars, cuffs, ties and apron edges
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
needs_bake: true
closed_at: null
claimed_run: null
claimed_at: null
decision: null
decision_answer: null
---

## H22 · Correct collars, cuffs, ties and apron edges

P1 · Costume · 4D Chicago people audit, 2026-12-15. [Programme and handoffs](../PEOPLE-REALISM.md)

**Prerequisites** — T-4294. Check dependencies before taking integration work. Independent fixtures and evidence may proceed early.

**Baseline** — Full detail portraits show hard hair edges, low eye contrast, broad flat materials and angular costume seams. See the paired audit plates. [Audit source](https://github.com/kevinrhaas/chicago/blob/8e370de44b51ba29fb023e813c80a7728e2da08c/chicago/4d/renderers/web/js/human-skin.js#L1791-L1809). Recheck current dev. Reuse [T-3553 P1 P6](https://github.com/kevinrhaas/chicago-tickets/blob/main/T-3500-3749/T-3553-finish-people-s-clothing-no-breakthrough-in-moti.md).

**Work** — Author thickness, overlap, seams and attachment points for collars, neckwear, trim and apron bibs. Verify ties and stripe direction against dated references. Own neckwear, apron edges and trim from T-3553 P1/P6. The existing wardrobe ticket retains period cut and silhouette.

**Start in** [human-collar.js](https://github.com/kevinrhaas/chicago/blob/dev/chicago/4d/renderers/web/js/human-collar.js).

**Acceptance**

- [ ] John, Mary, Patrick and three other roles at 1.5/3/10 m pass a turn, deep breath and reach. No floating edges, sharp shoulder cuts or exposed gaps. Include period comparison.
- [ ] Attach reproducible evidence with build, route or fixture, settings, results and limitations. For visual changes include matched before and after views in motion. Keep lower tiers and existing identities intact.
