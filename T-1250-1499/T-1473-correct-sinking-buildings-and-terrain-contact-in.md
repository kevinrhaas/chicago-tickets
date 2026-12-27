---
id: T-1473
title: Correct sinking buildings and terrain contact in the Unreal preview
state: done
epic: PIPELINE
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: T-1356
opened: 2026-09-20
closed: 2026-12-27
pr: 3386
claimed_by: null
blocked_on: Current Unreal-capable executor and fixed source/terrain snapshot with web comparison; not claimable by the remote web worker
needs_bake: false
closed_at: 2026-12-27T10:25:50Z
claimed_run: null
claimed_at: null
decision: null
decision_answer: null
---

Owner-reported defect, 2026-09-20: multiple Unreal buildings sink into the ground. Parent: T-1356. This is a placement bug, separate from the corrected garden fence yaw bug in T-1464.

**Executor: LOCAL / QUALIFIED UNREAL ONLY.** Hold until the current executor can import, render and test the pinned source snapshot. T-1464's fresh project is a valid starting point; bundle automation is not a prerequisite to diagnose this bug. Remote web workers must not claim it based only on access to Python.

## Acceptance — measured correction of the repeated placement defect

1. Inventory the reported class of sinking structures and select named examples on flat ground, slopes, long footprints, fort/garden boundaries and waterfront anchors. Save source ids, coordinates, transforms, mesh bounds, terrain/epoch hashes and comparable web/Unreal views. Separate intended foundations from lost doors, floors or walls. Compare source mesh origin, unit/axis conversion, pivot, terrain sampling and actual rendered terrain; do not presume a universal Z offset is correct.
2. Review the current lowest-of-25-footprint anchoring: it fixed downhill floating but can bury uphill geometry. Preserve correct yaw/zero pitch/roll. Decide a shared, explicit terrain-contact policy for each affected structure type, including footing/plinth or terrain fit only where justified. Preserve water anchors and avoid relocating a whole town merely to hide one defect. Historical geometry changes carry normal confidence/license/provenance rules and shared generator changes, not unexplained Unreal-only edits.
3. Correct the systemic cause and regenerate a bounded representative group, recording remaining affected ids for a same-band successor if needed. Check entry thresholds, ground-floor visibility, wall collision, nearby road grades and bank transitions in normal walking. Verify no new floating structures or tilted fences. Add a regression check measuring the specific failure, not merely restating the placement formula.
4. Package and compare the named viewpoints/routes with the fixed source revision. Record before/after images, measured contact offsets, normal movement and known exceptions. Reuse the corrected policy for later roads/flora imports. Do not close because one screenshot looks better or claim full-town repair if exceptions remain.

**Budget exception:** Owner explicitly requested separate build, placement, flora and navigation follow-ups; roads remain T-1360.

## Completion note (PRs 3380 and 3386)

The 1835 buildings in the Unreal preview no longer sink. They stand where the web town stands them, and a walker can cross the bridges.

### The web, Unreal before, and Unreal after
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/6fc3c983dd06540b1705e263f334408308018233/evidence/unreal-2026-12-26/ground/T-1473-before-after.jpg?raw=true" width="900" alt="The Green Tree, the fort and the bridge approach: the web, Unreal before the fix and Unreal after it">

**Three causes, three fixes**
- **The ground.** Unreal had swapped in a coarse copy of the ground for collision: 251 of its 1,303,760 triangles. Buildings stood on one surface and the visitor walked on another, metres apart in places. The full ground is now kept.
- **The placement.** Each kind of building now follows the web's own rule for meeting the ground. Before, all of them were set on the lowest of 25 points, which buried uphill sides.
- **The bridges.** Bridges, piers and the fort's parade are modelled with their faces down, and Unreal's walker slides over such a floor. The importer turns 99,044 of those faces up in its own copy. The committed models do not change.

| Check in the packaged app | Result |
|---|---|
| Walk from the Sauganash over the South Branch bridge to the Green Tree's door, 301 m | 9 of 9 stops |
| Feet on the bridge deck | 2 cm above it at all 42 samples |
| Feet on the ground | 1 cm below to 3 cm above |
| 756 buildings on land, measured in the engine | within 5 cm at their feet, apart from the 8 below |

`tools/check_unreal_ground_contact.py` runs in the gate and fails if a building sinks, a door is buried or a floor faces down.

**What remains, the same in the web town:** the fort's palisade (1.25 m at the north-west bastion), the Green Tree's boarding range (0.20 m), the doors of three reconstructed houses (T-3605), the fort's wash house, Beaubien's barn, and the Chappel infant school. These need changes to the buildings' own data, not to the Unreal import. Each is listed with its limit in `renderers/unreal/Scripts/ground_contact.py`.

The native 1835 preview still has plain ground and no streets or plants. Those are T-1360 and T-1474.
