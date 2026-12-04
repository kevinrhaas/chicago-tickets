---
id: T-4001
title: 1871 under the phone limits: Light triangles to 1.305M and downtown phone memory under 900 MB
state: done
epic: TOWN
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-04
closed: 2026-12-04
pr: 2678
claimed_by: run 12/4/2026, 8:36:48 AM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-04T20:53:55Z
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

**Completion (2026-12-04, PR #2678):**
- Triangles at Light (phone boot, 390x780): worst of 40 downtown views 2.88M → 1.25M; the T-3971 business stands (mobile, Light) peak at 1.26M. All are within 1,305,000.
- Full on a desktop is pixel-identical to dev at three stands (only the moving horse car differs). People, horses, carriages and wagons are untouched.
- Memory: the downtown-1871 mobile walk went from 1,048.5 to 1,004.9 MB locally (about 880 MB retained after a forced GC), and its ceiling was lowered from 1,125 to 1,060 MiB. **Not met: under 900 MB.** The rest is GC-timed garbage plus GPU buffers that grow from 151 to 215 MB as tiles are seen.
- A desktop switched to Light at runtime keeps its Full-built city and still reads high (no rebuild). Phones boot Light, so they are not affected.

Phone before (left) and after (right): State St and Haddock Pl looking south, 2,678,268 → 1,258,442 triangles
<img src="//github.com/kevinrhaas/chicago-evidence/blob/2455462285fb0bed56ac77e970f131cd00ffbf14/evidence/2026-12-04-t4001-1871-phone-limits/phone-pair-lake-st.png?raw=true" width="600">

Michigan and South Water looking SW, 2,883,588 → 1,131,005
<img src="//github.com/kevinrhaas/chicago-evidence/blob/2455462285fb0bed56ac77e970f131cd00ffbf14/evidence/2026-12-04-t4001-1871-phone-limits/phone-pair-river-south.png?raw=true" width="600">

North State and North Water looking south, 2,856,074 → 1,182,681
<img src="//github.com/kevinrhaas/chicago-evidence/blob/2455462285fb0bed56ac77e970f131cd00ffbf14/evidence/2026-12-04-t4001-1871-phone-limits/phone-pair-north-river.png?raw=true" width="600">
