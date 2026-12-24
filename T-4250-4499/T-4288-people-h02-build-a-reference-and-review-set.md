---
id: T-4288
title: People H02 — Build a reference and review set
state: open
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-15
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

## H02 · Build a reference and review set

P0 · Art direction · 4D Chicago people audit, 2026-12-15. [Programme and handoffs](../PEOPLE-REALISM.md)

**Prerequisites** — Independent start. May start in parallel.

**Baseline** — Full detail portraits show hard hair edges, low eye contrast, broad flat materials and angular costume seams. See the paired audit plates. [Audit source](https://github.com/kevinrhaas/chicago/blob/8e370de44b51ba29fb023e813c80a7728e2da08c/chicago/4d/renderers/web/js/human-skin.js#L1791-L1809). Recheck current dev. Reuse [T-3417](https://github.com/kevinrhaas/chicago-tickets/blob/main/T-3250-3499/T-3417-a-paired-still-acceptance-rig-for-people-referen.md).

**Work** — Match lenses, lighting and scale for John, Frances, Mary, a labourer, a settler and a child. Add a 1871 street group. Use dated records for dress and licensed living references for movement.

**Start in** [people_match.mjs](https://github.com/kevinrhaas/chicago/blob/dev/chicago/4d/tools/people_match.mjs).

**Acceptance**

- [ ] Archive front, side, three-quarter, rear, talk and walk views at 1.5, 3 and 10 m with evidence grades. Two reviewers agree on the top visible errors per role.
- [ ] Attach reproducible evidence with build, route or fixture, settings, results and limitations. For visual changes include matched before and after views in motion. Keep lower tiers and existing identities intact.

## First pass · 2026-12-15 · dev 6b51c2c1a9

Reference-review.md and reference-capture.mjs in the Mac handoff cover six role instances and a separate 1871 State Street view. Two software-rendered smoke shots passed, Mary talking at 1.5 m and Isabella walking at 3 m. Remaining work includes 108 stage views, the group check, licensed movement comparisons and two independent reviews.

**Released 2026-12-15** (claim of Codex people audit — shot matrix 12/15/2026, 9:53:12 AM CT): First pass delivered for the Mac handoff. See the findings above and use the supplied Chicago-4D-People bundle. Remaining checks need hardware, visual review or integration. No code changes have shipped.

**Released 2026-12-15** (claim of run 12/15/2026, 10:00:22 AM CT): Mac review on dev 6b51c2c1a9. All 108 staged stills across six roles, six views and three distances were rendered on Apple Metal with a detailed face page resident and verified image hashes. Four 1871 State Street frames, no page errors. Two independent agent reviews agreed on John’s coat bridging the stride, Frances’s hat trim, Mary’s apron ties, Patrick’s vest seams, Charles’s shirt pattern and Isabella’s hairline. See the local People-Mac gallery and Visual-review.md. Keep open for licensed movement references, matched candidate captures and human blind review.

## H02 review · 2026-12-16

H02 uses PR [#1754](https://github.com/kevinrhaas/chicago/pull/1754)’s matched stage. Verified all 108 Metal PNG hashes at 6b51c2c1a9 across six roles, six views and three distances. People-Mac/Reference-review.md grades the references. Visual-review.md records two agent reviews and State Street at 5, 15 and 30 s.

**Remaining work**

Add licensed movement references, a voiced line and matched motion review. Recheck the agreed issues against current dev. The archived walk and talk views are single poses.

[Evidence and tests](https://github.com/kevinrhaas/chicago-evidence/blob/c87c0c31f6daeacd92b8a115425b0f486f95d544/evidence/people-8c-2026-12-16/README.md#h02--t-4288) · [Shared checks](../PEOPLE-REALISM.md#shared-checks)

### Paired visual review · 16 December 2026

The [matched role review](https://github.com/kevinrhaas/chicago-evidence/tree/8c70bab09c7ae38daa2b32065cc8fa6a31b85276/evidence/people-8c-2026-12-16/contact/review/roles.md) covers 18 observations across six actors with 27 pairs from 04a82cd103 and #3015 at 6327117122. John’s coat still bridges the stride. Mary’s bow appears detached. Charles Lee and Isabella lack matching full stride views in this set. The stage pairs do not replace the original three-distance series, licensed movement or independent human assessment.

## H02 Mac check · 2026-12-24

MacBook Pro M5 Max, Metal, Chromium 159, dev 40cb762c6. [Evidence and limits](https://github.com/kevinrhaas/chicago-evidence/tree/10d79283fc5ba4e2a55c8062d9bc0ea47a6401ed/evidence/people-mac-2026-12-24).

Not run here. Nothing left on this ticket is an automated check.

Open: licensed movement references, a voiced line and human review.
