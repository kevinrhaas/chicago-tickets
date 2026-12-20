---
id: T-4459
title: Clear the 1933 Midway washrooms passage beside the scenic railway
state: done
epic: META
requested_by: owner
seen: false
effort: S
legacy_id: null
parent: null
opened: 2026-12-20
closed: 2026-12-20
pr: 3107
claimed_by: run 12/20/2026, 1:18:25 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-20T22:09:19Z
claimed_run: null
claimed_at: 2026-12-20T19:18:26.758Z
decision: null
decision_answer: null
group: T-4457,T-4458,T-4459,T-4460,T-4461
---

Clear the 1933 Midway washrooms passage beside the scenic railway.

**Acceptance:** Keep the Midway washrooms reachable along a continuous passage beside the scenic railway lot. Retain the attraction and access to the washrooms. Follow the survey line and any baked bends on foot in both directions at Full and Light. Keep normal body, terrain, stair and façade constraints. Preserve the route names and the earlier audit IDs.

Evidence and scope in T-4454. The scene date is July 1, 1933.

**Local implementation and checks**

The washroom approach and its stroller circuit now follow a curve north of the building. The railway lot is unchanged. The bend and both levels of the stroller simulation passed. The combined 1933 sweep passed all 294 mapped walks and 129 curved centerlines in both directions on Full and Light, including all 59 reported walks.

The owner handoff in 1933-six-repairs.zip contains T-4459.patch. Apply the six patches in order on 8f99c5355f. They also applied cleanly to 83e679a509. No PR has been opened.

**Released 2026-12-20** (claim of run 12/20/2026, 7:24:56 AM CT): Local changes saved in the six-patch handoff. Parts 1, 3 and 4 passed. Part 2 passed 458 of 459 checks. The 1871 interior-light benchmark T-4072 took 6.56 ms against 3.05 ms and also failed at 6.75 ms on unmodified dev b826629c4a. Rerun the gates on a quieter machine before committing. No changes have merged.
