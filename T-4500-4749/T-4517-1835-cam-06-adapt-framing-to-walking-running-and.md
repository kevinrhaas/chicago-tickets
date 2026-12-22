---
id: T-4517
title: 1835 CAM-06 — Adapt framing to walking, running and stopping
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

Ease the follow distance, height and field of view with actual speed while respecting manual framing and collision limits.

**Integration prerequisites** — T-4514, T-4516. Independent work and isolated tests may proceed in parallel.

**Acceptance** — Walk, run and stop on a clear 1835 street. Avoid jitter at speed changes and zoom pumping near a wall. Provide a stable reduced-motion experience.

**Owner boundary** — Opt-in 1835 development only. Keep production and all other years unchanged. Leave 1904 alone until the owner explicitly approves it.
