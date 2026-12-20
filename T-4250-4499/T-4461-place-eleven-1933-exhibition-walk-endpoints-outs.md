---
id: T-4461
title: Place eleven 1933 exhibition walk endpoints outside the viewing clearance
state: claimed
epic: META
requested_by: owner
seen: false
effort: S
legacy_id: null
parent: null
opened: 2026-12-20
closed: null
pr: null
claimed_by: run 12/20/2026, 7:24:56 AM CT
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: 2026-12-20T13:24:58.083Z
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
