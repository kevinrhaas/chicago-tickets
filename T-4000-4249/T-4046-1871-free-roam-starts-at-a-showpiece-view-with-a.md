---
id: T-4046
title: 1871 Free roam starts at a showpiece view, with a Starting at choice
state: done
epic: META
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-06
closed: 2026-12-07
pr: 2722
claimed_by: run 12/6/2026, 7:39:06 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-07T06:18:49Z
claimed_run: null
claimed_at: 2026-12-07T01:39:07.525Z
decision: null
decision_answer: null
---

1871 Free roam starts at a showpiece view, with a Starting at choice.

Kevin, 2026-12-07: "We should start 1871 at a more impressive view some of the cooler and more interesting locations and maybe there is a default bit you can say free roam starting at… and there could be a list of the coolest best rendered or most interesting places in the city the best buildings, the ballpark, waterfront, etc"

**Acceptance:** 1871 Free roam lands at a showpiece view picked by rendering candidates, not the State and Madison plank walk; Home shows a "Starting at" choice under Free roam listing the best-rendered places (kept per device); the same places lead Go to's quick starts; a phone defaults to a lighter view; 390x780 and 1280x800 shots with zero page errors.

Kevin, 2026-12-07 04:24 UTC (same ticket): "Instead of that list of locations to start is Before the fire could it be also for during and after the fire? ... There would be a default start like the barn for the fire". Done in the same PR: a pick under each roam card.

## Completion

Merged to dev in PR 2722 (ea4067f32), CI gate green on all eight parts. Before the fire starts at the Court House (Water Tower on a phone), with 14 places to choose; the Great Fire starts at the O'Leary barn, or at any of its 14 moments at that hour; After the fire starts at the Court House, or at any of 12 places in the ruins. Each pick is kept on the device.

Before (the old plank-walk spawn) and after (the Court House start), desktop:

![Before and after, desktop](https://github.com/kevinrhaas/chicago-evidence/blob/0f43cf9302eb191336191b58d9ee128f9558cbb2/evidence/T-4046-roam-starts/desktop-before-after.jpg?raw=true)

Home with a starting place under each roam, phone, and the Great Fire picked at the Court House (1:35 am) and After the fire at the Tribune:

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/853c1616587ab2a83d391dc65b2a6a991a1f59ce/evidence/T-4046-roam-starts/home-three-picks-phone.jpg?raw=true" width="260"> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/853c1616587ab2a83d391dc65b2a6a991a1f59ce/evidence/T-4046-roam-starts/fire-from-court-house-phone.jpg?raw=true" width="260"> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/853c1616587ab2a83d391dc65b2a6a991a1f59ce/evidence/T-4046-roam-starts/after-from-tribune-phone.jpg?raw=true" width="260">
