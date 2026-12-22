---
id: T-4524
title: 1835 CAM-15 — Hold cross-year camera rollout for explicit owner approval
state: blocked-owner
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
blocked_on: Explicit owner approval naming a destination year after the 1835 review. Leave 1904 untouched until the owner explicitly approves 1904.
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: null
decision: null
decision_answer: null
---

Keep rollout blocked pending an explicit decision after reviewing the 1835 evidence. Record the approved year, scope and rollback plan before implementation. Approval for one year never authorizes another.

**Integration prerequisites** — T-4523. Explicit owner approval required.

**Acceptance** — No implementation or activation while blocked. A passing test, ticket merge or elapsed time never constitutes approval. Require explicit approval naming 1904 before any change to it.

**Owner boundary** — Opt-in 1835 development only. Keep production and all other years unchanged. Leave 1904 alone until the owner explicitly approves it.
