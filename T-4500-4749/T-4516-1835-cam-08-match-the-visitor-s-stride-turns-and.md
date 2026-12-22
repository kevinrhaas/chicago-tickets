---
id: T-4516
title: 1835 CAM-08 — Match the visitor’s stride, turns and stops to the walk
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

Drive the visitor pose from actual ground displacement and heading. Reuse existing walking and idle animation, with turns, stops and running speed matched to travel. Coordinate with the existing people animation tickets.

**Integration prerequisites** — T-4511. Independent work and isolated tests may proceed in parallel.

**Acceptance** — Walk, sprint, turn, climb a step and stop at a wall. Check feet, facing, stride and idle in close and side views. Camera-only motion never starts a stride.

**Owner boundary** — Opt-in 1835 development only. Keep production and all other years unchanged. Leave 1904 alone until the owner explicitly approves it.
