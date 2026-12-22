---
id: T-4527
title: 1835 CAM-17 — Restore camera control cleanly across rides and interruptions
state: open
epic: TOWN
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-22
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

1835 CAM-17 — Restore camera control cleanly across rides and interruptions.

**Acceptance** — Verify that handing the view to and from an occupied seat, the native ride controls or a temporary interruption keeps the camera on the right subject. Prevent stale framing, stuck focus, duplicate bodies and residual zoom after leaving. Check first person, motion reduction and teardown.

Limit the change to the opt-in 1835 dev camera. Keep production and other years unchanged. T-4524 still requires explicit owner approval.
