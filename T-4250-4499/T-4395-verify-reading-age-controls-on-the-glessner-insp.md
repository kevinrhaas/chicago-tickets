---
id: T-4395
title: Verify reading age controls on the Glessner Inspect card before and after the alternate text loads
state: done
epic: RENDERING
requested_by: steward
seen: false
effort: S
legacy_id: null
parent: null
opened: 2026-12-16
closed: 2026-12-16
pr: 3017
claimed_by: run 12/16/2026, 12:43:05 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-16T20:27:02Z
claimed_run: People Inspect verification
claimed_at: 2026-12-16T18:43:06.846Z
decision: null
decision_answer: null
---

Verify reading age controls on the Glessner Inspect card before and after the alternate text loads.

## Acceptance

Reproduce the card before and after loading the alternate text for 1904. Both states must keep the full Glessner order and all existing checks for the address, summary, sections, dots, meter and overflow. Accept a single valid reading-age selector immediately after the name. Reject unexpected elements, duplicate controls, invalid selections and wrong placement. Run the published mobile and desktop suite and the full regression gate before integration. No visitor interface changes.
