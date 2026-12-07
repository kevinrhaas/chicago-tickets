---
id: T-4028
title: 1933 Century of Progress: register historic maps and build a terrain-only Burnham Park and Northerly Island preview
state: done
epic: GROUND
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-06
closed: 2026-12-07
pr: 2730
claimed_by: Codex 12/6/2026, 5:31:52 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-07T14:59:37Z
claimed_run: null
claimed_at: 2026-12-07T14:00:48.013Z
decision: null
decision_answer: null
---

1933 Century of Progress: register historic maps and build a terrain-only Burnham Park and Northerly Island preview.

## Acceptance

- Identify and register the relevant [April 1933 Sanborn plates](https://www.loc.gov/item/sanborn01790_190/) in the project datum. Record controls, holdouts and residuals. Check the 1933-season layout against the [official Kaufmann & Fabry panorama](https://www.loc.gov/pictures/item/2007663370/); keep 1934 changes out and use the pre-fair guide only for context.
- Produce a dated Burnham Park land-water mask for the Roosevelt-to-39th Street reach, period Northerly Island, lagoons, the lake edge and openings. Keep bridges separate from terrain; neither the modern peninsula nor 1904's Prairie Avenue coastline is the base.
- Generate a terrain-only dev preview with evidence grades, explicit vertical datum/height assumptions, checked dry spawn and correct land/water topology. Keep the first terrain free of unverified pavilion geometry; confirm existing years are untouched.

## Verified first trace

April Sanborn plate 2 yielded a simple lake-facing island shore and a valid, nonintersecting lagoon mask in scan pixels. Closures at the scan edges are artificial; continuity under the bridge is inferred. All five Library of Congress plates were acquired. Registration, elevations and mesh are outstanding.

## Incremental delivery and city context · owner direction 2026-12-06

1. Ship the period scan register, alignment and checked trace inputs as a focused dev PR, with no launcher change. Keep draft until normal gates permit.
2. Land the Burnham Park / Northerly Island terrain-only preview separately, preserving this ticket's existing acceptance.
3. Then land one compact context PR: 1–3 period blocks west of the fair and the immediate north approach, concentrated near Roosevelt/12th, the 23rd and 31st Street approaches, and the fair's 39th Street end. Show street and railroad geometry and skyline context as sourced; use clearly reconstructed, modest-cost massing for the rest. No second walkable downtown district required in the first 1933 pass.

Start with [April Sanborn exposition plates](https://www.loc.gov/item/sanborn01790_190/) and [Rand McNally's 1933 road map and downtown/fair inset](https://www.davidrumsey.com/luna/servlet/detail/RUMSEY~8~1~371517~90138718:Cities-service-pictorial-road-map--) for alignment and approaches. Cross-check block lines against applicable contemporary insurance sheets and the 1933 aerial before placing masses. Do not project modern roads or post-fair fill backward.

## Launcher direction · owner, 2026-12-06

Add the 1933 walkthrough to the dev launcher as In development when the terrain lands. Mark 1812, 1835, 1871 and 1904 Ready. Verify the destination on desktop and touch.
