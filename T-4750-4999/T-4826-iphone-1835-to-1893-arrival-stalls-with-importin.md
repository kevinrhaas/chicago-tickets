---
id: T-4826
title: iPhone 1835 to 1893 arrival stalls with Importing a module script failed in Details
state: done
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-30
closed: 2026-12-31
pr: 3518
claimed_by: steward 12/30/2026, 8:39:39 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-31T08:10:34Z
claimed_run: null
claimed_at: 2026-12-31T02:39:40.403Z
decision: null
decision_answer: null
group: T-4814,T-4809,T-4816,T-4826
---

iPhone 1835 to 1893 arrival stalls with Importing a module script failed in Details.

**Acceptance:** An 1835 → 1893 jump opens the correct scene without manual retry under normal conditions. Exercise a transient module failure and verify recovery or an actionable diagnostic identifying the failed step, with retry and return still accessible. Retest on iPhone.

## iPhone Mirroring · 2026-12-30 UTC · dev@a0a7a2985

Picker recommended cloud play. Running locally on Light Detail, memory saver displayed. From the recovered July 1835 visit, Navigator → Home → Other years → 1893 → confirm Depart for 8 July 1893 at 20:21:10. At 20:21:33 the readout showed 5.4 MB, Streets. By 20:21:40 the 1893 destination showed “1921 JUMP STALLED” with STREETS red. Expanded Details for your teacher was readable (T-4822) and said “Could not load the scene — Importing a module script failed.” No specific URL, underlying cause, network quality or cache state established. Different diagnostic from the T-4821 shader lookup.

Expected the requested fairgrounds to render without intervention. One observation. Deliberately selected Try Again at 20:21:57.5. That attempt subsequently had an automatic page stop (T-4808) and recovered to Jackson Park Fairgrounds, summer 1893, Home visible by 20:24:18. Distinguish this separate retry from the original module failure. Check startup module loading, provide actionable failure context, and verify the path on phone.
