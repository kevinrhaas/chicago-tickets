---
id: T-4161
title: Rain you can see and hear: wet ground, puddles, splashes, lightning, thicker haze and rain sound
state: done
epic: RENDERING
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-12
closed: 2026-12-12
pr: 2879
claimed_by: run 12/12/2026, 10:20:46 AM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-12T17:44:12Z
claimed_run: null
claimed_at: 2026-12-12T16:20:47.274Z
decision: null
decision_answer: null
---

Rain you can see and hear: wet ground, puddles, splashes, lightning, thicker haze and rain sound.

Filed on the owner's word, 2026-12-12 (thread "List unfinished leftovers from past work"): "Ok yes please file all these tickets you have in the doc put them in queue and start working them in parallel". Each item below was named as left undone by an earlier PR or ticket. The codes match the list [Leftovers from past work](https://claude.ai/artifact/S7eugtfigqrQd6rYgyThQi).

## Items

- **S1** Rain: wet ground, puddles, splashes, lightning, thicker haze in rain or snow, rain sound; never measured on a UHD 630 or phone (source: PR 2711 (T-4035))

## Notes

Measure the cost on a UHD 630-class PC and a phone before and after; every device keeps it, at lower resolution where needed. The rain sound and thunder come from recorded, licensed sources (CC0 or similar), listed in assets/LICENSES.md.

Re-check each item on today's dev before starting, and drop any a later PR already did (say so here). Items with a source above: read that PR's or ticket's own words first.

**Acceptance:** every item above is done on dev and visible, with before and after pictures rendered in the PR body and in this ticket's completion note; or, where one truly cannot be done (no source found, a spend not approved), this ticket says why, item by item. One review round, then ship: anything still left is listed here, not filed as a new ticket (owner, 2026-11-15).

## Done (PR [#2879](https://github.com/kevinrhaas/chicago/pull/2879), 2026-12-12, in review)

Re-checked on dev a7aaffabc: none of S1 existed (PR 2711 listed all of it as not done). All of it is now in PR 2879:

- **Wet ground and puddles.** Up-facing surfaces darken and slick in rain. Dirt roads, carriageways and bare yard earth also hold standing water with rain rings. Walks and lawns only darken, and water and rooms stay dry. In Auto, streets stay wet up to 4 h and puddles last up to 6 h after rain.
- **Splashes** land at your feet (900 / 600 / 300 by Scene detail).
- **Thicker grey haze**: up to 2.4x in rain and 3.6x in snow.
- **Lightning** in warm heavy rain: at most 3 flashes a second (WCAG 2.3.1), and a third as bright with reduced motion.
- **Rain sound and thunder** from three CC0 Freesound recordings, listed in assets/LICENSES.md and hosted on R2. Thunder arrives after distance / 343 m/s.

Same frame in heavy rain. Before is the T-4035 rain, after is this PR.

1835, South Water & Lake, before and after:

![1835 before](https://github.com/kevinrhaas/chicago-evidence/blob/baf9d606e88c6a7ad9e861442d6df77a9379ae6d/evidence/T-4161/1835-old.png?raw=true)
![1835 after](https://github.com/kevinrhaas/chicago-evidence/blob/baf9d606e88c6a7ad9e861442d6df77a9379ae6d/evidence/T-4161/1835-new.png?raw=true)

1904, Prairie Avenue, before and after:

![1904 before](https://github.com/kevinrhaas/chicago-evidence/blob/baf9d606e88c6a7ad9e861442d6df77a9379ae6d/evidence/T-4161/1904-old.png?raw=true)
![1904 after](https://github.com/kevinrhaas/chicago-evidence/blob/baf9d606e88c6a7ad9e861442d6df77a9379ae6d/evidence/T-4161/1904-new.png?raw=true)

1871, Madison & State, before and after:

![1871 before](https://github.com/kevinrhaas/chicago-evidence/blob/baf9d606e88c6a7ad9e861442d6df77a9379ae6d/evidence/T-4161/1871-old.png?raw=true)
![1871 after](https://github.com/kevinrhaas/chicago-evidence/blob/baf9d606e88c6a7ad9e861442d6df77a9379ae6d/evidence/T-4161/1871-new.png?raw=true)

Phone, 390×780, before and after:

![phone before](https://github.com/kevinrhaas/chicago-evidence/blob/baf9d606e88c6a7ad9e861442d6df77a9379ae6d/evidence/T-4161/phone-old.png?raw=true)
![phone after](https://github.com/kevinrhaas/chicago-evidence/blob/baf9d606e88c6a7ad9e861442d6df77a9379ae6d/evidence/T-4161/phone-new.png?raw=true)

A lightning flash, 1904:

![flash](https://github.com/kevinrhaas/chicago-evidence/blob/baf9d606e88c6a7ad9e861442d6df77a9379ae6d/evidence/T-4161/1904-flash.png?raw=true)

**Cost on the UHD 630 test PC** (Edge, Balanced, 1920×1080, 2026-12-12): in 1904, once the town had warmed up, the new rain ran at 9.3 fps. That matches the old streaks-only rain on dev (9.3 fps) and dry weather (9.5 fps), at about 4 ms more GPU time than dry. The splashes are the only part that registers: turning them off saves about 6 ms of CPU and 6 ms of GPU per frame. The wet ground and haze cost nothing measurable. 1871 could not be measured: on dev and in dry weather too, it booted in 470-590 s and then lost its WebGL context, so this is not the rain's doing. No real phone could be reached; the phone viewport was checked in the cloud browser, and Light draws the fewest splashes.

**Left (no new tickets):** thunder doesn't duck the other sounds; roofs don't run with water and gutters don't spout; puddles reflect the sky's light, not the buildings.
