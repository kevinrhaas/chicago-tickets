---
id: T-4461
title: Place eleven 1933 exhibition walk endpoints outside the viewing clearance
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
claimed_at: 2026-12-20T19:18:26.759Z
decision: null
decision_answer: null
group: T-4457,T-4458,T-4459,T-4460,T-4461
---

Place eleven 1933 exhibition walk endpoints outside the viewing clearance.

**Acceptance:** All eleven final approaches reach a usable viewpoint while preserving the existing 2.5 m clearance. Include earlier audit routes 190, 273 and 291. Follow the survey line and any baked bends on foot in both directions at Full and Light. Keep normal body, terrain, stair and façade constraints. Preserve the route names and the earlier audit IDs.

Evidence and scope in T-4454. The scene date is July 1, 1933.

**Local implementation and checks**

Eleven stops now leave 2.75 m between the viewing position and the wall. The Press Club walkway still joins its neighbour. The drawn paving reaches the fronts and the collision distance stays unchanged. The clearance checks live in tools/test_fair_bends_1933.py. The combined 1933 sweep passed all 294 mapped walks and 129 curved centerlines in both directions on Full and Light, including all 59 reported walks.

The owner handoff in 1933-six-repairs.zip contains T-4461.patch. Apply the six patches in order on 8f99c5355f. They also applied cleanly to 83e679a509. No PR has been opened.

**Released 2026-12-20** (claim of run 12/20/2026, 7:24:56 AM CT): Local changes saved in the six-patch handoff. Parts 1, 3 and 4 passed. Part 2 passed 458 of 459 checks. The 1871 interior-light benchmark T-4072 took 6.56 ms against 3.05 ms and also failed at 6.75 ms on unmodified dev b826629c4a. Rerun the gates on a quieter machine before committing. No changes have merged.
