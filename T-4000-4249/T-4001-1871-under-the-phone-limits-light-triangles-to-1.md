---
id: T-4001
title: 1871 under the phone limits: Light triangles to 1.305M and downtown phone memory under 900 MB
state: claimed
epic: TOWN
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-04
closed: null
pr: null
claimed_by: run 12/4/2026, 8:36:48 AM CT
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: 2026-12-04T14:36:49.366Z
decision: null
decision_answer: null
---

1871 under the phone limits: Light triangles to 1.305M and downtown phone memory under 900 MB.

Kevin 2026-12-04 ("Yes, take the phone risk"): 1871 at Light draws up to 3.4M triangles against the shared 1,305,000 Light line (docs/measurements/t-3971-1871-detail-ceilings.md), and the downtown-1871 mobile walk reads ~1,014 MB, above the ~900 MB his iPhone seemed to handle.

Scope: simplify 1871's distant detail at Light (phones and Light computers) only. Full and Balanced stay exactly as they are; people, horses, carriages and wagons are core and are never dropped (lower resolution instead).

**Acceptance:**
- 1871 at Light reads at or under 1,305,000 triangles at the T-3971 stands (smoke_1871_business_inspect.mjs light tier, both viewports) and at the downtown phone walk points (824,201; 834,-77; 330,65; 1187,-36).
- The downtown-1871 mobile memory walk reads under 900 MB, and its ceiling in memory_ceilings.json is lowered to hold it.
- Full and Balanced 1871 triangle readings unchanged; people/horses/carriages/wagons still drawn at Light.
- Before/after pictures at phone size.
