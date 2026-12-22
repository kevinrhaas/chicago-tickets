---
id: T-4075
title: Interiors: sign off the Lake Street commercial-block slice
state: blocked-owner
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-07
closed: null
pr: null
claimed_by: null
blocked_on: not signed off; the owner chose one fix round and then the landmark interiors (2026-12-14, "One fix round, then landmarks"); a further round waits on his say
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: null
decision: null
decision_answer: null
---

Interiors: sign off the Lake Street commercial-block slice.

Requested by the owner on 2026-12-07 (thread "Plan interiors for every 1871 Chicago building"; plan: the "1871 interiors plan" doc). Owner answers the same day: hotel guest floors are walkable; the fire may reach a visitor who stays inside, with no lockout; the room library must serve every year (1812, 1835, 1871, 1904), with 1871 built first.

**After:** T-4068, T-4070, T-4071, T-4072, T-4074, T-4061. Held off dev: worked in the interiors thread as draft PRs into dev, not merged until the owner says (owner, 2026-12-07: "I don't want you to merge anything to dev yet").

One sign-off run on the slice building.

**Acceptance:** (state it before working — the definition of done, never weakened to pass)
- Critic mean at least 8.0, no axis under 7.
- Phone and desktop memory and frame gates green.
- New smoke assertions at both viewports.

## Sign-off result (2026-12-14): not signed off, mean 4.33 of 10

Kevin lifted the interiors hold (2026-12-14) and, on critic round 1's mean of 4.3, chose "One fix round, then landmarks". The fix round (PR #2920): plaster cornices in finished rooms, the white line along shop skirtings (the street's field and the town's stone base in the band the ground cut left inside the walls), wood-lined reveals on cased windows, plastered stair soffits, bench tools with handles, a steeper daylight fall-off and darker corners, every anchor tipped 6 degrees down.

Critic round 2 (independent, on the phone frames): **mean 4.33** (lighting 4.0, material 4.5, texture 4.7, geometry 3.9, atmosphere 4.1, post 4.5, composition 4.6, history 4.4). The acceptance (mean 8, no axis under 7) is not met; per Kevin's choice no further round is run now.

Before (round 1 frames):

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/8f8f758f06a74a85d4f67aa8f8071a07cb33f115/evidence/T-4075/round1.png?raw=true" width="900">

After (round 2 frames):

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/8f8f758f06a74a85d4f67aa8f8071a07cb33f115/evidence/T-4075/round2.png?raw=true" width="900">

Leftovers the critic names: flat, bright light (near-white walls and ceilings, unlit lamps, clipped sun patches); casings read as flat boards; anchors that miss their labels (the stair, the hoist door, the sliding doors) and two pairs sharing poses; props that read poorly; bare walls and empty shop shelves; a thin white line still along the back store's rear skirting. Scores: chicago-evidence `evidence/T-4075/critic1-scores-phone.json`, `critic2-scores-phone.json`; docs/INTERIORS.md "The fix round and the verdict".

## Photographic review · 22 December 2026

The owner’s pause still applies to this block. T-4529 can use the saved frames as a baseline. If another round is authorized, correct the stair, hoist and sliding-door camera targets and remove duplicate poses before scoring. Keep the original poses for comparison. Recheck the skirting seam, shelf stock and sun clipping on the same route. Retain the original visual, frame, memory and smoke requirements.
