---
id: T-4888
title: Ease distant furnace smoke out of the 1871 skyline
state: done
epic: RENDERING
requested_by: owner
seen: false
effort: S
legacy_id: null
parent: null
opened: 2027-01-01
closed: 2027-01-01
pr: 3552
claimed_by: Chicago street motion 2027-01-01T13:26:14.195Z
blocked_on: null
needs_bake: false
closed_at: 2027-01-01T18:10:21Z
claimed_run: null
claimed_at: 2027-01-01T13:26:14.195Z
decision: null
decision_answer: null
group: T-4887,T-4888,T-4889
---

Ease distant furnace smoke out of the 1871 skyline.

**Acceptance**

Fade only near each quality tier’s existing distance limit. Keep nearby opacity, puff counts, wind drift and culling budgets intact. Include a regression and matched before-and-after evidence.

[PR #3552](https://github.com/kevinrhaas/chicago/pull/3552) · [Matched motion studies and test reports](https://github.com/kevinrhaas/chicago-evidence/tree/bb3afc5bac0be16799b8d15c5889ca4086e46f80/evidence/street-motion-4887-2027-01-01). Full gate and moving frames required before merge.

Separate close-range finding. Light can leave a gap above a chimney between puffs. A trial that lengthens the newest billboard reduced visible gaps over two pixels from 260 of 441 sampled views to zero. It also increased projected area and sometimes gave thin smoke an oval base. This change stays out of the distance fix so nearby smoke is unchanged.
