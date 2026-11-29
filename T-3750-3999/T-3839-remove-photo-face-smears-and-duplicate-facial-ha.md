---
id: T-3839
title: Remove photo-face smears and duplicate facial hair
state: done
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-11-28
closed: 2026-11-28
pr: 2453
claimed_by: Codex photo-face quality 11/28/2026, 2:54:53 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-11-29T01:58:44Z
claimed_run: null
claimed_at: 2026-11-28T20:54:54.456Z
decision: null
decision_answer: null
group: T-3836,T-3839,T-3847,T-3848
---

Remove photo-face smears and duplicate facial hair.

**Acceptance:** (state it before working — the definition of done, never weakened to pass)


**Owner review, 28 November 2026:** John Glessner's side face is washed out and smudged;
Martha Williamson shows the same; August Billings has misplaced facial hair; Marie Otis
has a face/skin colour boundary. "No one's face should have those kinds of artifacts or
problems" and "tune the skin color to the face color as long as you can keep the skin
colored correctly". Keep the active T-3836 eye work.

**Acceptance (before implementation):**

- Fix the shared photo/skin blending and unsupported profile projection, preserving
  each source's facial features, original source file, head fit and identity mapping.
- Carry a calibrated complexion consistently across face, temples, ears, neck and hands.
  Colour references retain their measured hue; monochrome sources use the existing
  reconstructed complexion, with scan illumination/grain separated from skin albedo.
- Prevent duplicate or misplaced default facial hair while retaining visitor choices.
- Inspect actual-app front, oblique and profile views of the four reported people,
  plus generic adults/children and Light/Balanced/Full; report any visible limits.
- Retain the existing texture residency ceiling and bounded hair tiers, with no
  claim that software stills establish physical-GPU crowd FPS.
- Run meaningful source/blending/hair regressions, the complete original native gate
  before a source commit, and published desktop/mobile checks before a dev merge.

## Owner review — nose shadows, 28 November 2026

The owner identified the smudged dark marks under Martha Williamson’s nose in the actual app capture. Source inspection shows that preserving circular patches around nasal landmarks 98, 327 and 2 retained scan-cast shadows as extra dark nostril/philtrum dots. Remove that preservation, keep the original photograph/head landmarks/shape, add a regression against dark landmark dots, and verify the corrected nose in the actual app before dev merge. This extends the existing shared face-artifact scope; no additional ticket.

## Owner visual benchmark — 28 November 2026

The owner identifies the current Sarah Grey app render as the best technique/appearance seen and wants that quality to guide the rest. Sarah retains her existing full-head photographic skin; Martha Williamson uses the newer atlas and an older monochrome source. Both are photographed references, but their coverage, resolution and cleanup differ. Preserve the approved Grey mapping and compare atlas results against that benchmark; do not claim equal photographic fidelity or manufacture detail missing from archival sources. The owner’s latest John screenshot matches the retired black-smear candidate; the current native render uses the reviewed white-moustache silhouette. Continue the shared blending/eye scope and complete release qualification before dev merge.
