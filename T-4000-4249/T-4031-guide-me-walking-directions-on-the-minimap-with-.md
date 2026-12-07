---
id: T-4031
title: Guide me: walking directions on the minimap with a bearing, re-planned when you stray
state: done
epic: META
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-06
closed: 2026-12-07
pr: 2724
claimed_by: Claude thread: Find ideas from four 3D city projects 12/6/2026, 3:42:27 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-07T07:04:32Z
claimed_run: null
claimed_at: 2026-12-06T21:42:28.690Z
decision: null
decision_answer: null
---

Kevin 2026-12-06: idea from Purdue After Rain's walking directions (ideas only, write our own).

**Acceptance:**
- Go to / Map / Jaunt stops offer "Guide me" beside the existing travel choices: the visitor walks themselves; the route (from route.js, the same planner auto-travel uses) is drawn on the minimap inset and the pop-out map, with a bearing/distance chip that updates as they walk.
- Re-plans when the visitor strays more than a set distance off the line; clears on arrival with a short arrival notice; Esc/clear button cancels.
- Works in every year, keyboard, touch and gamepad; terse HUD style matching the Navigator; Spanish strings.
- Phone 390x780 and desktop screenshots in the PR body; no frame cost beyond a polyline on the 2D map.
