---
id: T-4514
title: 1835 CAM-05 — Blend views without losing the visitor or the horizon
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

Blend view position, orientation and field of view using elapsed time. Handle interruptions, yaw wrap and teleports. Give reduced motion a stable instant switch.

**Integration prerequisites** — T-4512, T-4513. Independent work and isolated tests may proceed in parallel.

**Acceptance** — Interrupt a transition, cross the yaw seam and change views under an obstruction. No spin, roll, flash through a wall or lingering zoom on return to first person.

**Owner boundary** — Opt-in 1835 development only. Keep production and all other years unchanged. Leave 1904 alone until the owner explicitly approves it.
