---
id: T-4823
title: 1835 renderer smoke — verify separate wood openings and hewn-log wall finishes in the material checks
state: done
epic: RENDERING
requested_by: owner
seen: true
effort: S
legacy_id: null
parent: null
opened: 2026-12-29
closed: 2026-12-30
pr: 3498
claimed_by: run 12/29/2026, 10:15:11 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-30T06:49:56Z
claimed_run: null
claimed_at: 2026-12-30T04:15:12.920Z
decision: null
decision_answer: null
---

1835 renderer smoke — verify separate wood openings and hewn-log wall finishes in the material checks.

## Reproduction and evidence

Part 8 of the published 1835 renderer smoke expected 10 material groups, including seven mapped groups. It also expected nine opaque groups beside one translucent lighthouse group. On c7f27bfcc, Chrome reported 12 groups with eight mapped and 11 opaque. Both failures reproduced without the phone changes. No active matching ticket was found.

On ce410a191 the hewn-log material covered 117 owners. On c7f27bfcc there are 110 with the early wall splash treatment and seven without it. Plain opaque still has 763 owners. A separate wood opening treatment has 501 owners. Night windows carry the glass opening treatment and clapboards carry the splash treatment. The only translucent group still belongs to chicago_lighthouse_1832 at opacity 0.18. These are observed counts for comparison, not quotas for the number of buildings.

## Acceptance

Test-only change. Match exactly the twelve material identities, including the separate wood opening finish and the two hewn-log finishes. Require eight mapped groups and the same 11 opaque groups beside the one unmapped lighthouse glass group. Preserve the existing material, ownership, transparency and roughness checks. Reject missing, duplicated, substituted or wrongly mapped groups in regression tests. Verify part 8 on mobile and desktop with the published renderer, with no change to the app or to the gate limits.
