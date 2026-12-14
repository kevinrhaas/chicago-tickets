---
id: T-4180
title: 1871 light and air: coal-smoke haze, shadows that match the sky, darker corners, glass that reflects, and State Street facades that vary with window displays
state: done
epic: RENDERING
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-12
closed: 2026-12-13
pr: 2911
claimed_by: null
blocked_on: null
needs_bake: false
closed_at: 2026-12-14T00:03:09Z
claimed_run: null
claimed_at: null
decision: null
decision_answer: null
---

Kevin asked (Dec 13) to lift the 1871 streets toward 8 of 10. The Dec 12 critic scored lighting 5 and atmosphere 4.5: the Court House murky, flat window glass, repeated facades on State Street, little depth in corners.

**Acceptance:** a coal-smoke haze over downtown that thickens with distance, shadows that agree with the sky (soft under overcast), contact darkening where walls meet ground and in recesses, window glass that reflects the street, and State Street fronts that vary in height, colour and trim with goods in the shop windows. Phone frame time and memory stay inside their ceilings.

## Look check (2026-12-14)

Built in #2909 (haze, softer shadows, darker corners, reflecting glass) and #2911 (State Street fronts and shop windows), both merged to dev 2026-12-14 00:03 UTC, neither run in a browser then. Run on dev at both viewports: no page errors, every shader compiles. The haze was on but the smoke's veil darkened the sky to a deeper blue; #2923 makes it pale toward a milky grey-brown. Phone (Light) cost of T-4180: same 163 programs, +0.3% triangles, +4 draws, heap +4 MB.

Before (no T-4180) · dev after #2909/#2911 · with #2923, phone:

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/52b15a7f61cfd841d03541e22c10bddc152d0c8f/evidence/T-4180/phone-court.png?raw=true" width="640">

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/52b15a7f61cfd841d03541e22c10bddc152d0c8f/evidence/T-4180/phone-state.png?raw=true" width="640">

Desktop, top to bottom the same three:

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/52b15a7f61cfd841d03541e22c10bddc152d0c8f/evidence/T-4180/desk-court.png?raw=true" width="640">

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/52b15a7f61cfd841d03541e22c10bddc152d0c8f/evidence/T-4180/desk-lake.png?raw=true" width="640">
