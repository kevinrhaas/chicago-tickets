---
id: T-4012
title: Review and separate private MatterPak geometry in the built-in CPU worker
state: claimed
epic: PIPELINE
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-04
closed: null
pr: null
claimed_by: Codex Places separation 12/4/2026, 5:47:32 PM CT
blocked_on: null
needs_bake: false
closed_at: null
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
