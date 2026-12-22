---
id: T-4515
title: 1835 CAM-13 — Expose camera controls and comfort settings on desktop, touch and gamepad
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

Connect keyboard, mouse, touch and standard gamepads to view selection, orbit, zoom, recenter and held focus. Keep camera sensitivity, reduced motion and preferred view scoped to 1835 dev.

**Integration prerequisites** — T-4508, T-4512. Independent work and isolated tests may proceed in parallel.

**Acceptance** — Verify keyboard-only operation, phone controls and gamepad disconnect. Menus retain their controls. Saved settings never opt anyone in, XR keeps head tracking and disabled mode releases input.

**Owner boundary** — Opt-in 1835 development only. Keep production and all other years unchanged. Leave 1904 alone until the owner explicitly approves it.
