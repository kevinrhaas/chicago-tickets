---
id: T-4519
title: 1835 CAM-09 — Hold focus on a person, landmark or object while moving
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

Hold focus to frame an existing person, building or object under inspection. Track it while moving without steering or starting Follow.

**Integration prerequisites** — T-4512, T-4514, T-4515. Independent work and isolated tests may proceed in parallel.

**Acceptance** — Test a passerby and a fixed landmark. Release, losing a target or opening a modal restores control safely. Respect obstruction and preserve normal inspection.

**Owner boundary** — Opt-in 1835 development only. Keep production and all other years unchanged. Leave 1904 alone until the owner explicitly approves it.
