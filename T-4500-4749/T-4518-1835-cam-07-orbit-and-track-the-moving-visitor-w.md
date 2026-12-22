---
id: T-4518
title: 1835 CAM-07 — Orbit and track the moving visitor with manual override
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

Add a user-started tracking orbit and front, side and elevated framing. A manual look takes control immediately.

**Integration prerequisites** — T-4514, T-4515. Independent work and isolated tests may proceed in parallel.

**Acceptance** — Orbit a moving visitor on South Water Street, take over, pause and recenter. Movement continues on course. No automatic sweep with reduced motion.

**Owner boundary** — Opt-in 1835 development only. Keep production and all other years unchanged. Leave 1904 alone until the owner explicitly approves it.

**Released 2026-12-22** (claim of Codex 1835 camera team 12/22/2026, 5:19:10 AM CT): Local 1835 prototype against dev 4aafa0afbf. Collision, transitions, gait, speed and orbit passed focused tests. Check the dress hem at walking speed and verify the Fort and South Water Street in the full scene. See the owner review package for the patch. Repository checks are incomplete.
