---
id: T-4950
title: Shop planner — keep garret doors reachable past stairwells in the Sanborn half-storey forms
state: done
epic: RENDERING
requested_by: steward
seen: false
effort: M
legacy_id: null
parent: null
opened: 2027-01-01
closed: 2027-01-01
pr: 3575
claimed_by: run 1/1/2027, 7:48:08 PM CT
blocked_on: null
needs_bake: false
closed_at: 2027-01-02T04:54:02Z
claimed_run: null
claimed_at: 2027-01-02T01:48:13.941Z
decision: null
decision_answer: null
---

Shop planner — keep garret doors reachable past stairwells in the Sanborn half-storey forms.

**Acceptance:** (state it before working — the definition of done, never weakened to pass)
- Reproduce the cut-off roof room at `context1871_sanborn_s6_t0914` and check every 1871 shop selected by a sheet’s half-storey form.
- Keep a walkable path from the street up the stairs and through the garret doorway in each failing shop, with and without detailed furniture. Retain both rooms, usable headroom, stair dimensions, envelope, exterior openings and historical evidence.
- Run the full sheet-form walk check. Add a regression for the furnished rooms. Lower the permitted count of stranded plans where verified. Keep collision and headroom checks in force. Merge to dev only after the GitHub gate passes.

The [T-4183 record](../T-4000-4249/T-4183-1871-drawn-to-the-traced-1868-9-sanborn-sheets-f.md) noted two plans with unreachable roof rooms. The first reproduced case has only 0.35 m between the partition and the well. Turning the flight around still leaves a 0.20 m clearance requirement on both sides.

## Shared planner check

The same roof planner also serves homes. The existing six-per-kit walk test found three more unreachable roof rooms. Extend the fix and regression to include those three while retaining every planned room, stair and exterior opening. Test the 102-plan sample and both furniture modes for the affected homes. Keep the original acceptance criteria for the shops.

- `context1871_curve_0265_r_070`, timber house, room `r2`
- `context1871_core_0096_024_s_04`, brick cottage, room `r1`
- `context1871_core_0224_012_n_02`, brick cottage, room `r1`

## Extended entrance and stair checks

Keep the original acceptance criteria. The 24-per-kit comparison found three more stranded garrets and an unrelated blocked pair of stairs in the same generated shop sample. Include them in the same walk regression and PR. The wider comparison must reach all rooms and flights in the 408 plans and retain the original room sets.

- Check each entrance independently where the bare plan connects both. A hall chair in `context1871_core_0654_005_s_09` split the route despite every room being accessible from one entrance or the other. Keep the hall passable with both furniture layouts. Preserve intentionally separate entrances in multi-part plans.
- Check the other split garrets at `context1871_core_0157_014_s_14` and `context1871_core_0598_021_n_12`.
- In the five-storey shop at `context1871_core_0033_001_s_r04`, restore the route to the eleven rooms served by flights `s2` and `s3`. Keep the same shop, levels and exterior. Check the furnished route and the return.
