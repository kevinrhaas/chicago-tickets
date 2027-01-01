---
id: T-4887
title: Let flags follow changes in wind direction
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

Let flags follow changes in wind direction.

**Acceptance**

Turn animated cloth on the shorter arc, independent of frame cadence. Preserve calm bearings, initial placement, held pressure response and reduced motion. Include a regression and matched before-and-after evidence.

[PR #3552](https://github.com/kevinrhaas/chicago/pull/3552) · [Matched motion studies and test reports](https://github.com/kevinrhaas/chicago-evidence/tree/bb3afc5bac0be16799b8d15c5889ca4086e46f80/evidence/street-motion-4887-2027-01-01). Full gate and moving frames required before merge.

A weather change before the first running frame could still snap the cloth on the held arrival screen. The regression now covers calm and wind while held. All 180 rendered flag frames still match the measured study.
