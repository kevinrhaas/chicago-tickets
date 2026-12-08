---
id: T-4102
title: Exteriors 1871: draw small buildings, low roofs and stoops so their interiors can be entered
state: done
epic: TOWN
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-07
closed: 2026-12-08
pr: 2764
claimed_by: null
blocked_on: draft PR #2764 open, waiting for the owner to lift the interiors hold on dev (owner, 2026-12-07, "I don't want you to merge anything to dev yet"); worked from the interiors thread as draft PRs into dev, never by the loop
needs_bake: false
closed_at: 2026-12-08T17:45:05Z
claimed_run: null
claimed_at: null
decision: null
decision_answer: null
---

Exteriors 1871: draw small buildings, low roofs and stoops so their interiors can be entered.

Requested by the owner on 2026-12-07 (thread "Plan interiors for every 1871 Chicago building": asked whether to file a held ticket to fix how these buildings are drawn, to run after the dev hold lifts, the owner answered "File the ticket").

**After:** T-4082. Held off dev: worked in the interiors thread as draft PRs into dev, not merged until the owner says (owner, 2026-12-07: "I don't want you to merge anything to dev yet"). This changes how about 20,000 buildings look from the street, so every changed kit is shown to the owner before and after.

**Found by the interiors generators (2026-12-07; docs/INTERIORS.md in draft PRs #2749, #2750, #2752).** Of the town's 59,045 buildings, 56,442 plan an interior. The rest, and the roofs below, come from how dev's instancing scales a kit template to a small footprint:
- 1,218 stables have eaves of 2.8 to 3.4 m, so their doors are drawn from 1.58 m high.
- 812 industrial_sheds are an 18 m template scaled to 5 to 6.5 m, so their loading doors are drawn from 0.49 m wide.
- 566 brick_rowhouses have three storeys in walls of 6.6 to 7.7 m, under 2.5 m floor to floor.
- 4 villa_hips, 1 warehouse and 2 factories have a front door drawn under 0.58 m.
- 17,535 timber_cottages, timber_hips and brick_cottages have roofs too low to stand under: most give no strip 0.75 m wide with 2 m of clear, the rest are under 2.25 m at the ridge. Whether each kind of 1871 house had a usable garret is decided from evidence, not to make the numbers.
- A house's front door is drawn at grade while its stoop or porch climbs to a landing 0.34 to 1.36 m high (`entrance()` in `generators/city_context_emit.py`); the door and the principal floor rise to the landing, or the stoop goes.

**Acceptance:** (state it before working — the definition of done, never weakened to pass)
- Every 1871 building whose kit is planned has walked doors at least 0.58 m wide with a 1.9 m head and storeys at least 2.5 m floor to floor, and the interiors tests plan it.
- Roof pitches change only where the evidence for that kind of 1871 house says it had a room under the roof; the change is cited.
- Every front door stands at its stoop's landing.
- The owner approves before-and-after views of each changed kit.

**Owner approval (2026-12-07):** Kevin approved the before-and-after views of every kit for draft PR #2764 ("Yep", in the interiors thread, answering whether the redrawn buildings look right to keep).

**Owner answer (2026-12-08):** Kevin: "Yes cottages at one and a half are ok, nothing too low to stand in should be possible all buildings should be able to be walked into"
**Share chosen (2026-12-08, draft PR #2764):** half the frame cottages (7,776 of 15,904), chosen by a hash of each building's id (`share_by_id: 0.5` in kit-recipe.json), drawn at one and a half storeys with a gable window and a garret; no source counts 1871 cottages by storeys and the Landmarks reports give both forms without proportion.
