---
id: T-4512
title: 1835 CAM-03 — Switch between first person, shoulder, close, elevated and orbit views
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
claimed_at: 2026-12-22T12:23:03.921Z
decision: null
decision_answer: null
group: T-4508,T-4510,T-4511,T-4512,T-4515
---

Offer eye level, shoulder, close chase, standard and elevated follow, and adjustable free orbit around the same walker. Preserve free flight separately.

**Integration prerequisites** — T-4510, T-4511. Independent work and isolated tests may proceed in parallel.

**Acceptance** — Cycle views at rest and in motion. Keep the same visitor location and heading. Return to the normal eye height on exit and show the active view.

**Owner boundary** — Opt-in 1835 development only. Keep production and all other years unchanged. Leave 1904 alone until the owner explicitly approves it.

**Released 2026-12-22** (claim of Codex 1835 camera team 12/22/2026, 5:19:04 AM CT): Local 1835 prototype against dev 4aafa0afbf. The camera toggle, course, avatar, six views and input passed focused tests. See the 1835-camera.patch in the owner review package. Full-town hardware validation and repository checks are incomplete. No code shipped.
