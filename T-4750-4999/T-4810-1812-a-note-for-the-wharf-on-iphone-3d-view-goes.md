---
id: T-4810
title: 1812 A Note for the Wharf on iPhone — 3D view goes nearly dark while walking south during Goal 1
state: done
epic: RENDERING
requested_by: owner
seen: true
effort: S
legacy_id: null
parent: null
opened: 2026-12-29
closed: 2026-12-30
pr: 3500
claimed_by: run 12/29/2026, 10:51:34 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-30T08:17:45Z
claimed_run: null
claimed_at: 2026-12-30T04:51:36.307Z
decision: null
decision_answer: null
group: T-4809,T-4810,T-4814,T-4821,T-4822
---

## Environment

Dev Chicago 4D on iPhone via iPhone Mirroring, build `dev@ce410a191` (Dec 29, 2026, 4:16 PM CT). The 1812 Fort Dearborn scene had opened after the automatic retry recorded in T-4808. The tester observed the view problem twice during the same trek.

## Steps to reproduce

1. In 1812, open **Home → Treks → A Note for the Wharf**.
2. Start **Goal 1/5**, “Pass through both south gates.”
3. Turn to roughly **S 181°**. Drag forward on the left side of the screen to walk toward the buildings. Watch the 3D view and the distance shown for the goal.
4. Drag backward to restore the exterior view, then repeat the southward approach starting about 134 ft from the goal.

## Observed behavior

- **First approach** — The goal distance dropped from **116 ft to 83 ft**. The 3D view became almost entirely dark while the HUD and trek card remained visible. Dragging backward restored the exterior view.
- **Second approach** — Starting at about **134 ft**, the tester walked south. Building geometry filled the view at about **97 ft**, and the view became mostly dark again around **87 ft**. Backing up restored the exterior view again.

The tester ended the trek at **0/5** without completing the first goal. The cause of the apparent occlusion is unknown. These observations do not establish the camera position relative to the buildings or how collisions behaved.

## Expected behavior

The 3D view should remain clear enough to navigate toward the south gates as the player approaches the buildings. The player should be able to see the surroundings without having to back up to recover the view.

## Acceptance

Repeat both approaches on iPhone during Goal 1. Check the 3D view at the recorded distances and verify that the player can see the surroundings and navigate while the HUD and trek card remain visible.

## Separate Goal 1 observation — 1933 Rocket Car Over the Lagoon

On iPhone via iPhone Mirroring, build `dev@ce410a191`, the tester chose **Jump there** from Sky Ride for **Rocket Car Over the Lagoon** in **1933**. Goal 1 asked the tester to find the giant thermometer and look up. The initial distance was **252 ft**, with guidance to head east and then turn left.

1. At the starting heading **ENE 075°**, the tester held the left walk control forward.
2. The low windowed facade ahead grew to fill the view. Nearly uniform blue-gray geometry then obscured the 3D scene while the HUD and trek card remained visible.
3. Walking backward restored the exterior view.

Repeat this approach on iPhone from the same starting heading and check whether the exterior remains visible enough to navigate. The landmark and route differ from the 1812 observation above and [T-4812](T-4812-1893-up-the-ferris-wheel-on-iphone-foreground-ob.md) in 1893. The similar symptoms do not establish a shared cause or how collisions behaved.

**Follow-up on the 1933 route.** The tester backed out, strafed right and walked through an opening toward the giant thermometer, completing this attempt at Goal 1. The obstruction did not prevent completion. The later Goal 2 overlap and unexpected scene change are recorded in [T-4814](T-4814-1933-rocket-car-over-the-lagoon-on-iphone-goal-2.md).

## Separate Goal 3 route — 1933 Rocket Car Over the Lagoon near Science Bridge

On `dev@ce410a191` via iPhone Mirroring, the tester walked north toward a large, light-colored wall near **Science Bridge** during **Goal 3**. The wall texture filled the mirrored 3D view while the HUD remained visible. A backward drag restored the exterior view. The tester then turned right, walked around the corner and reached the bridge.

This was a separate approach from the Goal 1 facade above. The observation does not establish the cause or how collisions behaved.

## Goal 3 follow-up — low windowed building and trek completion

During **1933 Rocket Car Over the Lagoon** on `dev@ce410a191` via iPhone Mirroring, the tester approached the low windowed building again. Geometry filled the view. Backing up restored the exterior. On a later westward approach, the tester appeared to pass through the building. Dark blue-gray geometry obscured the view before the exterior became visible again. These observations do not establish how collisions behaved or what caused the obstruction.

Near the mainland tower, collapsing the goal checklist revealed **“Wait and board – Lower deck”** in **Nearby**. Selecting it boarded the rocket car. The app showed **“Last goal done”** followed by **“Trek complete”**, with **8:55**, **one star** and a **new best time**. The tester completed the trek despite the visibility issues.

## Separate iPhone run — 1933 Rocket Car Over the Lagoon, Goals 1 and 2

On `dev@ce410a191` in **1933**, the tester started **Rocket Car Over the Lagoon** via **Jump there** at about **23:53:50 UTC**.

- **Goal 1** — While the tester walked toward the goal, a low building or wall filled most of the view. Backing up restored the scene. The tester walked through an opening and completed Goal 1 at about **23:54:16 UTC**.
- **Goal 2 toward Hall of Science** — Walking close to a long white building filled the view with its wall. Strafing left restored the scene. Later, walking straight toward a building filled the view with a dark surface. Strafing left changed the view to a light surface. Backing up revealed the scene again. The trek remained active and Goal 2 was still incomplete at that point.
- **Goal 2 completion after Go To** — The tester then used **Go To → Hall of Science**, which placed them about **201 ft** from Goal 2, and walked southwest. Goal 2 completed and Goal 3 appeared at about **23:57:13 UTC**. The tester completed Goal 2 by teleporting and then approaching on foot. This run did not demonstrate a continuous walk from Goal 1 to Goal 2.
- **Goal 3 and trek completion** — After using Go To and walking southwest to complete Goal 2, the tester approached the mainland tower and selected **“Wait and board – Lower deck”**. The app showed **“Last goal done”** followed by **“Trek complete”**, with **7:22**, **two stars** and a **new best time**.

These observations do not establish what caused the view to fill with geometry, how collisions behaved or whether the entire second leg can be walked continuously.

## Separate 1933 trek — Believe It or Not, Goal 1 toward Living Wonders

On `dev@ce410a191` in **1933**, the tester used **Jump there** to start **Believe It or Not** at the **23rd Street gate**. At about **00:02:23 UTC**, while following **Goal 1** toward **Living Wonders**, the tester moved southeast close to a low windowed building. A blue-gray surface filled nearly the entire view while the HUD remained visible. Holding the joystick backward restored the exterior view.

**Goal 1 remained active** at the time of the observation. The loss of visibility and recovery resemble the Rocket Car Over the Lagoon observations above. This does not establish a shared cause, a collision problem or that Goal 1 is unreachable.

## 1933 Three Towers — brief loss of view aboard the moving auto-liner

During **Goal 3** near **Pabst Blue Ribbon Casino**, the tester briefly selected **Take the wheel**. At about **00:08:12–00:08:13 UTC**, a beige surface filled most of the view while the HUD remained visible and the auto-liner was moving. The tester made no driving gesture during that interval. The exterior was visible again by about **00:08:14 UTC**. The tester then selected **Hand back the wheel**.

The tester observed input delivery and rendering through iPhone Mirroring. This sequence does not establish a collision, what caused the view to change or whether it shares a cause with the walking observations above. See [T-4814](T-4814-1933-rocket-car-over-the-lagoon-on-iphone-goal-2.md) for the boarding sequence and access to the ride controls during this run.

### Three Towers follow-up — brief obstruction aboard the island auto-liner and view after getting off

The tester observed this later **1933 Three Towers** sequence through iPhone Mirroring. Times are approximate and in UTC.

- **00:09:49** — The tester selected **Take the wheel** again and held the joystick forward for roughly **one second**. The view advanced. A beige, interior-like surface briefly obscured the view, then the exterior and steering wheel came into view. The tester handed the wheel back. This was a separate interval from the earlier one without a driving gesture. The tester could not distinguish the effects of momentum from those of the joystick input.
- **00:10:32** — The tester selected **Get off at next stop** and saw **Cancel stop** appear.
- **By 00:11:00** — The ride panel disappeared and an **Off the bus** notice appeared. The panel had shown **Electrical Group to North Entrance**. The tester did not independently confirm the stop name.
- **After Map closed** — A lakeside view from ground level appeared, then a bus-like structure filled much of the view. **Goal 3 remained active** as the tester continued on foot.

Exact timing, input targets and delivery, and what the phone rendered relative to the mirrored view remain uncertain. These observations do not establish a collision or the cause of either obstruction. See [T-4816](T-4816-1933-confidence-on-iphone-by-grade-stayed-visibl.md) for the subsequent blue tint.

**Later Three Towers outcome.** After walking and turning to look southeast, the tester saw **Goal 3** marked **DONE** at about **00:14:09 UTC** via iPhone Mirroring. The card named **The Federal Building**, and **Goal 4** became active. The sequence does not establish which action triggered completion or what caused the earlier visibility changes.

### Three Towers finish — The Court of States and Hall of States

- **Around 00:16:09 UTC** — While on foot, the tester saw **Goal 4** marked **DONE**. The card named **The Court of States**. The tester chose **Ride a rickshaw**. The card displayed **“Got: A rickshaw ride”** with narrative text. **Goal 5** then became active.
- **Around 00:16:37 UTC** — The **Hall of States** card displayed **“Last goal done”**.
- **By 00:16:41 UTC** — The app showed **“Trek complete”**, **11:01**, **one star** and a **new best**. The completion screen listed **a rickshaw ride** as carried.

The run began with **Jump there** and included the auto-liner during **Goals 2–3**, so the tester completed only part of the route on foot. The card and completion screen do not establish that a separate animated rickshaw ride occurred. The earlier iPhone Mirroring uncertainties still apply. Finishing the trek does not establish a collision or explain the earlier obstructions.
