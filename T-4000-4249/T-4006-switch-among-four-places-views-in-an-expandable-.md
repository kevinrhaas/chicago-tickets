---
id: T-4006
title: Switch among four Places views in an expandable Navigator and resume mouse look from the room
state: done
epic: PIPELINE
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-04
closed: 2026-12-04
pr: 2687
claimed_by: Codex Places 12/4/2026, 1:45:44 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-05T03:38:29Z
claimed_run: https://chatgpt.com/c/6b12eff7-2d54-83ea-936b-d2b0021800ec
claimed_at: 2026-12-04T19:45:53.110Z
decision: null
decision_answer: null
---

Switch among four Places views in an expandable Navigator and resume mouse look from the room.

## Acceptance

Open both Wine Store and Aon Lobby from the launcher. Start each visit in Scanned with source credit, including when there is an existing layout. Offer permanent Scanned, Tidied, Emptied and Restored choices. Review or undo a tidiness level without losing walls or finishes. Emptying the view must preserve the arrangement. Restore original furnishings, choose a preset or blank layout, edit placements, then save and reopen a named arrangement.

Support compact and wide Places Navigator layouts with keyboard, controller and touch access. Keep the room visible beside the desktop gallery, and keep the narrow screen scrollable after resizing. Use credited static images of the five public catalog models, a readable fallback when a thumbnail fails, and separate selection and Add to room actions. An exposed room click after Escape resumes mouse look. Object selection, drags, controls, dialogs, unsafe routes and Window or VR mode must retain their input behavior.

Export the current edited arrangement as textured GLB with intended objects, transforms, surfaces and attribution. Test the actual download in an independent loader on both Places. Keep edit-plan download distinct. Cover busy and failure states, persistence, existing input and plan tests, actual desktop and phone-size browser flows, and all project, content, preview and CI gates before dev merge.

## Checkpoint

This work starts from dev f778631543ce042d450d9d2519b2571760a1248b, separately from T-4003/T-4004 and shared Firebase changes. The local branch is steward/t4006-places-navigator-views. An independently recoverable patch and the test scripts are in [the evidence repository](https://github.com/kevinrhaas/chicago-evidence/blob/1b0cb8e28390b1a5515cd76a88445d7495fb5460/evidence/t4006-public-places-navigator/working.patch). SHA-256 is 3eea48226319ce79ecbef13aca7d971092fbc145538927116b8490afe7d1a31c. Desktop Chromium and touch-emulated Chromium entered both public Places and downloaded actual edited GLBs. Blender reopened all four and checked two placements, rotation, removed source objects and embedded images. Wine Store yielded 146 meshes and 145 embedded images. Aon Lobby yielded 85 meshes and 84 embedded images. Input exclusions, full release gates, remote checks and a dev merge remain outstanding.

## Polished candidate and gesture verification

The separate public-viewer patch is recoverable from [evidence commit ee90d9c](https://github.com/kevinrhaas/chicago-evidence/blob/ee90d9cb25f1ea8de8d4b3221cddcb7c79136c41/evidence/t4006-public-places-navigator/working.patch). Its SHA-256 is aee7f9ecc3790e983a6651b4bd36a5423f50b566fd8351a7a330308c9d7c7f31. The four labeled views use line icons and a selected indicator. Both samples have compact, wide and narrow screenshot evidence. The wider desktop gallery measured 700 of 1280 pixels and the phone sheet left the room visible.

Both public samples passed the published-browser regression on desktop Chromium and touch-emulated Chromium. Real mouse and touch gestures selected and dragged a catalog chair without pointer lock. Blender independently reopened each download, matched the moved and rotated chair and checked omissions and embedded textures. Wine Store also passed selected surface texture and tint verification. A failed export module produced a visible error and zero downloads. The editor preserves the layout across views and reloads.

Full headed desktop evidence is outstanding. The full Chromium executable was unable to open its singleton socket in this environment. The separate Cloud browser could not reach the localhost mirror. Firefox timed out before browser automation could connect. The remaining release gates include current-dev integration, the full project checks, content and preview rehearsals and exact-head CI. No application PR or merge has been made on this ticket.

## Dev-aligned launcher and export rehearsal

The existing Navigator branch now rests on dev commit db7786e2e4aff771275680257864e40deb007aca. The [current recovery patch](https://github.com/kevinrhaas/chicago-evidence/blob/e09b2e8c8909ab6bf74e4c53d4d2840973101d4d/evidence/t4006-public-places-navigator/working.patch) reproduces tree ede741d4a7a33da62c4fbbac546f5faabae9f329 on that base. Its SHA-256 is dee22eead88a35bb8aaa263763f32835a526fdf34d85a66d893028c464cc8589.

The canonical publisher produced a 701.77 MB mirror. The content checker accounted for all 3,581 byte-identical and 6,875 transformed files. The project’s dev-preview builder assembled the nested preview locally. Fresh desktop and touch-emulated browser sessions followed each public launcher link under /4d/dev/places/ and completed the editor and export workflow. Independent Blender imports matched two placements with their edited transforms in every GLB, including the selected texture and tint in Wine Store. Both rooms passed controller-fixture activation of the width control, the modal exclusion, Escape then canvas recapture, and a saved chair blocking the entry. The obstructed entry displayed its explanation and kept walking and pointer lock off. No hosted records were written by this rehearsal.

The project partitions and exact-head CI are outstanding. The full headed desktop browser and physical hardware limits in the preceding checkpoint still apply.

## Application branch and project gate results

The public Navigator change is committed on [the application branch](https://github.com/kevinrhaas/chicago/commit/0d5772e9320878c51eb8743e4754a068ebfd6338). Its verified Git tree is `ede741d4a7a33da62c4fbbac546f5faabae9f329`. All four official local partitions passed, with 387, 388, 386 and 386 checks respectively. A separate test index applied the public patch cleanly to dev `79decda39b2a352adbe4a25d1c7f22fa234f9d47`. The exact-head preflight is running. A PR, remote release checks and headed pointer evidence remain outstanding. Emulated touch and the standard Gamepad API fixture have passed. A physical phone, controller and headset have not been exercised. The separate private importer and Visitors release remains held.

Headed Chromium and Blender passed the actual release candidate and the current-dev combination on both rooms. Four more Escape, sidebar and exposed-canvas clicks per room all restored native lock. Two earlier runs timed out at four seconds. [Current-dev witness](https://github.com/kevinrhaas/chicago-evidence/blob/131987d4021fded182c9ae242a96a8f5e164c5cc/evidence/t4006-public-places-navigator/latest-dev-witness.md). [PR #2687](https://github.com/kevinrhaas/chicago/pull/2687) remains draft pending the complete published renderer runs.

[PR #2687](https://github.com/kevinrhaas/chicago/pull/2687) merged to dev at `5dfbebe2af684d6a2b5b4de756c6691dc6a064c1`. The squash commit exactly matches the tested merge tree. All eight standard gate jobs, all 15 desktop renderer stages and the complete mobile renderer passed. [Release receipt with both room and export checks](https://github.com/kevinrhaas/chicago-evidence/blob/main/evidence/t4006-public-places-navigator/dev-release.md).
