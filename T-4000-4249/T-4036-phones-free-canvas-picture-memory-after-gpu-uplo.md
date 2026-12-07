---
id: T-4036
title: Phones: free canvas picture memory after GPU upload
state: done
epic: META
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-06
closed: 2026-12-07
pr: 2723
claimed_by: Claude thread: Find ideas from four 3D city projects 12/6/2026, 3:42:44 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-07T07:04:32Z
claimed_run: null
claimed_at: 2026-12-06T21:42:45.475Z
decision: null
decision_answer: null
---

Kevin 2026-12-06: idea from Purdue After Rain's mobile-profile.js iOS trick (ideas only, write our own).

**Acceptance:**
- On phones, procedural CanvasTextures that never redraw release their canvas backing store after their first GPU upload (and oversized ones are made at a capped size), without breaking context-restore or anything that redraws a canvas later.
- Measured before/after with the existing memory rows (tools measure_memory phone rows, 1871 especially); the PR states the saving per year, and whether it moves the 1871 phone crash margin.
- No visible change: phone before/after screenshots in the PR body.
