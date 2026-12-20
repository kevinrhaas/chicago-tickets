---
id: T-4410
title: 1893 fair treks: five treks from the Midway gate
state: done
epic: TOWN
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-18
closed: 2026-12-19
pr: 3034
claimed_by: thread 9ddi1r 12/18/2026, 11:23:00 AM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-20T00:43:59Z
claimed_run: null
claimed_at: 2026-12-18T17:23:01.283Z
decision: null
decision_answer: null
---

1893 fair treks: five treks from the Midway gate.

Kevin 2026-12-18 (thread "Propose five treks each for 1893 and 1933"): "So yes do those treks and if things are needed to fill them out and make them realistic like the stands and the test track then do it" and "And anything else missing". Proposal doc: https://claude.ai/artifact/HaJrzuoRyPhPeDJJKSQr4N. Kevin 14:29Z: treks are offered on landing like Free roam, and start at one shared park entrance unless another is better.

**Acceptance**

- `data/treks/1893.json` with the five treks in the doc, all from the Midway gate at Stony Island: The Court of Honor (Intramural Midway -> Administration, then fountain, Republic, Peristyle), Up the Ferris Wheel, Avenue of the States, Flags by the Lake, Wonders of the Midway. 1893 joins TREK_YEARS and Home's Treks list.
- `board` goals on the Ferris Wheel and (after T-4407) the Intramural. Until Intramural boarding lands, The Court of Honor is held back from the list, not shipped broken.
- Facts from Flinn's guide pages already cited in exhibits.json; Douglass at the Haitian Pavilion only with a cited source, else a plain look goal. The nursery claim slip etc. recorded as liberties.
- tools/test_treks.mjs covers 1893; desktop and phone pictures.

## Completion (PR #3034, 2026-12-18)

Four 1893 treks in `data/treks/1893.json` from the Midway gate at Stony Island: Up the Ferris Wheel, Avenue of the States, Flags by the Lake, Wonders of the Midway (now via the Ice Railway to the captive balloon, T-4412). Court of Honor waits for T-4407.

### Before and after (desktop)

![desktop-02-home-treks](https://github.com/kevinrhaas/chicago-evidence/raw/752923196587d5c8d87f35cf6d0bee07811d3290/evidence/T-4410/desktop-02-home-treks.jpg)

![desktop-up-the-ferris-wheel-3-cairo](https://github.com/kevinrhaas/chicago-evidence/raw/752923196587d5c8d87f35cf6d0bee07811d3290/evidence/T-4410/desktop-up-the-ferris-wheel-3-cairo.jpg)

![desktop-up-the-ferris-wheel-4-wheel](https://github.com/kevinrhaas/chicago-evidence/raw/752923196587d5c8d87f35cf6d0bee07811d3290/evidence/T-4410/desktop-up-the-ferris-wheel-4-wheel.jpg)

## The fifth trek: The Court of Honor (PR #3034, 2026-12-19)

Kevin's "Keep going" (2026-12-19). The Court of Honor trek, held back until the Intramural carried riders, is now built and on Home's Treks list.

- From the Midway gate, climb to the Intramural's Midway station and board a southbound train (new board goal `intramural`, read in main.js from the ride's own word "Intramural train").
- Get off at Administration and look up at the gilded dome; MacMonnies' Columbia Fountain (choice: wait for the night fountains, or walk on); the Statue of the Republic; the Peristyle's arch with the Columbus Quadriga.
- Facts from Flinn's Official Guide pp. 21, 37-44 and 171 (ten-cent fare, the dome, the fountains, the Republic, the Peristyle). Marked medium, 8 minutes: the ride with its wait is about four minutes.
- Checked: test_treks (1104 checks), the trek QA on desktop and phone (all five goals, Trek complete, no page errors), gate 4 parts green.

### Before: four treks on Home

![before: four 1893 treks](https://github.com/kevinrhaas/chicago-evidence/raw/752923196587d5c8d87f35cf6d0bee07811d3290/evidence/T-4410/desktop-02-home-treks.jpg)

### After: five, the Court of Honor last

![after: five 1893 treks](https://github.com/kevinrhaas/chicago-evidence/raw/a2a8387c4af60890424e14fbfae0a30e53ae21a2/evidence/T-4410/coh/coh-home-list.jpg)

![at the Midway gate, the Intramural beside you](https://github.com/kevinrhaas/chicago-evidence/raw/a2a8387c4af60890424e14fbfae0a30e53ae21a2/evidence/T-4410/coh/coh-gate.jpg)

![aboard a southbound Intramural train](https://github.com/kevinrhaas/chicago-evidence/raw/a2a8387c4af60890424e14fbfae0a30e53ae21a2/evidence/T-4410/coh/coh-aboard.jpg)

![the Administration Building](https://github.com/kevinrhaas/chicago-evidence/raw/a2a8387c4af60890424e14fbfae0a30e53ae21a2/evidence/T-4410/coh/coh-dome.jpg)

![the Columbia Fountain, and the choice](https://github.com/kevinrhaas/chicago-evidence/raw/a2a8387c4af60890424e14fbfae0a30e53ae21a2/evidence/T-4410/coh/coh-fountain.jpg)

![the Statue of the Republic](https://github.com/kevinrhaas/chicago-evidence/raw/a2a8387c4af60890424e14fbfae0a30e53ae21a2/evidence/T-4410/coh/coh-republic.jpg)

![Trek complete at the Peristyle](https://github.com/kevinrhaas/chicago-evidence/raw/a2a8387c4af60890424e14fbfae0a30e53ae21a2/evidence/T-4410/coh/coh-complete.jpg)

![phone: aboard the Intramural](https://github.com/kevinrhaas/chicago-evidence/raw/a2a8387c4af60890424e14fbfae0a30e53ae21a2/evidence/T-4410/coh/coh-phone-aboard.jpg)

## Where to get off, and the station stairs (PR #3084, 2026-12-20)

Kevin's "Keep going" (2026-12-19): the two Court of Honor leftovers. Aboard the Intramural the banner now says "Stay aboard to Administration", then "Administration is next: press Get off" (board goal `ride_to`), and Guide me leads up the Midway station's stairs and down the Administration perron (goal `way`s, walked end to end). test_treks 1108 checks, trek QA complete with no page errors, gate green.

### Before (aboard: "Head south-east"; at the gate the arrow pointed straight at the platform)

![before aboard](https://github.com/kevinrhaas/chicago-evidence/raw/a2a8387c4af60890424e14fbfae0a30e53ae21a2/evidence/T-4410/coh/coh-aboard.jpg)

### After

![gate](https://github.com/kevinrhaas/chicago-evidence/raw/e23594dd278734d7b1d8e12f134eb7781ee9c8d6/evidence/T-4410/ride/ride-gate-stairs.jpg)

![aboard](https://github.com/kevinrhaas/chicago-evidence/raw/e23594dd278734d7b1d8e12f134eb7781ee9c8d6/evidence/T-4410/ride/ride-stay-aboard.jpg)

![off at Administration](https://github.com/kevinrhaas/chicago-evidence/raw/e23594dd278734d7b1d8e12f134eb7781ee9c8d6/evidence/T-4410/ride/ride-off-perron.jpg)
