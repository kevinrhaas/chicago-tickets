---
id: T-4523
title: 1835 CAM-14 — Verify the 1835 camera experience, performance and isolation
state: done
epic: TOWN
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-22
closed: 2026-12-22
pr: 3178
claimed_by: 1835 camera dev integration 12/22/2026, 6:23:12 AM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-22T17:28:44Z
claimed_run: null
claimed_at: 2026-12-22T12:23:13.818Z
decision: null
decision_answer: null
group: T-4519,T-4520,T-4521,T-4522,T-4523
---

Exercise the complete experience in 1835 dev. Compare frame time, draw calls, loading and memory with the switch off and on. Check normal navigation, inspection, saved links, Follow, tours and ride transitions.

**Integration prerequisites** — T-4508, T-4510, T-4511, T-4512, T-4513, T-4514, T-4517, T-4518, T-4516, T-4519, T-4520, T-4521, T-4522, T-4515. Independent work and isolated tests may proceed in parallel.

**Acceptance** — Record hardware, viewport and reproducible results, including desktop and phone. Test the year and production guards with synthetic inputs. Keep existing budgets and baselines intact. Separate software checks from real device evidence.

**Owner boundary** — Opt-in 1835 development only. Keep production and all other years unchanged. Leave 1904 alone until the owner explicitly approves it.

**Released 2026-12-22** (claim of Codex 1835 camera team 12/22/2026, 5:19:15 AM CT): Local 1835 prototype against dev 4aafa0afbf. Focus, ride handoff and guided shots passed logic tests. All six views rendered in the small scene. Full-town SwiftShader measured 9.5 s per frame with the camera off. Still need hardware checks with the camera on, a live ride and tour, and full repository checks. See the owner review package for the patch.
