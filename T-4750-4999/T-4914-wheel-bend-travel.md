---
id: T-4914
title: Roll carriage wheels accurately across the start and end of bends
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

Roll carriage wheels accurately across the start and end of bends.

**Acceptance**

Follow-up to T-4889. Integrate tyre travel across route boundaries, preserving steering, position, travel and horses. Cover both curve entries and exits, reversal of route direction and wrapping. Include regression tests and matched comparisons.

[PR #3556](https://github.com/kevinrhaas/chicago/pull/3556) · [Matched studies, measurements and test logs](https://github.com/kevinrhaas/chicago-evidence/tree/8bcfc91548f1976321bdbc54bce9040f0fedcbd0/evidence/chimneys-and-corners-4913-2027-01-01). Both regressions reproduced the failure on dev. Thirteen local checks passed independently and with #3552. Full gate and moving frames required before merge.

The right-front road distance error fell from 1.36 mm to below 0.001 mm on the bend entry. On 29 routes the change affected 150 of 156,600 ordinary driving steps. Position and steering stayed identical. Routes without line and arc sections retain their original behavior.
