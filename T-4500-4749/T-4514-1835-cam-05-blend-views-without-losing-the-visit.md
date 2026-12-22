---
id: T-4514
title: 1835 CAM-05 — Blend views without losing the visitor or the horizon
state: claimed
epic: TOWN
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-22
closed: null
pr: null
claimed_by: Codex 1835 camera team 12/22/2026, 5:19:10 AM CT
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: 2026-12-22T11:19:11.649Z
decision: null
decision_answer: null
group: T-4513,T-4514,T-4516,T-4517,T-4518
---

Blend view position, orientation and field of view using elapsed time. Handle interruptions, yaw wrap and teleports. Give reduced motion a stable instant switch.

**Integration prerequisites** — T-4512, T-4513. Independent work and isolated tests may proceed in parallel.

**Acceptance** — Interrupt a transition, cross the yaw seam and change views under an obstruction. No spin, roll, flash through a wall or lingering zoom on return to first person.

**Owner boundary** — Opt-in 1835 development only. Keep production and all other years unchanged. Leave 1904 alone until the owner explicitly approves it.
