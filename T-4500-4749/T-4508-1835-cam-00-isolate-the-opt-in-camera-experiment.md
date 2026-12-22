---
id: T-4508
title: 1835 CAM-00 — Isolate the opt-in camera experiment in 1835 development
state: done
epic: TOWN
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-22
closed: 2026-12-22
pr: 3176
claimed_by: 1835 camera dev integration 12/22/2026, 6:23:02 AM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-22T17:28:46Z
claimed_run: null
claimed_at: 2026-12-22T12:23:03.916Z
decision: null
decision_answer: null
group: T-4508,T-4510,T-4511,T-4512,T-4515
---

Gate a separate camera module on both the development environment and the resolved 1835 scene. Add an Experimental camera switch that starts off. Tear down controls, transforms and visitor on disable or exit.

**Integration prerequisites** — Start here. Independent work and isolated tests may proceed in parallel.

**Acceptance** — Show the existing first-person walk before opt-in and after exit. Prove a saved preference, URL or year change cannot enable the module on production, in XR or in any other year.

**Owner boundary** — Opt-in 1835 development only. Keep production and all other years unchanged. Leave 1904 alone until the owner explicitly approves it.

**Released 2026-12-22** (claim of Codex 1835 camera team 12/22/2026, 5:19:04 AM CT): Local 1835 prototype against dev 4aafa0afbf. The camera toggle, course, avatar, six views and input passed focused tests. See the 1835-camera.patch in the owner review package. Full-town hardware validation and repository checks are incomplete. No code shipped.
