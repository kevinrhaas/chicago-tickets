---
id: T-4824
title: 1871 jump promises 8 October but Home reports 15 July before chapter selection
state: done
epic: RENDERING
requested_by: owner
seen: true
effort: S
legacy_id: null
parent: null
opened: 2026-12-30
closed: 2026-12-30
pr: 3505
claimed_by: steward 12/30/2026, 9:35:37 AM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-30T18:19:45Z
claimed_run: null
claimed_at: 2026-12-30T15:35:38.387Z
decision: null
decision_answer: null
group: T-4807,T-4817,T-4824,T-4825
---

On dev@a75ae5fd8 via iPhone Mirroring on 30 December 2026, choose Other years from 1893, select The Great Fire and confirm Depart. After automatic recovery the 1871 rail was correct. The confirmation promised 8 October 1871 but the welcome showed 15 July 1871 before chapter selection. An October chapter had an orange outline. Choosing Before the fire then showed the Water Tower. The intended chapter default was not established by this observation. See T-4808 for the separate interruption.

**Acceptance** The departure and actual initial date agree, or the confirmation clearly describes the chapter choice without promising a different date. Preserve date changes for explicit chapter choices. Test both the promised date and the initial state, then recheck the path on a phone.

## Local candidate for PR #3505 · 30 December 2026

The card and Depart prompt now use the destination’s viewing season. A combined local touch-browser check with summer explicitly saved showed 15 July 1871 on both and loaded 1871-07-15 from 1893. An unset preference retains 8 October. This establishes a way to produce that date, without establishing which setting the phone had.

All four local gate parts and the staged mobile and desktop smoke runs passed. Physical iPhone confirmation is still required before production.
