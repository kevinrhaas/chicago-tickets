---
id: T-4173
title: Path-traced stills of the town: offline Cycles renders of showpiece views beside the app's own frame
state: done
epic: META
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-12
closed: 2026-12-12
pr: 2897
claimed_by: run 12/12/2026, 1:49:41 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-13T03:08:24Z
claimed_run: null
claimed_at: 2026-12-12T19:49:42.911Z
decision: null
decision_answer: null
---

Path-traced stills of the town: offline Cycles renders of showpiece views beside the app's own frame.

Kevin 2026-12-12 asked whether the app uses ray tracing to look hyper-real, then said "Yes let's do it" to offline path-traced stills (no cost to the live app; Bill's PC and phones keep the same renderer).

**Acceptance:**
- A tool exports the town as the app holds it around a camera pose (buildings, ground, trees, people, vehicles, at that hour and season) and renders it offline with a physically based path tracer (Blender Cycles: sun + sky, bounce light, soft shadows, denoised).
- Pilot: showpiece views in at least three years (1812 fort, 1871 Court House, 1904 Prairie Avenue / Glessner), each shown beside the app's own frame from the same pose.
- Runs in a cloud container (CPU) and on a machine with a GPU; documented in the tool's README.
- Nothing in the app changes; no new runtime download.
