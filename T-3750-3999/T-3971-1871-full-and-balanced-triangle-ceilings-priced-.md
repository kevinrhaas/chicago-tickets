---
id: T-3971
title: 1871 Full and Balanced triangle ceilings priced from 1871's own stands; Light floor unchanged
state: done
epic: META
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-03
closed: 2026-12-03
pr: 2640
claimed_by: run 12/3/2026, 10:21:31 AM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-03T17:56:30Z
claimed_run: null
claimed_at: 2026-12-03T16:21:34.291Z
decision: null
decision_answer: null
---

1871 Full and Balanced triangle ceilings priced from 1871's own stands; Light floor unchanged.

Owner decision 2026-12-03 (card "How should we handle 1871's triangle budget?", option "Raise Full/Balanced, keep Light"): 1871 is a denser city than the 1835 stands every ceiling was priced at, and the desktop should not be held to them. The user's Full/Balanced/Light setting is unchanged and shared by all years; only the ceiling the tests hold 1871 to moves.

Readings: the T-3968 business-inspect evidence (nine heads, 2026-12-02/03, desktop 1280x800 and mobile 390x780) read 1871 at most Full 4,996,189 and Balanced 4,242,454 triangles (draws <= 1,301 of 7,800). Price by the standing rule (reading + defended margin, rounded up to 5,000): Full 5,015,000, Balanced 4,260,000.

**Acceptance:**
- In 1871 only, the Full and Balanced ceilings are 5,015,000 and 4,260,000; every other year and Light (1,305,000) are unchanged; the ladder still descends.
- The raise is a pure, tested function (test_render_budget.mjs), with the readings and arithmetic written beside it.
- Light's 1871 overshoot stays red; it is brought under by simplifying 1871's distant detail, not by a raise.
