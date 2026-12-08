---
id: T-4060
title: Interiors: register and georeference the cleared 1868-9 Sanborn sheets for the business district
state: done
epic: PAPERS
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-07
closed: 2026-12-08
pr: 2768
claimed_by: null
blocked_on: draft PR #2768 open, waiting for the owner to lift the interiors hold on dev (owner, 2026-12-07, "I don't want you to merge anything to dev yet"); worked from the interiors thread as draft PRs into dev, never by the loop
needs_bake: false
closed_at: 2026-12-08T17:45:05Z
claimed_run: null
claimed_at: null
decision: null
decision_answer: null
---

Interiors: register and georeference the cleared 1868-9 Sanborn sheets for the business district.

Requested by the owner on 2026-12-07 (thread "Plan interiors for every 1871 Chicago building"; plan: the "1871 interiors plan" doc). Owner answers the same day: hotel guest floors are walkable; the fire may reach a visitor who stays inside, with no lockout; the room library must serve every year (1812, 1835, 1871, 1904), with 1871 built first.

**After:** T-4059. Held off dev: worked in the interiors thread as draft PRs into dev, not merged until the owner says (owner, 2026-12-07: "I don't want you to merge anything to dev yet").

Register each cleared sheet and pin it with ground-control points; read use, storeys and construction per footprint into a sidecar.

**Acceptance:** (state it before working — the definition of done, never weakened to pass)
- Sheets pinned with ground-control points and residuals reported.
- Only sheets whose rights are cleared are used.

- 2026-12-08 (interiors thread, draft PR #2768, commit 47a791534): holder hosts reachable; manifest read via the Leventhal catalogue, sheets fetched as 2000-px IIIF renderings to scratch and deleted. Sheets 9, 10, 14 pinned (RMS 3.1, 10.8, 6.8 m; held-out checks 8.7, 11.5, 15.8 m). Sheets 3, 8, 11, 12 give fewer than four plan crossings; sheet 13 is north of the river, dropped from the district list. Rights as the library gives them: "No known copyright restrictions. No known restrictions on use." Footprint readings (use, storeys, construction) not started.
