---
id: T-4107
title: Arrival memory over the Bill-class ceiling
state: open
epic: META
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-07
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

Arrival memory over the Bill-class ceiling (Kevin 2026-12-08, low-end PC performance pass).

Measured at spawn on the low-end test PC (Intel UHD 630, Bill-class): 1904 uses 827 of 775 MB, 1835 uses 795 of 750 MB, 1871 uses 1332 of 1275 MB. Spread across GPU buffers and textures; no single big holder in a heap snapshot.

**Acceptance:** each year arrives under its Bill-class memory ceiling on that PC, without dropping people/horses/carriages/wagons (lower resolution instead), and without raising the ceilings.
