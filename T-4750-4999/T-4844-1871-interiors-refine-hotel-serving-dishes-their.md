---
id: T-4844
title: 1871 interiors — refine hotel serving dishes, their shadows and Tremont’s oyster service
state: done
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-31
closed: 2026-12-31
pr: 3528
claimed_by: 1871 interiors service review 12/31/2026, 6:14:03 PM CT
blocked_on: null
needs_bake: false
closed_at: 2027-01-01T01:37:08Z
claimed_run: null
claimed_at: 2027-01-01T00:14:08.348Z
decision: null
decision_answer: null
---

1871 interiors — refine hotel serving dishes, their shadows and Tremont’s oyster service.

**Acceptance:** (state it before working — the definition of done, never weakened to pass)
- Follow up on the observations and camera positions in [T-4837](T-4837-1871-interiors-soften-hotel-linen-and-refine-chi.md). Use matched desktop and phone views of all three hotels. Keep fittings reconstructed.
- Round the serving bowls and distinguish their lips and feet. Replace the broad grey patch with contacts under the actual feet. Keep the table settings facing each diner and preserve the linen and printed china.
- Tremont’s oyster plates should read as six individual half shells with a fresh-cut lemon at the centre. Preserve clearances at the place settings and the counter.
- Keep the same draw budget and stay within 60 draws and 150,000 triangles on Light in every hotel. Retain the existing test ceilings and cover geometry, materials and placement.
- Check the window light at Palmer separately. Only include a lighting correction if equivalent frames show improved detail without compromising other rooms.

## Review of [PR #3528](https://github.com/kevinrhaas/chicago/pull/3528) · 31 December 2026

Compared `a81ce541e2` with `1452b77cc3` in the standalone WebGL renderer at noon. Each hotel has three matched views on desktop Full (1280 × 800, generated furniture) and emulated phone Light (390 × 780, procedural furniture) plus a fourth close view on Light. All 21 pairs used identical poses and draw counts, with no reported renderer problems. Reuse the plate positions on [T-4837](T-4837-1871-interiors-soften-hotel-linen-and-refine-chi.md), 1.66 m eye height, 70° field of view.

| House | Extra phone view, local x,z → target x,z | Floor and pitch | Light walk peak, draws / triangles |
| --- | --- | --- | --- |
| Sherman | −3.45, 12.35 → −2.37, 12.55 | 6 m, −36° | 60 / 149,692 |
| Palmer | 8.70, 6.43 → 9.78, 6.625 | 5.2 m, −36° | 60 / 113,763 |
| Tremont | 8.81, −3.28 → 9.82, −3.00 | 4.6 m, −37° | 60 / 140,784 |

**Table service.** The serving bowls have a blue lip and a continuous well. Each foot has a separate round shadow. The hotel sets rest on the linen. At Tremont, compare the half shells around the lemon, then look along the counter from 10.1, −0.78 → 11.4, 0.94 (floor 4.6 m, −19°). The tallest generated wooden bay used to rise 13 mm above the marble and hide the plates. The veined slab now clears the bay by 7 mm and covers the wider procedural top. Both shapes and all four plated portions have a regression test. The service and stone are reconstructed.

**Window light.** At Palmer, use 8.08, 8.50 → 11.70, 8.50 (floor 5.2 m, −22°). On the sunlit parquet, the share of pixels reaching 255 in any colour channel fell from 31.17% to 11.20% on desktop and from 31.06% to 10.96% on Light. Sample rectangles in the original PNGs run from (528,456) to (723,729) and (90,446) to (280,706) respectively, excluding the far edge. The foreground plate's 95th to 5th percentile luma range on desktop grew from 23.3 to 29.9. The shaded floor is darker. The light change alone left the shaded Sherman table unchanged.

### Palmer street and window check

Walked in through the street door on desktop. Used both source revisions above with the same local town snapshot (`02a63cbcaa`, December 16) and current 1871 lighting settings. The Palmer sidecar matches. The snapshot predates 29 newer structures and lacks five optional resources. This is a local diagnostic. There was no published walkthrough or physical phone test.

The two noon captures have identical camera, daylight and 65 interior draws. The windows that look white in the standalone room show façades, sashes and doors in both town captures. A 45 cm sidestep shifts the view behind the frames. The centre pane sample (562,10) to (720,289) went from 3.10% to 0.01% of pixels clipping any channel. Both captures have zero pure-white pixels there. The same sunlit parquet sample as above improved from 43.46% to 33.42% in town, with its luma range growing from 25.9 to 27.9. The shaded floor sample (420,745) to (722,796) darkened from 135.6 to 116.7 mean luma.

**Next inspection.** At 17:30 the room has a strong orange cast. Follow [handover A3](../1871-INTERIORS-HANDOVER.md) using a current town build. Compare the same pose at noon, 17:30 and after dark, toggling the lamps separately. Check white linen, wall colour, the floor in shade and the view through the panes on both profiles. Preserve the noon grain and street detail. The Sherman walk has just 308 triangles left under the Light ceiling.
