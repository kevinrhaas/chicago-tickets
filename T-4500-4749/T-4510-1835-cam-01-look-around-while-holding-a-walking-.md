---
id: T-4510
title: 1835 CAM-01 — Look around while holding a walking course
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

Keep the walker authoritative for position, collisions and course. Separate look yaw and pitch from walking intent. Keep map position, travel and Follow tied to the visitor.

**Integration prerequisites** — T-4508. Independent work and isolated tests may proceed in parallel.

**Acceptance** — Hold forward, orbit 180 degrees and recenter. The walker continues straight without reversing or doubling speed. Starting a fresh movement is predictable. Ordinary first person retains its controls.

**Owner boundary** — Opt-in 1835 development only. Keep production and all other years unchanged. Leave 1904 alone until the owner explicitly approves it.
