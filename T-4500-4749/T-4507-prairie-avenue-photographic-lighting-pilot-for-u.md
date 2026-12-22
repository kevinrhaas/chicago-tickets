---
id: T-4507
title: Prairie Avenue photographic lighting pilot for Ultra at street level
state: claimed
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-22
closed: null
pr: null
claimed_by: run 12/22/2026, 2:49:11 PM CT
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: 2026-12-22T20:49:12.865Z
decision: null
decision_answer: null
---

Prairie Avenue photographic lighting pilot for Ultra at street level.

**Acceptance:** In the 1904 walkthrough, use Ultra to improve close-up sun shadows and glazing on Prairie Avenue while preserving the distant shadow coverage. Compare Glessner and Kimball from street level with the effects off and on. Reuse the existing occlusion pass. Apply the same granite colour in photo review and at street level. Keep the other detail levels, source records, meshes and confidence controls intact. Verify desktop and phone fallback and report software rendering limits.

**Released 2026-12-22** (claim of run 12/22/2026, 5:14:09 AM CT): The 1904 Ultra pilot is implemented locally on steward/prairie-photographic-light against 4aafa0afbf. The owner has the patch and comparison in the private Prairie Avenue study. Check part 1/4 passed all 472 steps and stage 14 passed all 150 checks per viewport when run separately. Integration remains open for the remaining checks and hardware review. No Chicago PR or production release.

## Verification on 2026-12-22

All four repository check batches passed on the pilot based on 4aafa0afbf, with 472, 472, 472 and 471 steps respectively. Seven checks passed on isolated reruns. Between parts two and three, regenerated the source coverage count to include the new lighting interpretation. No change to the renderer between batches. Use Node 22 for character tests and make Shapely available to isolated Python. Stage 14 passed separately at 1280 × 800 and emulated 390 × 780, 150 checks each. These runs covered scene entry. Some remote assets and a narration index were unavailable during the separate street comparison.

Prepared 14-file patches for 4aafa0afbf, b68fbe2409 and 7f6302e8bd. All apply to their named bases. The newer bases passed the two report checks, 10 Ultra tests, 2,520 scene and setting combinations per revision and the isolated rendering tests. On Chromium SwiftShader all 14 outbound model frames matched across revisions and all 12 return frames matched the outgoing frames within each run. A fixed receiver matched the old shadows at offsets of 28 m and 32 m. All 17 close shadow targets were disposed. These are controlled tests. The full repository and entry results apply to the original base only.

Before merge, verify the complete street in motion on a real GPU with all the assets available. Review shadow shimmer and edge reflections, compare median and p95 frame times and memory with earlier Ultra at matched poses, and rerun the integration checks on the target revision. The four original desktop views cost 58–71 extra draw calls per frame. No other scene is enabled. T-4532 defines common controls, measurements and independent rollback. T-4536, T-4537 and T-4538 cover the remaining six scenes.

**Released 2026-12-22** (claim of run 12/22/2026, 11:44:45 AM CT): All four batches passed on the original pilot base. The owner has the comparison and patch for 7f6302e8bd. Real GPU review, target-branch checks and integration remain open. No Chicago PR or production release.

## Local Mac hardware test

The owner can download the [Mac walkthrough kit](https://chicago-lighting-study-1835-1904.zesty-hill-9712.chatgpt.site/prairie/checks/#mac) in the private lighting study. The ZIP includes the source patch for kevinrhaas/chicago at `7f6302e8bd6590b93094bf7aaf2fa7d7c8340015`. It does not modify the published preview. The local session can run the test without a Chicago checkout.

In the unzipped Prairie-Mac-GPU folder on a Mac with Node 22 or later and Chrome installed, run `npm ci --ignore-scripts --no-audit --no-fund`, then `node test.cjs` and `node walk.cjs`. Keep Chrome visible. It validates hardware WebGL, the dev build and module contents, both house models, camera coordinates, resolution and the lighting state. The four timed passes run original, pilot, pilot, original. The capture phase writes matched stills and a canvas-only pilot video. The results remain on that Mac. Read README.md before interpreting frame intervals or resource counts. A dev revision mismatch requires revalidation.

Log hardware identity, frame intervals, draw calls, resource counts, reported problems, visual review and a decision on any regression here. Run the target branch integration checks before merge. The cloud rehearsal reported SwiftShader, so no Mac performance evidence has been recorded here yet. Keep T-4532 and the remaining scenes off pending pilot review.

**Released 2026-12-22** (claim of run 12/22/2026, 2:27:12 PM CT): Mac test kit is ready for the owner’s local session. Confirm hardware results, visual review and target-branch checks before integration. No production or other-year changes.
