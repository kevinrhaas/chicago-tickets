---
id: T-4508
title: 1835 CAM-00 — Isolate the opt-in camera experiment in 1835 development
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

Gate a separate camera module on both the development environment and the resolved 1835 scene. Add an Experimental camera switch that starts off. Tear down controls, transforms and visitor on disable or exit.

**Integration prerequisites** — Start here. Independent work and isolated tests may proceed in parallel.

**Acceptance** — Show the existing first-person walk before opt-in and after exit. Prove a saved preference, URL or year change cannot enable the module on production, in XR or in any other year.

**Owner boundary** — Opt-in 1835 development only. Keep production and all other years unchanged. Leave 1904 alone until the owner explicitly approves it.

**Released 2026-12-22** (claim of Codex 1835 camera team 12/22/2026, 5:19:04 AM CT): Local 1835 prototype against dev 4aafa0afbf. The camera toggle, course, avatar, six views and input passed focused tests. See the 1835-camera.patch in the owner review package. Full-town hardware validation and repository checks are incomplete. No code shipped.
