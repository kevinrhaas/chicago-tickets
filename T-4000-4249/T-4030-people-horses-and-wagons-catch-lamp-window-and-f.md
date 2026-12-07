---
id: T-4030
title: People, horses and wagons catch lamp, window and fire light at night
state: done
epic: META
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-06
closed: 2026-12-07
pr: 2726
claimed_by: Claude thread: Find ideas from four 3D city projects 12/6/2026, 3:42:24 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-07T07:04:32Z
claimed_run: null
claimed_at: 2026-12-06T21:42:25.290Z
decision: null
decision_answer: null
---

Kevin 2026-12-06 (thread "Find ideas from four 3D city projects"): idea from Purdue After Rain's character-lighting.js (ideas only, their code is all rights reserved; write our own).

Today the lamps (night-lights.js) light only the ground; people, horses and wagons stay flat at night.

**Acceptance:**
- At night, people (all tiers incl. middle animation-texture bodies and far cards), horses and driven vehicles pick up warm light from the scene's lamps and lit windows, facing-side and top highlights, falling off with distance, from a small baked 2D light map over the scene bounds sampled in their existing shaders.
- 1871 fire night: the burning buildings' glow (city-fire.js sources) lights the crowd's faces and fronts the same way, orange, by distance and the hour.
- By day the added term is exactly 0 (frame unchanged). +0 draws, no three.js lights, one small texture per scene; measured frame cost on the Light/Balanced tier recorded; phones and UHD 630 keep their budget.
- Liberty recorded in docs/LIBERTIES.md for anything chosen rather than sourced.
- Before/after night screenshots, desktop and phone (390x780), in the PR body rendered.
