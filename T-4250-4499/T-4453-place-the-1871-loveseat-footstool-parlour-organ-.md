---
id: T-4453
title: Place the 1871 loveseat, footstool, parlour organ, high chair, cradle, coffee mill and washboard in rooms
state: done
epic: SOUTH_TIME
requested_by: owner
seen: false
effort: S
legacy_id: null
parent: null
opened: 2026-12-19
closed: 2026-12-20
pr: 3094
claimed_by: run 12/19/2026, 9:21:58 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-20T06:16:12Z
claimed_run: null
claimed_at: 2026-12-20T03:21:58.978Z
decision: null
decision_answer: null
---

Kevin, 2026-12-20 (thread "Assess Tripo and AI 3D for higher fidelity", card "Which furniture work should
come after the chair and sideboard fixes?"): "Fill 1871's new kinds". Eleven 1871 pieces were made in the
collection's drawn batch (L4 run 50453315393) but no room placed their kinds.

**Scope.** Seven of them, as new kinds with a procedural fallback, room rules and the drawn piece wired:
loveseat, footstool and parlour organ in the parlour (footstool in the sitting room too), a high chair in
the dining room, a cradle in a chamber (period kit; `chance`, a share of rooms, for what only some
households had), a coffee mill on the kitchen table and a washboard in the wash room (dressing kit).
The four lamps (gasolier, hanging lamp, bracket lamp, lantern) are drawn by the lighting code
(lamp-draw.mjs, lamps.json), not the furniture kit, so they are left for a separate change.

**Acceptance:**
- Each of the seven appears in some 1871 houses and not in every room (probe of 41 houses).
- Seats face the room (test_interiors_models), interiors tests green, walk and clearances held.
- Gate green; phone keeps the procedural models.

**Completion note (2026-12-20, PR #3094).** Seven pieces placed: loveseat, parlour organ, footstool (parlour),
high chair (dining room), cradle (chamber), coffee mill (kitchen table or counter), washboard (wash room).
Furnishing groups now carry a per-house `chance`, so not every parlour gets an organ. Counts in 41 probed
houses: coffee mill 35, footstool 26, washboard 19, cradle 16, high chair 9, organ 6, loveseat 5. Before and after:

![parlour](https://github.com/kevinrhaas/chicago-evidence/blob/main/evidence/T-4453/parlor-ba.jpg?raw=true)

![cradle](https://github.com/kevinrhaas/chicago-evidence/blob/main/evidence/T-4453/cradle-ba.jpg?raw=true)

![organ](https://github.com/kevinrhaas/chicago-evidence/blob/main/evidence/T-4453/organ.jpg?raw=true)

![high chair](https://github.com/kevinrhaas/chicago-evidence/blob/main/evidence/T-4453/highchair.jpg?raw=true)

![coffee mill](https://github.com/kevinrhaas/chicago-evidence/blob/main/evidence/T-4453/mill.jpg?raw=true)

![washboard](https://github.com/kevinrhaas/chicago-evidence/blob/main/evidence/T-4453/washboard.jpg?raw=true)

Leftover: the four lamps from that set (gasolier, hanging lamp, bracket lamp, lantern) were not placed,
because the lighting code (lamp-draw.mjs) draws the lamps.
