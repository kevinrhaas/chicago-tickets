---
id: T-4012
title: Review and separate private MatterPak geometry in the built-in CPU worker
state: done
epic: PIPELINE
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-04
closed: 2026-12-06
pr: 2693
claimed_by: Codex Places separation 12/4/2026, 5:47:32 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-06T17:21:29Z
claimed_run: https://chatgpt.com/c/6b12eff7-2d54-83ea-936b-d2b0021800ec
claimed_at: 2026-12-04T23:47:38.713Z
decision: null
decision_answer: null
---

Review and separate private MatterPak geometry in the built-in CPU worker.

**Acceptance.** An invited owner can review conservative server-generated geometry proposals, inspect highlighted boundaries, split or combine source faces, name pieces and explicitly approve a reversible revision. Applying it privately saves the textured shell, pieces and original placement for Scanned, Tidied, Emptied and Restored. The original and its rights evidence stay intact. Verify owner isolation, stale plans, protected and fused geometry, cancellation, failure atomicity, repeatability and independent Blender readback. Hosted rollout requires dev isolation.

The built-in CPU worker, starter API, launcher review, synthetic fixture and rights-cleared Wine Store excerpt completed local and emulator acceptance. The latest [recoverable implementation](https://github.com/kevinrhaas/chicago-evidence/blob/b46cf4df91378289aba1065976b8ad0e3219b89c/evidence/t4012-places-followup/working-93508a698609.patch) is based on private-import head `46a71cc934`. The [verification receipt](https://github.com/kevinrhaas/chicago-evidence/blob/8bf07022e3cd10f76bc1acea39a607a01eecd969/evidence/t4012-places-followup/local-geometry-receipt.md) covers the 96-face detached component, 2,309-face shell, exact source JPEGs and restored alignment. The application PR awaits the project gates.

The full project gate identified the previous pre-upload test fixture count. The newly added wall and fused shelf add four vertices and three triangles. The [corrected application and test patch](https://github.com/kevinrhaas/chicago-evidence/blob/3cd5ba5a4eb5b585a8630cc30e07b51bd7b1e3f4/evidence/t4012-places-followup/working-83b3bc128e64.patch) reproduces tree `955cdbb650345da712cd2f28e9a8526059ad41e2`. The Places routes, permission and walking-grid test passed with the corrected exact counts. The full project verdict is pending.

The [application commit](https://github.com/kevinrhaas/chicago/commit/2ac967557d992bb0eca9d1ace21bdd480d297bc8) is durable on `steward/t4012-private-geometry-review`, based on private importer `46a71cc934`. Its four corrected local project partitions passed 387, 388, 386 and 386 checks respectively. The [separation-only diff](https://github.com/kevinrhaas/chicago/compare/46a71cc9345d46dde665cf037048b5a9f7947660...2ac967557d992bb0eca9d1ace21bdd480d297bc8) preserves the private importer as its dependency. The full pre-PR preflight is running. Hosted rollout remains held.

The existing #2693 branch was synchronized with dev `0778f211` and the verified importer `4dcd3a4c`. Its new [commit](https://github.com/kevinrhaas/chicago/commit/ec8c86c2885feb54e77ab9d029c4d55f898ac02e) preserves the three histories and clears the direct dev conflict. The local four-part gate, actual launcher, owner isolation, CPU/Blender and headed room checks passed. All eight GitHub gate parts passed. Five 1871 historical memory jobs failed on both this draft and a separate control on unchanged dev. The PR stays draft and hosted uploads remain disabled. [Measurements and release gates](https://github.com/kevinrhaas/chicago-evidence/blob/2b7ad1ef48cefc46e6ea2d34ba293311243fc4fd/evidence/t4012-places-followup/synced-separation-ec8c86c2.md).

## Completion note (2026-12-06, PR #2693)

Merged to dev at 044aac149 on Kevin's call (2026-12-06) to ship with hosted uploads off. After #2691 landed, the branch was re-laid on dev so it carries only the T-4012 files: the geometry review panel, the CPU worker's separation step and their tests. CI gate 8/8 green on 4520d6801. No pictures: this draws nothing new on the public site, since the geometry review opens only inside the private importer, which stays switched off. The 1871 still-frame memory reds seen on this branch also fail on unchanged dev and main (T-4009/T-4010).
