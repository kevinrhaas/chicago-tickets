---
id: T-4021
title: Land boat passengers on a solid deck or dry shore after releasing the helm
state: claimed
epic: META
requested_by: loop
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-05
closed: null
pr: null
claimed_by: run 12/5/2026, 6:16:40 AM CT
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: 2026-12-05T12:16:43.067Z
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
