---
id: T-3855
title: Cloud play frame rate: the town skips the view-occlusion filter on the cloud machine and the stream is encoded as a game (steady 60, constant bitrate that follows the line)
state: claimed
epic: META
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-11-28
closed: null
pr: null
claimed_by: run 11/28/2026, 6:24:41 PM CT
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: 2026-11-29T00:24:42.546Z
decision: null
decision_answer: null
---

Cloud play frame rate: the town skips the view-occlusion filter on the cloud machine and the stream is encoded as a game (steady 60, constant bitrate that follows the line).

**Acceptance:** (state it before working — the definition of done, never weakened to pass)

**Acceptance:** (a) Measured on the L4 machine (tools/stream/diagnose.sh, the stream tab in front): the town's own frame rate while turning, before and after. (b) The town leaves out the view-occlusion filter when opened with `?cloud=1`, which the machine adds; `?viewocclude=1` still forces it. (c) The stream is locked to Turbo (every frame encoded) and constant bitrate with congestion control, 12 Mbps to start, range 2-40 Mbps, 60 fps. (d) Desktop and phone play unchanged.

Owner, 2026-11-28: "overall the cloud streaming works but its still very jumpy, the frame rate is so low, anything you can to to optimize that, like compression on the way out and in?"

Measured 2026-11-29 on stream-mx10u1op-9296 (g2-standard-4, L4): the stream encodes on the GPU at 60 fps and is not the limit. The town is: 10.7 fps turning, main thread 99.9 %, GPU about 7 %; the view-occlusion filter (planeOccluded) was 26.5 % of the main thread's samples and left out about 6,000 of 5.08M triangles. With it off: 17 fps. A hidden stream tab in the player's browser drops the remote town to 4 fps.

