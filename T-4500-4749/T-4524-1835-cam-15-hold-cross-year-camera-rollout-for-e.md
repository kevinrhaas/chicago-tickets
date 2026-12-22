---
id: T-4524
title: 1835 CAM-15 — Hold cross-year camera rollout for explicit owner approval
state: done
epic: TOWN
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-22
closed: 2026-12-22
pr: 3183
claimed_by: Codex camera team 12/22/2026, 2:25:32 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-22T22:06:34Z
claimed_run: null
claimed_at: 2026-12-22T20:25:33.577Z
decision: null
decision_answer: null
group: T-4524,T-4539,T-4540,T-4541,T-4542
---

Keep rollout blocked pending an explicit decision after reviewing the 1835 evidence. Record the approved year, scope and rollback plan before implementation. Approval for one year never authorizes another.

**Integration prerequisites** — T-4523. Explicit owner approval required.

**Acceptance** — No implementation or activation while blocked. A passing test, ticket merge or elapsed time never constitutes approval. Require explicit approval naming 1904 before any change to it.

**Owner boundary** — Opt-in 1835 development only. Keep production and all other years unchanged. Leave 1904 alone until the owner explicitly approves it.

## Owner decision, 2026-12-22

The owner has now directed rollout to “all other years” and a merge to dev when green. This replaces the prior hold for every currently supported year, including 1904. Approved destinations on dev are 1812, 1835, 1871, the 1880 door, 1893 including downtown, 1904 and 1933. Keep production, alternate datasets, and unknown scenes excluded. Preserve the ordinary walk at entry. Verify each supported year, including its visitor wardrobe, a change of view and return to walking. Roll back by disabling the dev entry points or reverting this integration PR on dev while preserving existing profiles and controls.
