---
id: T-4156
title: Interiors: shop fronts on N. Clark St flash as the horse car passes
state: done
epic: META
requested_by: owner
seen: false
effort: S
legacy_id: null
parent: null
opened: 2026-12-11
closed: 2026-12-11
pr: 2859
claimed_by: run 12/11/2026, 3:12:57 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-11T23:59:16Z
claimed_run: null
claimed_at: 2026-12-11T21:12:58.075Z
decision: null
decision_answer: null
---

Interiors: shop fronts on N. Clark St flash as the horse car passes.

Kevin, 2026-12-11, riding the 1871 N. Clark St horse car (Behind view, `?interiors=1`) at Kinzie, July 15 9:15 AM: "the door fronts along here flashed on and off as we passed … i dont want them flashing though" (even where the building can be entered).

**Acceptance:** with interiors on, standing or riding past the shop fronts at N. Clark & Kinzie, no front changes how it looks: the buildings prepared stay prepared (no swapping while standing still), and a prepared building's front looks the same as an unprepared one until its door is opened.

## Done (PR 2859)

Two causes: (1) interior-entry.js let go a held building for a farther newcomer, so three fronts traded places every frame or two (57 installs in 40 s standing still); (2) a prepared shop's shut inner door stood flat across the town's recessed doorway, so each swap blinked the doorway to a brown slab. Now a building is prepared only to replace one 2 m farther off, and a shut door is not drawn from the street (it shows once it moves, or from inside). Test `test_interiors_door.mjs` (fails on the old code); interiors smoke 148 PASS on phone and desktop.

Before and after, desktop, Despres & Levy at N. Clark & Kinzie:

![Before: a flat brown door covers the recessed doorway. After: the shop's own doorway.](https://github.com/kevinrhaas/chicago-evidence/blob/2b9f5487b9ae911a8216d5da4c1fbf1aaa018817/evidence/T-4156-clark-shopfront-flash/desktop-before-after.png?raw=true)

Phone, 390 x 780:

![Phone before and after: before a brown slab across the doorway, after the shop's own door.](https://github.com/kevinrhaas/chicago-evidence/blob/2b9f5487b9ae911a8216d5da4c1fbf1aaa018817/evidence/T-4156-clark-shopfront-flash/phone-before-after.png?raw=true)

Before, eight frames 0.3 s apart standing still:

![Before: the doorway blinks as buildings are prepared and released.](https://github.com/kevinrhaas/chicago-evidence/blob/2b9f5487b9ae911a8216d5da4c1fbf1aaa018817/evidence/T-4156-clark-shopfront-flash/phone-before-flashing.gif?raw=true)

