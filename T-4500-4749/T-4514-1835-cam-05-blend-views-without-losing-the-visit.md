---
id: T-4514
title: 1835 CAM-05 — Blend views without losing the visitor or the horizon
state: done
epic: TOWN
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-22
closed: 2026-12-22
pr: 3177
claimed_by: 1835 camera dev integration 12/22/2026, 6:23:07 AM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-22T17:28:46Z
claimed_run: null
claimed_at: 2026-12-22T12:23:08.812Z
decision: null
decision_answer: null
group: T-4513,T-4514,T-4516,T-4517,T-4518
---

Blend view position, orientation and field of view using elapsed time. Handle interruptions, yaw wrap and teleports. Give reduced motion a stable instant switch.

**Integration prerequisites** — T-4512, T-4513. Independent work and isolated tests may proceed in parallel.

**Acceptance** — Interrupt a transition, cross the yaw seam and change views under an obstruction. No spin, roll, flash through a wall or lingering zoom on return to first person.

**Owner boundary** — Opt-in 1835 development only. Keep production and all other years unchanged. Leave 1904 alone until the owner explicitly approves it.

**Released 2026-12-22** (claim of Codex 1835 camera team 12/22/2026, 5:19:10 AM CT): Local 1835 prototype against dev 4aafa0afbf. Collision, transitions, gait, speed and orbit passed focused tests. Check the dress hem at walking speed and verify the Fort and South Water Street in the full scene. See the owner review package for the patch. Repository checks are incomplete.
