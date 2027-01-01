---
id: T-4866
title: 1871 interiors — balance hotel dining rooms at dusk and preserve detail in the shade
state: done
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2027-01-01
closed: 2027-01-01
pr: 3539
claimed_by: 1871 hotel gaslight 1/1/2027, 1:32:07 AM CT
blocked_on: null
needs_bake: false
closed_at: 2027-01-01T08:48:39Z
claimed_run: null
claimed_at: 2027-01-01T07:32:08.586Z
decision: null
decision_answer: null
---

1871 interiors — balance hotel dining rooms at dusk and preserve detail in the shade.

**Acceptance:** (state it before working — the definition of done, never weakened to pass)
- Reproduce the orange cast at the Palmer dining room positions in [T-4844](T-4844-1871-interiors-refine-hotel-serving-dishes-their.md). Compare noon, 17:30 and after dark, including lamps on and off. Separate lamp colour, adaptation and sunlight before changing the renderer.
- Recover distinctions between white linen, printed china and walnut without removing the warmth of period gaslight. Preserve the noon grain and street visibility, check shadow detail and avoid changing unrelated rooms. Document any limits of the town comparison.
- Confirm matched desktop and phone-profile views, no added draws, 60 draws and 150,000 triangles maximum on Light. Add focused regression tests and pass the full dev gate.

## Review of [PR #3539](https://github.com/kevinrhaas/chicago/pull/3539) · 1 January 2027

[Matched frames, street walkthrough, camera positions and test logs](https://github.com/kevinrhaas/chicago-evidence/tree/416ae4da4161046876b26723d049510f01bbeb42/evidence/1871-hotel-gaslight-2027-01-01) · [Comparison sheet](https://github.com/kevinrhaas/chicago-evidence/blob/416ae4da4161046876b26723d049510f01bbeb42/evidence/1871-hotel-gaslight-2027-01-01/comparison.jpg) · [Original inspection on T-4844](T-4844-1871-interiors-refine-hotel-serving-dishes-their.md)

**Scope.** Compared `3a7ef48578` with `864df0a293`. The following commit `cc6c59d3d0` updates only the source coverage report. The 48% colour adjustment is an estimate of how the eye adapts to the gaslight on surfaces. See `L-1871-hotel-gaslight-4866`. The lamps keep their colour and output. The tests cover daylight, mixed fuels, later mantles, switching, worker results and adjoining rooms.

**Rooms.** All 36 desktop Full and emulated phone Light pairs matched camera, lamp state, renderer exposure, draws and triangles. They cover Palmer dining, Sherman dining and Tremont’s oyster saloon at noon, 17:30 and 20:00 with close and switch views. At Palmer, both the noon and lamps-off pairs were pixel-identical. At Sherman and Tremont the other dining rooms can stay lit. Turning off all dining lamps gave identical phone captures there too. The four local suites passed 88 tests. Peak Light walks reached 60 draws in each hotel and 113,763, 149,692 and 140,784 triangles respectively.

**Palmer in town.** Repeat at local 8.08,8.50 → 11.70,8.50, floor 5.2 m, pitch −22°, eye 1.66 m, 70° field of view. At 17:30, both versions used 64 interior draws and 0.148116 exposure. The left linen’s luma range widened from 40.40 to 55.75. The shaded floor went from 100% of pixels with zero blue to 0%. It looks slightly darker, but its luma range held at 22.46 → 22.61. Putting out the lamps and relighting them restored exposure and white balance. Only 27 of 1,024,000 pixels differed. The initial noon exposure varied by 0.09 stop. After a 45 cm sidestep exposure matched, with 99.9955% identical pixels. Both town runs used the same older December 16 snapshot with five optional resources missing. Neither a physical phone nor the published town was tested.

**Next inspection.** Follow [handover A4](../1871-INTERIORS-HANDOVER.md) on the opaque-looking goblets. Start at Palmer 8.70,6.43 → 9.55,6.245 (5.2 m, −42°). The evidence includes four measured bowl-to-linen comparisons. Keep the rims visible and dark bottles tinted. For A3, isolate the orange light at the baseboards with the dining lamps out. It is visible in the earlier standalone frames too. Switch lights below independently before adjusting the probe grid. Sherman has just 308 triangles free on Light.
