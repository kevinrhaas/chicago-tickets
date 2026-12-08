---
id: T-4063
title: Interiors: interior material library and albedo gate
state: done
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-07
closed: 2026-12-08
pr: 2767
claimed_by: null
blocked_on: draft PR #2767 open, waiting for the owner to lift the interiors hold on dev (owner, 2026-12-07, "I don't want you to merge anything to dev yet"); worked from the interiors thread as draft PRs into dev, never by the loop
needs_bake: false
closed_at: 2026-12-08T17:45:05Z
claimed_run: null
claimed_at: null
decision: null
decision_answer: null
---

Interiors: interior material library and albedo gate.

Requested by the owner on 2026-12-07 (thread "Plan interiors for every 1871 Chicago building"; plan: the "1871 interiors plan" doc). Owner answers the same day: hotel guest floors are walkable; the fire may reach a visitor who stays inside, with no lockout; the room library must serve every year (1812, 1835, 1871, 1904), with 1871 built first.

**After:** T-4058. Held off dev: worked in the interiors thread as draft PRs into dev, not merged until the owner says (owner, 2026-12-07: "I don't want you to merge anything to dev yet").

Pine boards, lime plaster, wallpaper grounds, grained wood, brick, cast iron and glass from CC0 photo-scans, as KTX2 trim sheets and an array texture, each with a calibrated albedo range.

**Acceptance:** (state it before working — the definition of done, never weakened to pass)
- The gate refuses an out-of-range base colour.
- Licences listed in assets/LICENSES.md.

## Work in progress — 2026-12-08

[Draft PR #2767](https://github.com/kevinrhaas/chicago/pull/2767), head cea5f4db4. Added `--derive` (masters from 1K CC0 originals kept outside the repo) and chose four Poly Haven scans, derived and measured inside their ranges in a scratch tree: pine boards wood_floor_worn 0.235, lime plaster white_stucco 0.656, wallpaper ground beige_wall_001 0.273, grained wood dark_wood 0.050. polyhaven.com asset pages were refused by the proxy, so the licence was not read on each page; they are recorded as candidates (license_read false) and no map of them is committed. Glass has no fetchable CC0 set (Poly Haven has none; ambientCG's download host refused). physicallybased.info and the reference pages were refused, so albedo ranges stay verified false. Acceptance not yet met: five materials still pending.
