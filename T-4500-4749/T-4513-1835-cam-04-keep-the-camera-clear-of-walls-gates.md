---
id: T-4513
title: 1835 CAM-04 — Keep the camera clear of walls, gates, people and terrain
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

Test the volume between the subject and the desired camera against solid geometry and the ground. Pull in immediately when blocked and ease out once clear.

**Integration prerequisites** — T-4512. Independent work and isolated tests may proceed in parallel.

**Acceptance** — Exercise a wall, Fort Dearborn gate, moving person, tree and riverbank. Avoid views through solids and inside heads. Handle tight spaces with a safe close view without moving the walker.

**Owner boundary** — Opt-in 1835 development only. Keep production and all other years unchanged. Leave 1904 alone until the owner explicitly approves it.

**Released 2026-12-22** (claim of Codex 1835 camera team 12/22/2026, 5:19:10 AM CT): Local 1835 prototype against dev 4aafa0afbf. Collision, transitions, gait, speed and orbit passed focused tests. Check the dress hem at walking speed and verify the Fort and South Water Street in the full scene. See the owner review package for the patch. Repository checks are incomplete.
