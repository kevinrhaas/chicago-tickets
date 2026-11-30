---
id: T-3881
title: Moderate photographic skin mottling and join face to neck tone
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
claimed_by: interactive photographic skin continuity 11/29/2026, 2:10:09 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-11-30T15:16:27Z
claimed_run: null
claimed_at: 2026-11-29T20:10:10.665Z
decision: null
decision_answer: null
---

Moderate photographic skin mottling and join face to neck tone.

**Acceptance:** (state it before working — the definition of done, never weakened to pass)

## Owner report and acceptance

The owner supplied an actual app view of Arthur George Parker and reports: "his face is mottled heavily and his [neck] is a different color and less mottled ... moderate the mottling and or change the neck and body to match". This extends the ongoing facial-hair review; T-3864 / PR #2495 remains separate and is already undergoing final combined-candidate qualification.

- Reproduce Arthur's actual appearance and trace the assigned face. His current reference is the fictional library face `ref_european_02_03`, not a verified portrait of Arthur. Preserve this distinction, his head fit, age, eyes, brows, lips and facial expression.
- Moderate exaggerated skin-only mottling using the same face's measured skin colours. Keep believable fine variation, preserve facial features and facial hair, and match the face margins, neck and other exposed skin to one complexion. Do not infer ancestry or change population assignments to conceal the rendering issue.
- Apply a shared correction to affected library references rather than a special Arthur-only repaint. Preserve actual historical/owner reference detail and all original source files; any skin-display calibration is reconstructed and recorded as such.
- Keep original texture dimensions, page residency, Light limits and geometry. Prefer offline calibration with no additional per-frame work.
- Review actual native-app Arthur front/oblique/neck views and varied library/control faces at desktop and phone sizes, compare before/after under the same lighting, run meaningful preservation regressions and the original full native/release gates, and verify the dev build before claiming deployment.
