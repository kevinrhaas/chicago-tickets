---
id: T-4107
title: Arrival memory over the Bill-class ceiling
state: done
epic: META
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-07
closed: 2026-12-11
pr: 2839
claimed_by: low-end PC memory thread 12/11/2026, 3:02:27 AM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-11T13:41:30Z
claimed_run: null
claimed_at: 2026-12-11T09:02:28.903Z
decision: null
decision_answer: null
---

Arrival memory over the Bill-class ceiling (Kevin 2026-12-08, low-end PC performance pass).

Measured at spawn on the low-end test PC (Intel UHD 630, Bill-class): 1904 uses 827 of 775 MB, 1835 uses 795 of 750 MB, 1871 uses 1332 of 1275 MB. Spread across GPU buffers and textures; no single big holder in a heap snapshot.

**Acceptance:** each year arrives under its Bill-class memory ceiling on that PC, without dropping people/horses/carriages/wagons (lower resolution instead), and without raising the ceilings.

## Load time and freezes folded in (owner, 2026-12-11)

Kevin, 2026-12-11 ("Yes" to folding them here rather than filing a new ticket): the low-end PC's 1871 load and its freezes belong to this ticket.

- The final dev re-test on the Bill-class PC (2026-12-11 ~06:30 UTC, dev e55449a5f plus PR 2829) loaded 1871 in 165-168 s (64-bit Edge 2.51 GB peak, 32-bit Chrome 3.3-3.4 GB virtual) and 1904 in 112-119 s. 1871 loaded in about half that time at the 2026-11-30 release check.
- Two freezes of about 5 s each during the 1871 load, and the Great Fire jaunt runs near the memory limit.
- Released CPU arrays wait for collection; streaming the building upload in pieces would lower the load peak.

**Acceptance (added):** on that PC, 1871 loads well under its 2026-11-30 time again or the remaining time is accounted for stage by stage, with no single main-thread freeze over 2 s, and the Great Fire jaunt runs under the 1871 ceiling. The original acceptance above still holds.
