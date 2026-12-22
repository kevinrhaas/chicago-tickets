---
id: T-4517
title: 1835 CAM-06 — Adapt framing to walking, running and stopping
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
claimed_at: 2026-12-22T12:23:08.815Z
decision: null
decision_answer: null
group: T-4513,T-4514,T-4516,T-4517,T-4518
---

Ease the follow distance, height and field of view with actual speed while respecting manual framing and collision limits.

**Integration prerequisites** — T-4514, T-4516. Independent work and isolated tests may proceed in parallel.

**Acceptance** — Walk, run and stop on a clear 1835 street. Avoid jitter at speed changes and zoom pumping near a wall. Provide a stable reduced-motion experience.

**Owner boundary** — Opt-in 1835 development only. Keep production and all other years unchanged. Leave 1904 alone until the owner explicitly approves it.

**Released 2026-12-22** (claim of Codex 1835 camera team 12/22/2026, 5:19:10 AM CT): Local 1835 prototype against dev 4aafa0afbf. Collision, transitions, gait, speed and orbit passed focused tests. Check the dress hem at walking speed and verify the Fort and South Water Street in the full scene. See the owner review package for the patch. Repository checks are incomplete.
