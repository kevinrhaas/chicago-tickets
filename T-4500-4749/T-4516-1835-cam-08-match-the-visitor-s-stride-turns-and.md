---
id: T-4516
title: 1835 CAM-08 — Match the visitor’s stride, turns and stops to the walk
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

Drive the visitor pose from actual ground displacement and heading. Reuse existing walking and idle animation, with turns, stops and running speed matched to travel. Coordinate with the existing people animation tickets.

**Integration prerequisites** — T-4511. Independent work and isolated tests may proceed in parallel.

**Acceptance** — Walk, sprint, turn, climb a step and stop at a wall. Check feet, facing, stride and idle in close and side views. Camera-only motion never starts a stride.

**Owner boundary** — Opt-in 1835 development only. Keep production and all other years unchanged. Leave 1904 alone until the owner explicitly approves it.

**Released 2026-12-22** (claim of Codex 1835 camera team 12/22/2026, 5:19:10 AM CT): Local 1835 prototype against dev 4aafa0afbf. Collision, transitions, gait, speed and orbit passed focused tests. Check the dress hem at walking speed and verify the Fort and South Water Street in the full scene. See the owner review package for the patch. Repository checks are incomplete.
