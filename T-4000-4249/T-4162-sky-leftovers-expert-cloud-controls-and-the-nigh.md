---
id: T-4162
title: Sky leftovers: Expert cloud controls and the night sky's planets, Milky Way, moonlight on clouds and the Moon in the water
state: done
epic: RENDERING
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-12
closed: 2026-12-12
pr: 2881
claimed_by: Claude thread: Add sky controls, planets and Milky Way 12/12/2026, 10:05:49 AM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-12T22:35:17Z
claimed_run: null
claimed_at: 2026-12-12T16:05:50.554Z
decision: null
decision_answer: null
---

Sky leftovers: Expert cloud controls and the night sky's planets, Milky Way, moonlight on clouds and the Moon in the water.

Filed on the owner's word, 2026-12-12 (thread "List unfinished leftovers from past work"): "Ok yes please file all these tickets you have in the doc put them in queue and start working them in parallel". Each item below was named as left undone by an earlier PR or ticket. The codes match the list [Leftovers from past work](https://claude.ai/artifact/S7eugtfigqrQd6rYgyThQi).

## Items

- **S2** Expert cloud controls (cover, wisps, reflection) you asked for, not built (source: T-3959)
- **S3** Night sky: planets, Milky Way, moonlight on clouds, the Moon in the water's reflection, libration (source: PR 2719 (T-4032))

## Notes

The cloud controls (cover, wisps, reflection) go under the Expert settings Kevin asked for in T-3959. Planet places and the Moon's libration come from an ephemeris for the scene's date, not invented.

Re-check each item on today's dev before starting, and drop any a later PR already did (say so here). Items with a source above: read that PR's or ticket's own words first.

**Acceptance:** every item above is done on dev and visible, with before and after pictures rendered in the PR body and in this ticket's completion note; or, where one truly cannot be done (no source found, a spend not approved), this ticket says why, item by item. One review round, then ship: anything still left is listed here, not filed as a new ticket (owner, 2026-11-15).

## Completion (2026-12-12, PR #2881)

None of the items was on dev. All five are built in [PR 2881](https://github.com/kevinrhaas/chicago/pull/2881):

- **S3 planets.** Mercury to Saturn are drawn at their places and magnitudes for the date and hour, within 3′ of JPL Horizons on six nights.
- **S3 libration.** The Moon's face is turned by its libration and tilted by its position angle, within 0.05° of Horizons.
- **S3 Milky Way.** It is drawn from NASA Goddard SVS's Tycho sky map after twilight, and moonlight dims it.
- **S3 moonlight on the clouds.** When the Moon outshines the set sun, the clouds take its light and their shadows follow it.
- **S3 the Moon in the water.** The river, lake and lagoon mirror the Moon, and mirrored cloud hides it.
- **S2 Expert cloud controls.** Settings › Show › Weather (Expert) has Cloud cover, Wispy clouds and Clouds in the water, each on Auto until set by hand.

**1835, 9 pm (before / after):** moonlit clouds, with Mars and Saturn near the crescent.
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/0bbe4d7699a1cefe91f05fe04a44305dc759cf6a/evidence/T-4162/moon-before.png?raw=true" width="400"> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/0bbe4d7699a1cefe91f05fe04a44305dc759cf6a/evidence/T-4162/moon-after.png?raw=true" width="400">

**The Moon in the river:**
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/0bbe4d7699a1cefe91f05fe04a44305dc759cf6a/evidence/T-4162/water-before.png?raw=true" width="400"> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/0bbe4d7699a1cefe91f05fe04a44305dc759cf6a/evidence/T-4162/water-after.png?raw=true" width="400">

**The Moon's face (libration):**
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/0bbe4d7699a1cefe91f05fe04a44305dc759cf6a/evidence/T-4162/face-before.png?raw=true" width="260"> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/0bbe4d7699a1cefe91f05fe04a44305dc759cf6a/evidence/T-4162/face-after.png?raw=true" width="260">

**The Milky Way, 11:40 pm:**
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/0bbe4d7699a1cefe91f05fe04a44305dc759cf6a/evidence/T-4162/mw-before.png?raw=true" width="400"> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/0bbe4d7699a1cefe91f05fe04a44305dc759cf6a/evidence/T-4162/mw-after.png?raw=true" width="400">

**Expert cloud cover (Auto, then 95 %, then 55 % with wisps at 100 %):**
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/0bbe4d7699a1cefe91f05fe04a44305dc759cf6a/evidence/T-4162/cover-before.png?raw=true" width="260"> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/0bbe4d7699a1cefe91f05fe04a44305dc759cf6a/evidence/T-4162/cover-after.png?raw=true" width="260"> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/0bbe4d7699a1cefe91f05fe04a44305dc759cf6a/evidence/T-4162/wisps-after.png?raw=true" width="260">

**Clouds in the water (as shipped, then 0 %, then 200 %):**
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/0bbe4d7699a1cefe91f05fe04a44305dc759cf6a/evidence/T-4162/reflect-before.png?raw=true" width="260"> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/0bbe4d7699a1cefe91f05fe04a44305dc759cf6a/evidence/T-4162/reflect-0.png?raw=true" width="260"> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/0bbe4d7699a1cefe91f05fe04a44305dc759cf6a/evidence/T-4162/reflect-2.png?raw=true" width="260">

**The new rows:**
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/0bbe4d7699a1cefe91f05fe04a44305dc759cf6a/evidence/T-4162/settings.png?raw=true" width="400"> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/0bbe4d7699a1cefe91f05fe04a44305dc759cf6a/evidence/T-4162/phone-settings.png?raw=true" width="180">

**Left over (not filed):**
- Planets are points, without discs or phases.
- No zodiacal light or airglow.
- Each night's own weather is still the season's sky.
- Frame cost was read only under SwiftShader.
