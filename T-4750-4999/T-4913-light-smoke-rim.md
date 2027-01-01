---
id: T-4913
title: Keep Light smoke connected to the 1871 chimney rims
state: done
epic: RENDERING
requested_by: owner
seen: false
effort: S
legacy_id: null
parent: null
opened: 2027-01-01
closed: 2027-01-01
pr: 3556
claimed_by: Chicago street follow-ups 2027-01-01T15:59:39.781Z
blocked_on: null
needs_bake: false
closed_at: 2027-01-01T20:40:47Z
claimed_run: null
claimed_at: 2027-01-01T15:59:39.781Z
decision: null
decision_answer: null
group: T-4913,T-4914
---

Keep Light smoke connected to the 1871 chimney rims.

**Acceptance**

Follow-up to T-4888. Keep the youngest visible smoke over its source throughout the cycle on Light. Preserve counts, distance limits, wind, pause and the upper plume. Keep Balanced and Full untouched. Include regression tests and matched comparisons.

[PR #3556](https://github.com/kevinrhaas/chicago/pull/3556) · [Matched studies, measurements and test logs](https://github.com/kevinrhaas/chicago-evidence/tree/8bcfc91548f1976321bdbc54bce9040f0fedcbd0/evidence/chimneys-and-corners-4913-2027-01-01). Both regressions reproduced the failure on dev. Thirteen local checks passed independently and with #3552. Full gate and moving frames required before merge.

Gaps above two pixels occurred in 260 of 441 original views and zero revised views. The ten-stack Light study measured a 3.46% increase in billboard area, with unchanged draw counts. Full and Balanced stayed unchanged. Thin smoke may still separate farther above the stack.
