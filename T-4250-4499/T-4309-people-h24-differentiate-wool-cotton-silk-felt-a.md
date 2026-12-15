---
id: T-4309
title: People H24 — Differentiate wool, cotton, silk, felt and leather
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

## H24 · Differentiate wool, cotton, silk, felt and leather

P1 · Look development · 4D Chicago people audit, 2026-12-15. [Programme and handoffs](../PEOPLE-REALISM.md)

**Prerequisites** — T-4308. Check dependencies before taking integration work. Independent fixtures and evidence may proceed early.

**Baseline** — Full detail portraits show hard hair edges, low eye contrast, broad flat materials and angular costume seams. See the paired audit plates. [Audit source](https://github.com/kevinrhaas/chicago/blob/8e370de44b51ba29fb023e813c80a7728e2da08c/chicago/4d/renderers/web/js/human-skin.js#L1791-L1809). Recheck current dev. Reuse [T-3553](https://github.com/kevinrhaas/chicago-tickets/blob/main/T-3500-3749/T-3553-finish-people-s-clothing-no-breakthrough-in-moti.md).

**Work** — Calibrate physical weave scale, broad roughness, seam normals and grazing sheen. Break up uniform dark coats, hat brims and boots. Filter high frequencies with distance. Reuse the T-3553 garment shader work. The old T-2804 header is not an active material ticket.

**Start in** [fabric.js](https://github.com/kevinrhaas/chicago/blob/dev/chicago/4d/renderers/web/js/fabric.js).

**Acceptance**

- [ ] Under the same moving light two reviewers can distinguish at least four of five swatches. Black lapels remain legible, brass stays metal and no weave flicker appears during a slow pan.
- [ ] Attach reproducible evidence with build, route or fixture, settings, results and limitations. For visual changes include matched before and after views in motion. Keep lower tiers and existing identities intact.
