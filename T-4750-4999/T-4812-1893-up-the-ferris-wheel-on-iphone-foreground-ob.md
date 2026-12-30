---
id: T-4812
title: 1893 Up the Ferris Wheel on iPhone — foreground obscures the view at Street in Cairo and near the wheel in Goal 3
state: done
epic: RENDERING
requested_by: owner
seen: true
effort: S
legacy_id: null
parent: null
opened: 2026-12-29
closed: 2026-12-30
pr: 3499
claimed_by: run 12/29/2026, 8:03:31 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-30T07:44:55Z
claimed_run: null
claimed_at: 2026-12-30T02:03:32.969Z
decision: null
decision_answer: null
group: T-4811,T-4812
---

## Environment

Chicago 4D on iPhone via iPhone Mirroring, build `dev@ce410a191`. In **1893 Columbian Exposition**, the tester was on **Goal 3** of **Up the Ferris Wheel**. Mirroring latency made precise navigation difficult.

## Approaching Street in Cairo

Walking west toward **Street in Cairo**, the tester approached an overhead wall or structure with about **374 ft** displayed. Brown filled the 3D view while the HUD remained visible. Continuing forward barely reduced the displayed distance. Backing up restored the view, and shifting toward the visible opening allowed the tester to pass.

## Near the Ferris wheel

Later, while maneuvering near the wheel, the tester saw green and tan geometry across the foreground. Backing away brought more of the scene back into view. **Goal 3 remained active at the closest displayed distance of 15 ft.** The exact trigger is unknown. This attempt does not establish that the goal is unreachable or that it should trigger at 15 ft.

## Expected behavior and verification

The approach should leave enough of the scene visible to find the opening and navigate to the goal. Repeat both approaches directly on iPhone, compare with the mirrored view, and record visibility and distance before and after backing away. Check where Goal 3 actually advances and record the route and distance if it does. Distinguish any visibility issue from a possible progression issue.

T-4810 describes a similar loss of visibility and recovery on backing up in **1812, A Note for the Wharf, Goal 1**. The locations and goals differ. No common cause has been established.
