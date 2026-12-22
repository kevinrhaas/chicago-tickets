---
id: T-4511
title: 1835 CAM-02 — Show the customized visitor on foot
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

Use the T-3644 visitor and 1835 wardrobe for an on-foot figure. Reuse the existing people layer and preserve the visitor’s identity across camera changes.

**Integration prerequisites** — T-4508. Independent work and isolated tests may proceed in parallel.

**Acceptance** — Show the selected body and outfit from front and back. Hide the figure in first person and when mounted. Never duplicate it, let it obstruct inspection, or collide with itself.

**Owner boundary** — Opt-in 1835 development only. Keep production and all other years unchanged. Leave 1904 alone until the owner explicitly approves it.

**Released 2026-12-22** (claim of Codex 1835 camera team 12/22/2026, 5:19:04 AM CT): Local 1835 prototype against dev 4aafa0afbf. The camera toggle, course, avatar, six views and input passed focused tests. See the 1835-camera.patch in the owner review package. Full-town hardware validation and repository checks are incomplete. No code shipped.
