---
id: T-4036
title: Phones: free canvas picture memory after GPU upload
state: open
epic: META
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-06
closed: null
pr: null
claimed_by: null
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: null
decision: null
decision_answer: null
---

Kevin 2026-12-06: idea from Purdue After Rain's mobile-profile.js iOS trick (ideas only, write our own).

**Acceptance:**
- On phones, procedural CanvasTextures that never redraw release their canvas backing store after their first GPU upload (and oversized ones are made at a capped size), without breaking context-restore or anything that redraws a canvas later.
- Measured before/after with the existing memory rows (tools measure_memory phone rows, 1871 especially); the PR states the saving per year, and whether it moves the 1871 phone crash margin.
- No visible change: phone before/after screenshots in the PR body.
