---
id: T-4517
title: 1835 CAM-06 — Adapt framing to walking, running and stopping
state: claimed
epic: TOWN
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-22
closed: null
pr: null
claimed_by: Codex 1835 camera team 12/22/2026, 5:19:10 AM CT
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: 2026-12-22T11:19:11.650Z
decision: null
decision_answer: null
group: T-4513,T-4514,T-4516,T-4517,T-4518
---

Ease the follow distance, height and field of view with actual speed while respecting manual framing and collision limits.

**Integration prerequisites** — T-4514, T-4516. Independent work and isolated tests may proceed in parallel.

**Acceptance** — Walk, run and stop on a clear 1835 street. Avoid jitter at speed changes and zoom pumping near a wall. Provide a stable reduced-motion experience.

**Owner boundary** — Opt-in 1835 development only. Keep production and all other years unchanged. Leave 1904 alone until the owner explicitly approves it.
