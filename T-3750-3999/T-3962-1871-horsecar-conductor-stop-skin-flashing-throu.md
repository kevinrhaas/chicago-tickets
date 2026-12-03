---
id: T-3962
title: 1871 horsecar conductor: stop skin flashing through the jacket from behind
state: done
epic: META
requested_by: owner
seen: false
effort: S
legacy_id: null
parent: null
opened: 2026-12-02
closed: 2026-12-02
pr: 2625
claimed_by: interactive Chicago 4D session
blocked_on: null
needs_bake: false
closed_at: 2026-12-03T04:37:34Z
claimed_run: null
claimed_at: 2026-12-02T17:09:11.201Z
decision: null
decision_answer: null
---

1871 horsecar conductor: stop skin flashing through the jacket from behind.

The owner reports intermittent skin flashes when walking behind the moving 1871 vehicle. The horsecar conductor is the likely figure (T-3868). Check the rear and rear-quarter views at the near and far crew detail levels, including while passing between them. The jacket should cover the torso throughout, and the hands, face and intended garment openings should remain intact.

## Implementation checkpoint

A CPU raster comparison of the dressed model checked 864 sampled views per detail level across LOD 1–3, with idle and walking clips. In the measured jacket area, LOD 1 went from 276 skin-over-coat pixels to zero, and the other two levels stayed at zero. No newly uncovered background pixels were found. The cloth worker parity test and JavaScript syntax check passed. The game-camera pass and full gate still need a complete checkout: the local publish step stopped at the missing Glessner recovery manifest and other project assets. No app commit was made.

[Patch](../evidence/T-3962/1871-horsecar-jacket.patch), based on `chicago@2d03ec22727bf4a888a93dcedde30aab910d0686`.

## Delivery

[PR #2625](https://github.com/kevinrhaas/chicago/pull/2625) targets `dev`. It carries the checkpoint patch and is awaiting the GitHub gate.
