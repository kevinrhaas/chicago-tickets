---
id: T-3864
title: Natural facial hair and smooth eyelid geometry
state: done
epic: RENDERING
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-11-29
closed: 2026-11-30
pr: 2495
claimed_by: interactive facial-hair and eyelid refinement 11/29/2026, 9:55:54 AM CT
blocked_on: null
needs_bake: false
closed_at: 2026-11-30T15:16:27Z
claimed_run: null
claimed_at: 2026-11-29T15:55:56.445Z
decision: null
decision_answer: null
---

Natural facial hair and smooth eyelid geometry.

**Acceptance:** (state it before working — the definition of done, never weakened to pass)


## Owner scope and acceptance

The owner accepts that the moustaches improved but reports a bulging/irregular viewer-left half on McKinlock and Charles, with the viewer-right half a useful guide. The owner then explicitly asks: "Improve your whole mustache facial hair approach so everyone looks good and their facial hair is more symmetrical with some variation but make everyone with facial hair much better". They also authorize smoothing the remaining close-up eyelid geometry. This follows merged T-3860/T-3861 / PR #2478; earlier completed work is not reopened or represented as unmerged.

- Improve the shared approach across photographed moustaches/beards/sideburns and procedural facial-hair styles. Use anatomical alignment and smooth, balanced coarse contours, retaining bounded per-person natural variation, original reference identities, declared styles and hair colours. Preserve clean-shaven faces and avoid duplicate hair layers.
- Review both known offenders from the front and profiles, plus a collection spanning dense/light/grey moustaches, beards, sideburns and owner references. Retain original source files and truthful portrait/owner-model/stand-in labels; record reconstructed balance/detail rather than claiming perfect historical symmetry.
- Correct the angular/collapsing native eyelid shape visible in close-up open/intermediate/closed blinks, across varied heads. Keep a single ocular pair, preserve eye closure and original identity/head-fit records.
- Maintain the Light floor and bounded photo-page residency. Price and record any near-level geometry/buffer change before rollout; no unmeasured hardware-FPS claims.
- Meaningful source regression checks, original complete native gate, actual-app front/profile/blink review, required combined CI and desktop/mobile published checks before dev merge. Deploy only to dev, verify live images and source/asset identity.
