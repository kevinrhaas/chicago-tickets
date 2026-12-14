---
id: T-4191
title: Interiors: daylight that reads indoors: light falling off from the windows, dark corners and contact shadows, visible sun patches, a darker key
state: done
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-13
closed: 2026-12-14
pr: 2924
claimed_by: interiors-thread 12/13/2026, 9:56:02 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-14T15:15:42Z
claimed_run: null
claimed_at: 2026-12-14T03:56:03.583Z
decision: null
decision_answer: null
---

Interiors: daylight that reads indoors: light falling off from the windows, dark corners and contact shadows, visible sun patches, a darker key.

Requested by the owner on 2026-12-14 (thread "Plan interiors for every 1871 Chicago building"): he picked daylight indoors as the next interiors step, after the critic scored the Lake Street block's rooms about 3.6 of 10 with lighting the weakest axis (about 3). The rooms read evenly lit and flat: pale walls the same brightness from the window to the back of the room, no darkening where floor meets wall or under furniture, no sun patch seen at the critic hour.

**After:** T-4072 (probe grid, lamps, reflection probes; done, PR 2792) and T-4071 (sun patches). Builds on light.mjs, lit.mjs and daylight.mjs; does not touch the shop furnishing or the districts census (T-4083, T-4098, PR 2920) or the landmark rooms (T-4086 to T-4093), which another thread is working.

The integrating-sphere bounce in light.mjs lights a room the same everywhere, so daylight does not fall off with depth from the windows. Give the window light a direction and a falloff, dim the uniform part, darken corners and contact with the floor, let the sun patches read at the anchors, and meter to a darker key so the windows glow and the back of a deep shop goes dim, as period interior photographs show.

**Acceptance:** (state it before working — the definition of done, never weakened to pass)
- At the Lake Street slice anchors (sales_from_door, back_store), the back third of the room reads at least one stop darker than the floor beside the front windows, measured from the signoff frames.
- Wall-floor joins and the floor under counters and tables are visibly darker than open floor in the same frames.
- No clipped blacks or blown windows at the critic anchors (T-4072's own acceptance still holds).
- An independent critic pass scores interior lighting above 3 on the slice; the frames go with the PR.
- The memory and frame-time gates pass at their current ceilings; no ceiling is raised.
