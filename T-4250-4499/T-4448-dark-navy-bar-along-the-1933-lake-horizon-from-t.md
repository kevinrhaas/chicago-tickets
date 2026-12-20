---
id: T-4448
title: Dark navy bar along the 1933 lake horizon from the air (Ultra)
state: done
epic: META
requested_by: owner
seen: false
effort: S
legacy_id: null
parent: null
opened: 2026-12-19
closed: 2026-12-19
pr: 3083
claimed_by: run 12/19/2026, 7:32:19 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-20T02:08:59Z
claimed_run: null
claimed_at: 2026-12-20T01:32:20.516Z
decision: null
decision_answer: null
---

Dark navy bar along the 1933 lake horizon from the air (Ultra).

**Acceptance:** (state it before working — the definition of done, never weakened to pass)

## Completion note (PR #3083)

Cause: with Ultra on, the town is drawn into an XR-flagged sRGB frame, but the sky's horizon haze was handed its colour in linear space, so the fog's (95,119,149) drew as (29,47,77): a solid navy strip between the horizon and the far clip over the lake, and a navy stripe over the horizon from higher up. The colour now follows three's own colour-space rule; Ultra on reads the same pixel as Ultra off. Before left, after right:

![144 ft up](https://github.com/kevinrhaas/chicago-evidence/blob/2c336963bf9ba269e481820aa20810453cf64942/evidence/T-4448/desktop-144ft-before-after.jpg?raw=true)

![492 ft up](https://github.com/kevinrhaas/chicago-evidence/blob/2c336963bf9ba269e481820aa20810453cf64942/evidence/T-4448/desktop-492ft-before-after.jpg?raw=true)
