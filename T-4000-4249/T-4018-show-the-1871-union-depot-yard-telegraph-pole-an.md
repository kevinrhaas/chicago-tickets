---
id: T-4018
title: Show the 1871 Union Depot yard telegraph pole and insulators at their reconstructed confidence grade
state: claimed
epic: META
requested_by: steward
seen: false
effort: S
legacy_id: null
parent: null
opened: 2026-12-04
closed: null
pr: null
claimed_by: 1871 Union Depot confidence 12/4/2026, 7:04:26 PM CT
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: 2026-12-05T01:04:29.270Z
decision: null
decision_answer: null
---

Show the 1871 Union Depot yard telegraph pole and insulators at their reconstructed confidence grade.

## FILED ABOVE BAND 9, BECAUSE IT BLOCKS

A follow-up goes to the foot of band 9 unless dev's gate is red on it or the build in hand cannot finish without it (owner, 2026-09-27). This one was placed above band 9 on this reason:

> The actual reconstructed-channel assertion blocks the formal 1871 city smoke for draft #2683. On e485fe1656 both Union Depot pole geometries have no grade attribute at all three detail levels.

**Acceptance:** (state it before working — the definition of done, never weakened to pass)

On published dev e485fe1656, calling the real landmark dress builder on the 1871 Union Depot yard at Light, Balanced and Full returns seven meshes at each tier. Exactly the telegraph pole and its insulator mesh lack the scalar confidence channel. Both pieces already declare reconstructed geometry in their mesh metadata. The insulator material also omits the confidence shader used by the pole and the other five dress meshes. The formal phone smoke of the facilities control recorded exactly two missing channels and zero incorrect grades on channels present.

Give all vertices of these two meshes the existing reconstructed grade and both materials the same confidence shader used for the surrounding yard. Verify all seven dress geometries at all three tiers with real source data, including a negative control, and preserve the existing geometry, materials, historical description, grade of other elements and scene geometry budgets. Validate confidence hide/restore, picking and sourcing with T-4013's published city smoke. The unrelated T-4007 occupancy and street work is separately owned.
