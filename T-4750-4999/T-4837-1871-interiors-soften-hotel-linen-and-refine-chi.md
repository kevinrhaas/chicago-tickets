---
id: T-4837
title: 1871 interiors — soften hotel linen and refine china, silverware and glass in the dining rooms
state: done
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-31
closed: 2026-12-31
pr: 3526
claimed_by: 1871 interiors dining review 12/31/2026, 3:48:24 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-31T22:30:02Z
claimed_run: null
claimed_at: 2026-12-31T21:48:26.456Z
decision: null
decision_answer: null
---

1871 interiors — soften hotel linen and refine china, silverware and glass in the dining rooms.

**Acceptance:** (state it before working — the definition of done, never weakened to pass)
- From the same close and room-wide views, compare a hotel dining table before and after on desktop and phone. The cloth should fall in soft folds, the china should have a rounded decorated rim and the two settings opposite one another should face their diners.
- Check glass, napkins and cutlery at the chair and from the aisle. Preserve the oyster service and the shared room draw budget. Keep Sherman within 60 draws and 150,000 triangles on Light.
- Test the clipping reported on the elevator working floor separately. Change the lighting only if matched frames demonstrate the problem and its correction.
- All fittings are reconstructed. See T-4529 round four and the [handover](../1871-INTERIORS-HANDOVER.md).

## Review of [PR #3526](https://github.com/kevinrhaas/chicago/pull/3526) · 31 December 2026

Compared `4a3b3ee3f0` with `b1eb76d207` in the standalone interior renderer at noon. The 18 pairs cover three poses per hotel on desktop (1280 × 800, generated furniture) and emulated Light (390 × 780, procedural furniture). All pairs retained their draw counts and reported no interior renderer problems. These were isolated room views. They do not test crossing from a published street.

| House | Close view, local x,z → target x,z | Floor, pitch | Close calls, desktop / Light |
|---|---|---|---|
| Sherman | −3.45, 12.35 → −2.623, 12.169 | 6 m, −42° | 28 / 30 |
| Palmer | 8.70, 6.43 → 9.55, 6.245 | 5.2 m, −42° | 48 / 47 |
| Tremont | 8.81, −3.28 → 9.55, −3.38 | 4.6 m, −44° | 50 / 49 |

Use eye height 1.66 m and a 70° field of view. Check the opposite settings at Sherman, the blue print and weave in window light at Palmer and clearance around the six shells at Tremont. The Sherman test across 46 rooms peaked at 60 draws and 149,420 triangles. Preserve the 150,000 ceiling when refining the centrepieces.

### Remaining observations

- **Serving dishes and shadows.** At the Sherman close position the two central bowls are angular and share a broad dark patch. Inspect the separate `crockery` prop in `dress.mjs` and its contact shadow. At Tremont the shell outlines remain geometric and a faint dotted line on the cloth is present in both desktop versions. Compare at eye height while moving and preserve the new place settings.
- **Daylight.** Palmer's far settings lose contrast against the windows. Also check the parquet from 8.08, 8.50 → 11.70, 8.50 at −22°. Keep grain visible without dimming shaded seats. Three Galena Elevator noon views were identical with and without a trial highlight adjustment. The working-floor view at 7, −8.2 → 3, −10.9 (floor 0 m, −18°) had no clipped color channels. Reproduce the reported clipping at other times before changing exposure. No global lighting adjustment is in this PR.
