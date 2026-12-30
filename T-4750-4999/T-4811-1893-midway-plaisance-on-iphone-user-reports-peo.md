---
id: T-4811
title: 1893 Midway Plaisance on iPhone — user reports people appear to disappear on approach
state: done
epic: RENDERING
requested_by: owner
seen: true
effort: S
legacy_id: null
parent: null
opened: 2026-12-29
closed: 2026-12-30
pr: 3499
claimed_by: run 12/29/2026, 8:00:03 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-30T07:44:55Z
claimed_run: null
claimed_at: 2026-12-30T02:00:04.925Z
decision: null
decision_answer: null
group: T-4811,T-4812
---

## User observation

The user watching the mirrored iPhone screen reported that people ahead appeared to disappear as the tester walked toward them. The tester has not independently reproduced or isolated this behavior. iPhone Mirroring may affect what is visible. The cause is unknown.

## Environment and route

Chicago 4D on iPhone via iPhone Mirroring, build `dev@ce410a191`.

1. Open **1893 Columbian Exposition**.
2. Select the **Up the Ferris Wheel** trek and start it with **Jump there**.
3. Walk west along the **Midway Plaisance** toward the **Libbey Glass Works**, then continue toward the **German Village gate**. Watch people ahead as the distance closes.

## Expected behavior

People in clear view should remain visible as the tester approaches, until they move out of view or something blocks the sightline.

## Verification

Repeat the route on the iPhone and compare the phone display directly with the mirrored view. Record whether the effect occurs on either display, where along the route it occurs and whether the same person can be followed through the approach. If it cannot be reproduced, document the conditions and result without assigning a cause.
