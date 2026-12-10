---
id: T-4021
title: Land boat passengers on a solid deck or dry shore after releasing the helm
state: done
epic: META
requested_by: loop
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-05
closed: 2026-12-06
pr: 2683
claimed_by: run 12/10/2026, 8:44:24 AM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-06T17:36:47Z
claimed_run: https://github.com/kevinrhaas/polecat-platform/actions/runs/48569516481
claimed_at: 2026-12-10T14:44:25.730Z
decision: null
decision_answer: null
---

Land boat passengers on a solid deck or dry shore after releasing the helm.

## FILED ABOVE BAND 9, BECAUSE IT BLOCKS

A follow-up goes to the foot of band 9 unless dev's gate is red on it or the build in hand cannot finish without it (owner, 2026-09-27). This one was placed above band 9 on this reason:

> Draft #2683 content stages 1–2 fail the Hiram landing on phone and desktop. The recovered build places the visitor at the 4 m open-water barrier, outside all real treads.

**Acceptance:** (state it before working — the definition of done, never weakened to pass)

- Reproduce the 1835 Hiram helm sequence at the same bank stand on current dev and the recovered business tree. Record the release, next visual frame and settled frame, wet mask, independent deck identity and sampled height, foot height and retained open-water control.
- After the fix the helm releases, the visitor lands on walkable dry ground or a non-wall deck with finite support at the sampled point, and the settled frame agrees. Open water, empty cells inside a merged stair polygon and wall-only cells cannot qualify as a deck. A solid wharf and a valid climbable tread continue to qualify.
- Preserve the craft motion and wet hull checks, the deferred landing frame in the content smoke, and all rendering/people and performance settings. Run the bounded Hiram sequence with the production change and fixture controls for positive and negative surfaces.

**2026-12-05, focused browser acceptance.** The [desktop failure](https://github.com/kevinrhaas/chicago/actions/runs/47510569228/job/145647901211) and [phone failure](https://github.com/kevinrhaas/chicago/actions/runs/47510569228/job/145647901162) both sailed Hiram 21.5 m, kept her hull in water and announced “Ashore”, but the next-frame water check failed. Exact clean dev 3ea2a97e85 and recovered business tree aaa764541ba0 produced identical desktop readings. Before the next visual step the walker was still on the initial bank; after it both builds left the visitor at E785.211213/N59.873238, with feet on the virtual 4 m water barrier. The only deck polygons containing that point were the merged stair floor and wall bounds, and neither had a surface there.

The production correction requires a non-wall deck with finite height at the actual landing point. The recovered candidate with those two modules replaced sailed the same 21.493 m, released the helm and took the existing “A boat rows you ashore” route. The first and settled visual frames both placed the walker's feet at −0.090806 m, exactly on dry terrain at E790.728698/N94.646568. Open water at the hull and the original hollow stair bounds both failed the deck test; Carpenter South Water Store’s solid wharf passed. All 52 pedestrian-ground fixture checks passed, including a valid tread and a rejected wall. Zero page exceptions in the corrected trial. Original content-smoke conditions, budgets and population are unchanged. Integration and hosted checks remain open. [Measured geometry and release states](../evidence/T-4021/2026-12-05-hiram-ashore.json)

**Reconciled staged tree 756cdc206cdf99c298822f309932cf781faa6b97, 2026-12-05.** All 10,817 files in the canonical gate publication were independently verified (manifest c34a147c063917df3a2c27a507216137bcd23d216c0020ec3f00a9ab24613584, provisional stamp 375e967fb0 at 12:43:02 UTC). With the actual published modules, Hiram sailed 21.493 m and released the visitor onto dry ground E790.728698/N94.646568. Feet and ground measured −0.090806 m on the next and settled frames. Bare water at the hull and the old hollow stair bounds were rejected; Carpenter South Water Store’s solid wharf qualified. The browser recorded zero page exceptions.

The same desktop Full session measured both X-RAY grades on the first and settled 1280×800 frames. The true landing submitted 1,692 driver draws and 1,819,352 triangles. The independently retained original adverse view submitted 8,610 draws and 4,630,134 triangles. The true Sauganash Hotel framing submitted 2,394 draws and 2,702,356 triangles. All met the 8,900-draw limit. The original adverse view still exceeded its 3,870,000 triangle budget by 760,134. At each view, packing preserved every RGBA byte against the unpacked reference, first and settled frames matched, and leaving confidence mode restored the ordinary frame exactly. These are local staged-tree measurements. [Full per-frame evidence, poses and pixel hashes](../evidence/T-4021/2026-12-05-staged-756cdc20-hiram-xray.json)

**Published checkpoint, 2026-12-05.** Draft [#2683](https://github.com/kevinrhaas/chicago/pull/2683) now carries [ad3db9acb64786349711516c63feb6601ee9db33](https://github.com/kevinrhaas/chicago/commit/ad3db9acb64786349711516c63feb6601ee9db33) against dev. Its Git tree is exactly 756cdc206cdf99c298822f309932cf781faa6b97, the tree measured in the preceding focused browser run. All four mandatory local gate parts passed with 390, 391, 390 and 390 steps respectively (1,561 total). The original content-smoke source, including its Hiram movement, wet-hull, next-frame dry shore and helm release checks, is byte-identical to the previous draft head.

The existing staged publication supplies the measured physical landing, the open-water and wharf controls, and the three desktop Full X-RAY views recorded above. It used desktop Chromium software rendering and a provisional build stamp. The [current-head dispatched content run](https://github.com/kevinrhaas/chicago/actions/runs/47532623335) and [ordinary CI gate](https://github.com/kevinrhaas/chicago/actions/runs/47532582173) were still running when this checkpoint was recorded. The [preliminary content run](https://github.com/kevinrhaas/chicago/actions/runs/47532576850) skipped the bake, bundle and smoke jobs. Hosted phone and desktop Ashore outcomes remain pending.

**Hosted Hiram acceptance, ad3db9acb64786349711516c63feb6601ee9db33.** Both stage 1–2 jobs in content run 47532623335 completed successfully. The original assertion “the visitor can take a schooner's helm and bring her back ashore” passed on [mobile 390×780 at 15:16:23 UTC](https://github.com/kevinrhaas/chicago/actions/runs/47532623335/job/145716911003) and [desktop 1280×800 at 15:39:27 UTC](https://github.com/kevinrhaas/chicago/actions/runs/47532623335/job/145716911026) on December 5. The desktop job also passed the original Hiram shore first-frame and settled X-RAY draw-budget assertion at 15:42:20 UTC. These checks used hosted browser viewports. The overall content workflow was still running when the two job logs were verified.

**Landed in #2683, reconciled 2026-12-10.** The production correction shipped inside [#2683](https://github.com/kevinrhaas/chicago/pull/2683) (squash 865dbcc9b9, merged 2026-12-06T17:36:47Z), whose title names T-3989..T-3992 and T-4022 but not this ticket, so `ticket.mjs landed` could not see it. On current dev 79d72f05c8: `renderers/web/js/deck-surface.js` exports `hasLandingDeck` (a non-wall deck with a finite sampled height at the point), `main.js` imports it and admits a landing only through it, and `node tools/test_pedestrian_ground.mjs --check` passes 52 of 52 (solid wharf and sampled tread accepted; void inside merged stair bounds, wall-only deck and open water refused). The content smoke's helm assertion ("the visitor can take a schooner's helm and bring her back ashore") is still in `tools/smoke_renderer.mjs`; the hosted 390×780 and 1280×800 stage 1–2 passes recorded above were on ad3db9acb6, the tree #2683 merged. No code change was needed; closed on #2683.
