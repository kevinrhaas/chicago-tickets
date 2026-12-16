---
id: T-4360
title: Shorten the first 1871 crowd update and close-person builds without losing detail
state: done
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-15
closed: 2026-12-15
pr: 2986
claimed_by: run 12/15/2026, 6:29:16 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-16T02:49:06Z
claimed_run: People arrivals and loads
claimed_at: 2026-12-16T00:29:18.199Z
decision: null
decision_answer: null
group: T-4360,T-4361,T-4363
---

Shorten the first 1871 crowd update and close-person builds without losing detail.

## Acceptance

Measure the cold 1871 Lake Street update on the same street data. Reduce
the cost of choosing a crowd while preserving the ordered residents, paths
and caps across viewpoints. Reduce close-person setup work. Compare blink
geometry with the original across the human exports. Keep all assets,
counts, detail settings and frame budgets. Run the regression gate, the
published renderer and matched Metal checks. Track full-town frame rate
and unrelated startup stalls separately under T-4287 and T-4325.
