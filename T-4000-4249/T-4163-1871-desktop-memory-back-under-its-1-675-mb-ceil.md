---
id: T-4163
title: 1871 desktop memory back under its 1,675 MB ceiling, Light applied while running, a smaller minimap canvas
state: done
epic: RENDERING
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-12
closed: 2026-12-12
pr: 2880
claimed_by: run 12/12/2026, 11:15:09 AM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-12T23:35:14Z
claimed_run: null
claimed_at: 2026-12-12T17:15:10.548Z
decision: null
decision_answer: null
---

1871 desktop memory back under its 1,675 MB ceiling, Light applied while running, a smaller minimap canvas.

Filed on the owner's word, 2026-12-12 (thread "List unfinished leftovers from past work"): "Ok yes please file all these tickets you have in the doc put them in queue and start working them in parallel". Each item below was named as left undone by an earlier PR or ticket. The codes match the list [Leftovers from past work](https://claude.ai/artifact/S7eugtfigqrQd6rYgyThQi).

## Items

- **F1** 1871 desktop memory 1,798 to 1,860 MB against a 1,675 MB ceiling (red row on dev) (source: Merge thread 11 Dec, PR 2793)
- **F4** A desktop switched to Light while running keeps its Full-built 1871 city (source: PR 2678)
- **F5** The minimap's 57 MiB canvas is the biggest canvas left on a 1871 phone (source: PR 2723)

## Notes

The 1871 desktop memory row is red on dev (1,798 to 1,860 MB), and the interiors (T-4075 onward) cannot land under it. Never drop people, horses, carriages or wagons to get there (owner, 2026-11-10): lower resolution instead. Phone memory stays with T-4009.

Re-check each item on today's dev before starting, and drop any a later PR already did (say so here). Items with a source above: read that PR's or ticket's own words first.

**Acceptance:** every item above is done on dev and visible, with before and after pictures rendered in the PR body and in this ticket's completion note; or, where one truly cannot be done (no source found, a spend not approved), this ticket says why, item by item. One review round, then ship: anything still left is listed here, not filed as a new ticket (owner, 2026-11-15).

## Completion (2026-12-12, PR 2880)

**F1 done.** 1871 desktop memory at the Full spawn: **1,895 → 1,601 MB** (cloud measure, dev a7aaffabc vs the PR). CI reads ~25 MB above the container, so ~1,630 against the 1,675 ceiling, which is unchanged. Three cuts: the town's shapes are read back from the graphics card instead of kept twice (the T-4009 phone mechanism, on desktop for context:1871, structures, street trees, terrain; nothing dropped, picks and the fire read back on demand); the shadow map's unused colour copy is one byte per pixel instead of four (64 → 16 MB); the landmark builder lets go of ~28 MB of scratch arrays.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/a3bdcf8609ad3be49dedf2457620ad14bbc012eb/evidence/2026-12-12-t4163-desktop-memory/memory-1871-desktop-before-after.png?raw=true" width="640">

Every building, person, horse, carriage and wagon still draws:

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/a3bdcf8609ad3be49dedf2457620ad14bbc012eb/evidence/2026-12-12-t4163-desktop-memory/desktop-1871-clark-st-before-after.jpg?raw=true" width="640">

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/a3bdcf8609ad3be49dedf2457620ad14bbc012eb/evidence/2026-12-12-t4163-desktop-memory/desktop-1871-spawn-madison-before-after.jpg?raw=true" width="640">

**F4 done.** Switching to Light already rebuilt the city (PR 2683: geometry 352 → 172 MB, triangles 6.03M → 1.31M), but the Full city stayed in memory: the gate frame's scratch set held the last frame's materials, which reached the old city. Cleared each frame; the old city is now collected.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/a3bdcf8609ad3be49dedf2457620ad14bbc012eb/evidence/2026-12-12-t4163-desktop-memory/light-switch-memory.png?raw=true" width="640">

**F5 already done by PR 2829** (T-4009, 3 MP background cap on phones): the CI phone reading lists the minimap canvas at 11.4 MB (1682×1783), down from 57 MiB. No change made.

**Left (not filed):** structures BatchedMesh index (~26 MB) stays in the page because three reads it every draw; ~280 MB of 1871 context geometry is built but never uploaded at the spawn (hidden fronts, river goods, landmark openings), lazy building would cut it; kit façade textures are uncompressed 2048 JPEGs (~48 MB GPU) and the far-signs canvas is 4096×2048; desktop keeps 2D canvases (~146 MB, not counted by the gate) and interior KTX2 levels.
