---
id: T-4452
title: 1893 round shapes: anything meant to be round that reads faceted or blocky is smoothed
state: done
epic: META
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-19
closed: 2026-12-20
pr: 3092
claimed_by: run 12/19/2026, 9:14:25 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-20T09:25:45Z
claimed_run: null
claimed_at: 2026-12-20T03:14:26.822Z
decision: null
decision_answer: null
---

1893 round shapes: anything meant to be round that reads faceted or blocky is smoothed.

The owner, 2026-12-20 (thread "Make 1893 surfaces look real"): "There are some things still pretty blocky can you do a sweep of 1893 and anything that's supposed to be rounded and is faceted blocky, please improve the fidelity of it".

**Acceptance:** every 1893 piece meant to be round (the balloon, domes and cupolas, column shafts and drums, urns and fountain basins, wheels, lamp globes, round decks and kiosks, tanks and stacks) shades smoothly round instead of in flat facets, and the worst coarse silhouettes get more segments; deliberately polygonal forms (octagonal kiosks and bandstands, square piers) keep their edges; no change in triangle budget beyond the gate's ceilings; before and after pictures, desktop and phone.

## Completion (2026-12-20, PR #3092)

The round pieces of 1893 (columns, urns, balusters, lamp posts, domes, statues and the captive balloon and its platform) now shade smoothly round instead of in flat facets. Octagonal kiosks and buildings, boxes and roof ridges keep their edges. The balloon envelope has finer gores and rings, so its outline is round. New file `renderers/web/js/round-normals-1893.js` (lighting-only normals in their own attribute, sliced so loading never freezes); gate step `tools/test_round_normals_1893.mjs`.

Before and after (desktop):

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/fb551b6a0565c0472b67d4c713ce327a9784cd84/evidence/T-4452/adz.png?raw=true" width=760>
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/fb551b6a0565c0472b67d4c713ce327a9784cd84/evidence/T-4452/add.png?raw=true" width=640>
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/fb551b6a0565c0472b67d4c713ce327a9784cd84/evidence/T-4452/bcd.png?raw=true" width=640>
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/fb551b6a0565c0472b67d4c713ce327a9784cd84/evidence/T-4452/rpd.png?raw=true" width=640>

Before and after (phone, 390×780):

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/fb551b6a0565c0472b67d4c713ce327a9784cd84/evidence/T-4452/adm.png?raw=true" width=400> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/fb551b6a0565c0472b67d4c713ce327a9784cd84/evidence/T-4452/bcm.png?raw=true" width=400>
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/fb551b6a0565c0472b67d4c713ce327a9784cd84/evidence/T-4452/rpm.png?raw=true" width=400>
