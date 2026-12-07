---
id: T-4037
title: Street sound muffled through walls and doors, open doors let it in
state: done
epic: META
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-06
closed: 2026-12-06
pr: 2708
claimed_by: Claude thread: Find ideas from four 3D city projects 12/6/2026, 3:42:47 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-07T02:21:48Z
claimed_run: null
claimed_at: 2026-12-06T21:42:48.687Z
decision: null
decision_answer: null
---

Kevin 2026-12-06: idea from The Dark Mod's sound propagation (SndProp; GPLv3, may port with credit).

**Acceptance:**
- When the visitor is inside a building (or behind it from a source), street, crowd, transport and fire sounds are muffled (lower gain and low-pass) by the walls between, and an open door or window toward the source lets more through; walking out restores them smoothly.
- Uses the existing audio graph (city-audio.js, transport-audio.js, work-audio.js, habitat-audio.js) and existing door/floor data; no per-frame raycasts beyond a cheap budget.
- Works in each year where there are enterable places; a short before/after audio description and a screenshot of where it was tested in the PR.
