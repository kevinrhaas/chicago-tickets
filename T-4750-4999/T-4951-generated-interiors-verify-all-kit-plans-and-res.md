---
id: T-4951
title: Generated interiors — verify all kit plans and restore missing routes in narrow roofs
state: claimed
epic: RENDERING
requested_by: steward
seen: false
effort: M
legacy_id: null
parent: null
opened: 2027-01-01
closed: null
pr: null
claimed_by: run 1/1/2027, 8:36:03 PM CT
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: 2027-01-02T02:36:10.327Z
decision: null
decision_answer: null
---

Generated interiors — verify all kit plans and restore missing routes in narrow roofs.

**Acceptance:** (state it before working — the definition of done, never weakened to pass)
- Check all 60,133 core 1871 building records in `data/context/1871.json` with their matching kit variants. Record plans, entrance counts, rooms, flights, headroom, coverage exceptions and case IDs. Compare the same records against the revision. Reuse a previous bare walk only for a byte-identical plan with the same input, form and walk code.
- Resolve routes blocked by garret wells across the standing strip or tight against a door. Preserve existing rooms, exterior evidence and the walker's collision limits. Keep through routes in the host room below the stair. Verify one- and two-room cases, with stairs along and across the ridge, and check furnishing for the regressions.
- Report any limitations or separate causes individually and attach reproducible evidence. Keep the authored landmarks and the parked Lake Street review separate. Merge after GitHub passes.

## Scope

The wider sample of [T-4950](T-4950-shop-planner-keep-garret-doors-reachable-past-st.md) passed all 408 plans. Expanding the same inspection to the core inventory found additional entries. The first examples are timber houses `context1871_core_0271_005_s_16`, `context1871_curve_5353_l_225`, `context1871_core_0483_003_n_04` and the mansard `context1871_core_0061_014_s_03`. The plan-level survey tests bare reachability, independently from visual quality or access from every individual street door.
