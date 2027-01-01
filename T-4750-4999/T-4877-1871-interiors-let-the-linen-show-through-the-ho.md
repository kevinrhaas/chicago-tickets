---
id: T-4877
title: 1871 interiors — let the linen show through the hotel goblets and light their rims
state: done
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2027-01-01
closed: 2027-01-01
pr: 3543
claimed_by: 1871 hotel optics 1/1/2027, 7:11:19 AM CT
blocked_on: null
needs_bake: false
closed_at: 2027-01-01T14:11:01Z
claimed_run: null
claimed_at: 2027-01-01T13:11:20.846Z
decision: null
decision_answer: null
---

1871 interiors — let the linen show through the hotel goblets and light their rims.

**Acceptance:** (state it before working — the definition of done, never weakened to pass)
- Take the four dusk stemware samples from [T-4866](T-4866-1871-interiors-balance-hotel-dining-rooms-at-dus.md). Bring all four bowl centres closer to the linen underneath, with visible glass edges and moving highlights. Preserve the tint of bottles, other finishes and non-hotel fixtures.
- Compare Palmer, Sherman and Tremont at 17:30 and noon in Full and emulated phone Light. Include the lamps-off control, a sideways change of viewpoint and a tinted-bottle view.
- Isolate the Palmer baseboard glow from the stemware change. Diagnose the effect of the lamps below. Include a correction only if it preserves daylight, legitimate spill through openings and the surrounding rooms. Keep gaslight switching and the exposure meter intact.
- Use the current geometry, draws, probe samples and texture budget. Keep the full hotel walks under the 60-draw and 150,000-triangle Light ceilings. Document inferred optics, add focused regression tests, and pass the GitHub dev gate.

## Review of [PR #3543](https://github.com/kevinrhaas/chicago/pull/3543) · 1 January 2027

[Matched captures and test logs](https://github.com/kevinrhaas/chicago-evidence/tree/73108050948e5800df1fbc37bde60a61a72ed6fe/evidence/1871-hotel-glass-2027-01-01) · [Dev gate](https://github.com/kevinrhaas/chicago/actions/runs/53145150680)

- The four measured goblet bowls at Palmer and Sherman reached 79.5–89.2% of the adjacent linen’s brightness, up from 56.9–69.4%. Reflections move with the viewpoint. The shader estimates the light on the cloth without tracing the weave. All 7,130 sampled pixels at the Tremont bottles stayed identical.
- At Palmer the floor sample gave 42% of its weight to the lighting grid in the barber shop below. Restricting the sample to the dining level removed the orange band on the skirting, chair legs and parquet with the dining lamps out. The 36 local room pairs matched on camera, exposure, lamp state, triangles and draw calls. Of four additional desktop pairs from a December 16 town snapshot, the lamps-off pair matched exposure and draws. The other three varied in exposure, and the first dusk view had one extra draw.
- All 90 local tests and the GitHub dev gate passed. The three hotel walks covered 112 rooms, each hotel peaking at 60 draws. Sherman reached 149,692 triangles on Light. The phone profile was emulated.
- Next inspect the faint, angular glass rims against pale cloth and the brightest noon parquet. Desktop floor contrast improved but the sample with at least one channel at 255 grew from 11.2% to 12.9%.
