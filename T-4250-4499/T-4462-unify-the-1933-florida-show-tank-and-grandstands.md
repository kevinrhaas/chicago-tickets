---
id: T-4462
title: Unify the 1933 Florida Show tank and grandstands and clear the huts from the seating
state: done
epic: META
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-20
closed: 2026-12-20
pr: 3109
claimed_by: run 12/20/2026, 1:18:29 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-20T22:40:47Z
claimed_run: null
claimed_at: 2026-12-20T19:18:30.668Z
decision: null
decision_answer: null
---

Unify the 1933 Florida Show tank and grandstands and clear the huts from the seating.

**Acceptance:** The Florida Show has one walkable U, one active tank and one set of animals. Keep the hut footprints and palm trunks off the tiers, keep the separate high dive, and verify the ground plan at Full and Light. Walk up and down the nine rows and check both views across the tank.

Evidence and scope in T-4454. The scene date is July 1, 1933.

**Owner addition.** Recreate the live alligator wrestling exhibition in the Florida Show ring with a moving performer from the common people model. Synchronize the performer with the existing animal, preserve sightlines from the seats and distinguish the documented act from reconstructed movement. Verify Full and Light.

**Local implementation and checks**

One Florida Show now owns the tank, three banks of nine rows, five animated animals and a shared-model performer. Both fronts remain inspectable. The show uses one clock for the animal, performer and ripples. The April 1933 Sanborn plan, sheet 3, supports the U-shaped arena. The [official guide, page 123](https://archive.org/details/officialguideboo00centu/page/n134/mode/2up) describes the act. The routine, costume, count of animals, tank and seating detail are reconstructed. The 24-second loop omits the dive. Both levels passed tools/test_island_south_1933.mjs including sightlines, stair climbs and descents and hand targets. The rebuilt crowd passes the people and stroller suites. The review clip is Florida-Show-1933.mp4 in the owner handoff.

The owner handoff in 1933-six-repairs.zip contains T-4462.patch. Apply the six patches in order on 8f99c5355f. They also applied cleanly to 83e679a509. No PR has been opened.

**Released 2026-12-20** (claim of run 12/20/2026, 7:25:01 AM CT): Local changes saved in the six-patch handoff. Parts 1, 3 and 4 passed. Part 2 passed 458 of 459 checks. The 1871 interior-light benchmark T-4072 took 6.56 ms against 3.05 ms and also failed at 6.75 ms on unmodified dev b826629c4a. Rerun the gates on a quieter machine before committing. No changes have merged.
