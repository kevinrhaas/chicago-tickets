---
id: T-4926
title: Support the cordwood stacks in 1812 and 1835 yards on timber skids
state: done
epic: RENDERING
requested_by: steward
seen: false
effort: S
legacy_id: null
parent: null
opened: 2027-01-01
closed: 2027-01-02
pr: 3589
claimed_by: Finish external sources improvements 1/2/2027, 5:19:49 AM CT
blocked_on: null
needs_bake: false
closed_at: 2027-01-02T13:21:38Z
claimed_run: null
claimed_at: 2027-01-02T11:19:50.691Z
decision: null
decision_answer: null
group: T-4926,T-4927,T-4928
---

Support the cordwood stacks in 1812 and 1835 yards on timber skids.

**Acceptance:** Support the 1812 and 1835 cordwood on two visible skids that reach the ground and touch the stack. Preserve the planned pile dimensions, stick placement and batching. Test contact, including sloping sites, and compare both years from matching viewpoints.

## Completion note, 2027-01-02

PR [3589](https://github.com/kevinrhaas/chicago/pull/3589), into dev. Each of the 464 cordwood stacks in 1812 and 1835 now sits on two timber skids. The skids follow the lowest ground beneath them, checked on uneven ground in both years. Stack sizes, places and sticks are unchanged. The skids are estimates, recorded in `L-small-supports-4926`. Phones still do not draw the 1835 woodpiles, as before.

The new gate step `tools/test_fitted_supports.mjs` fails on the old code and passes on the new.

![1812 woodpile, before and after](https://github.com/kevinrhaas/chicago-evidence/blob/0d6b5b1a92152e754a9a489c9696db7ff4ded1b6/evidence/T-4926/a12.png?raw=true)

![1835 woodpile, before and after](https://github.com/kevinrhaas/chicago-evidence/blob/0d6b5b1a92152e754a9a489c9696db7ff4ded1b6/evidence/T-4926/a35.png?raw=true)
