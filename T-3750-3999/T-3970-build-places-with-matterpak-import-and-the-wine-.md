---
id: T-3970
title: Build Places with MatterPak import and the Wine Store walkthrough
state: open
epic: META
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-02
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

Build Places with MatterPak import and the Wine Store walkthrough.

**Acceptance:** A repeatable Blender import turns the Wine Store MatterPak into a textured GLB and a place record with a valid walkable entry. The Places launcher opens the Wine Store at its own route, sharing the existing login, account settings, and walking controls. Verify desktop and phone behavior and record what the importer preserved. Source rights for a public copy of the sample must be documented before deployment. Keep the conversion callable as a local process or cloud job.

## Private pilot verification

The official Wine Store sample imported into an editable Blender scene and an original-texture GLB. The mesh has 486,545 triangles and all 62 original 2K color maps verified by SHA-256. The two walkthrough versions have 2K KTX2 maps and smaller JPEG maps. Chromium desktop and phone emulation passed the Places route, walking, shared Settings and preview sign-out.

The private `Wine_Store_Places_Pilot.zip` includes the runnable walkthrough and the code patch against dev `1fd4ad2aa`. The full gate needs the historical asset and source trees omitted from the local checkout. Run it in a complete checkout before opening the code PR. The sample still needs a source permission record for public deployment.

**Released 2026-12-02** after preserving the working pilot and code patch for the next run.
