---
id: T-4962
title: People: the maid's bodice neckline is pushed out through her apron strap by a later collar tuck (tuckUnder keeps a flipped normal)
state: open
epic: META
requested_by: steward
seen: false
effort: M
legacy_id: null
parent: null
opened: 2027-01-02
closed: null
pr: null
claimed_by: null
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: null
decision: null
decision_answer: null
---

People: the maid's bodice neckline is pushed out through her apron strap by a later collar tuck (tuckUnder keeps a flipped normal).

**Acceptance:** (state it before working — the definition of done, never weakened to pass)

## Found 2027-01-02 (round 15, while fixing T-4729's collar check)

In human-collar.js dressCollars, an earlier tuckUnder can pinch a garment's rim points (shared by its outer face and its cut cap); renormal then swings the rim's averaged normal inward, and a later tuckUnder on the same under piece, which keeps a normal up to -0.2 against the skin's way out, reads the over cloth as behind it and pushes the rim up to `max` out through it. The 1812 private's coat under his collar was fixed in PR #3597 by an `asCut` layer option (the tuck reads the normals as cut). Mary Reynolds's bodice neckline has the same latent fault: it is pushed about 4.6 mm out through her apron strap in a later tuck. Applying the fix generally changes her and tips test_human_neckwear_motion (Mary LOD0 reach-up, white_collar lift 25.0% -> 30.8% vs bound 25%), so it needs her collar's lift looked at with it. Not yet checked on pictures.
