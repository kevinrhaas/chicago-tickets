---
id: T-4006
title: Switch among four Places views in an expandable Navigator and resume mouse look from the room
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
claimed_by: Codex Places 12/4/2026, 1:45:44 PM CT
blocked_on: null
needs_bake: false
closed_at: null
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
