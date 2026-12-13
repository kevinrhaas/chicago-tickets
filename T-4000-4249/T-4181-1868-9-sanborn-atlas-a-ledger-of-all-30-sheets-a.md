---
id: T-4181
title: 1868-9 Sanborn atlas: a ledger of all 30 sheets and every sheet registered against the 1871 town's drawn streets
state: done
epic: PAPERS
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-13
closed: 2026-12-13
pr: 2913
claimed_by: run 12/13/2026, 12:10:56 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-13T23:14:33Z
claimed_run: null
claimed_at: 2026-12-13T18:10:57.096Z
decision: null
decision_answer: null
---

1868-9 Sanborn atlas: a ledger of all 30 sheets and every sheet registered against the 1871 town's drawn streets.

Filed on the owner's word, 2026-12-13 (thread "Assess finishing the 1868-69 Sanborn tracing", decision card "File which Sanborn tickets into the 1871 band?": "All three (register, trace, draw)"). One of three, worked in order: T-4181 register, T-4182 trace, T-4183 draw. They extend T-4059 (#2766), T-4060 (#2768), T-4085 (#2784) and T-4113 (#2796) and redo none of them.

What dev had on 2026-12-13 (3cc9a921b): readings on sheets 9, 10 and 14 only (186 + 136 + 74 = 396 in `data/traces/sanborn_1868_9/readings.json`). They are not full tracings: T-4085 cast rays from each EXISTING 1871 building's centre to the nearest walls, so each reading is the main block round a building the town already draws. Buildings the sheet draws where the town has none, wings and L-shapes, lot widths, printed firm names (357 of 396 have no use) and street numbers were never read. T-4113 changed storeys and brick or frame on generated forms; no footprint changed. Sheets 3, 8, 11, 12 and 13 were fetched at 2000 px and not registered. Source record: `data/sources/sanborn_1868_9_chicago_insurance_map.json` (public domain; holder: "No known copyright restrictions. No known restrictions on use."). Scans are never committed; work from scratch copies and delete them, as T-4060/T-4085 did.

The survey is 1868-9, two to three years before October 1871: a reading is `inferred` for 1871, never `attested`; buildings raised or altered 1869-71 are checked against photographs, Edwards 1871 and newspaper notices, not overwritten.

## What to do

- **Ledger.** One row per printed sheet (1-30) plus the index: canvas and IIIF service, scale (sheets 20-25 smaller), coverage as the sheet itself letters it, insets and specials as separate areas, fetch date and checksum of the scratch copy, registration controls and residuals, trace status. Keep the source record (what the sheet shows) apart from the 1871 interpretation.
- **Registration against the streets the town draws.** `tools/register_sanborn_1868_9.py` only takes crossings from an 8 x 8 list of arterials in `data/context/1871/plan.json` (57 streets). The town now names South Water, Market, Kinzie, North Water, Cass, Rush, Michigan Street and many more through `data/context/1871/street_names_1871.json` (the streets `generators/city_1871_emit.py` emits). Let the tool take a crossing of any two named drawn streets, so sheets 3, 8 and 11 (and 12 if two crossings can be found) register without outside maps. Where a sheet still has fewer than four controls, use a separately verified period control (the 1863 Flower / 1868 Van Vechten maps in UChicago's "Before and After the Fire" set, a depot plan for sheet 12) or record it for manual review; never force a fit.
- **Accuracy as it is.** Downtown streets in the plan are 1870-map readings (RMS about 16-19 m), so dev's fits read 3-16 m on held-out checks, one or two lot widths. Report per-sheet RMS and held-out residuals, check overlapping sheets against each other, and note where a block-face local fit is needed in T-4182/T-4183.

**Acceptance:** (state it before working — the definition of done, never weakened to pass)
- A 30-row ledger committed beside `registration.json`, every row with its status and, for an unregistered sheet, the reason in a sentence.
- Every sheet that has four or more well-spread controls in the drawn streets is registered, with residuals and a held-out check; the count of registered sheets and their RMS in this ticket's completion note.
- `register_sanborn_1868_9.py --check` and `--self-test` pass; no exterior, lot or interior changes in this PR.
- An overlay picture per newly registered sheet (sheet over the town's streets), rendered in the PR body and in the completion note.

## Completion (PR #2908)

19 of 30 sheets registered (22 fits) against the streets the 1871 town draws by name; 11 not, each with its reason in `data/traces/sanborn_1868_9/ledger.json`. Held-out residuals mostly 1-5 m (sheet 10 at 11 m, lumber sheet 20 at 15 m); 13 crossings picked on two sheets agree within 2.4-14.3 m. readings.json unchanged, so nothing in the town moves. The owner asked on 2026-12-13 that the 11 unregistered sheets be registered too; that work is in T-4182.

Before: sheets 9, 10 and 14 only were registered. After: the town's drawn streets (red) over each newly registered sheet:

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/87ef3c547dca0b379abd8fadae255e817435872a/evidence/T-4181/s01.png?raw=true" width="640" alt="s01.png">
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/87ef3c547dca0b379abd8fadae255e817435872a/evidence/T-4181/s02.png?raw=true" width="640" alt="s02.png">
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/87ef3c547dca0b379abd8fadae255e817435872a/evidence/T-4181/s03.png?raw=true" width="640" alt="s03.png">
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/87ef3c547dca0b379abd8fadae255e817435872a/evidence/T-4181/s04.png?raw=true" width="640" alt="s04.png">
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/87ef3c547dca0b379abd8fadae255e817435872a/evidence/T-4181/s05.png?raw=true" width="640" alt="s05.png">
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/87ef3c547dca0b379abd8fadae255e817435872a/evidence/T-4181/s06.png?raw=true" width="640" alt="s06.png">
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/87ef3c547dca0b379abd8fadae255e817435872a/evidence/T-4181/s07.png?raw=true" width="640" alt="s07.png">
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/87ef3c547dca0b379abd8fadae255e817435872a/evidence/T-4181/s08.png?raw=true" width="640" alt="s08.png">
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/87ef3c547dca0b379abd8fadae255e817435872a/evidence/T-4181/s11.png?raw=true" width="640" alt="s11.png">
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/87ef3c547dca0b379abd8fadae255e817435872a/evidence/T-4181/s15.png?raw=true" width="640" alt="s15.png">
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/87ef3c547dca0b379abd8fadae255e817435872a/evidence/T-4181/s16.png?raw=true" width="640" alt="s16.png">
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/87ef3c547dca0b379abd8fadae255e817435872a/evidence/T-4181/s17.png?raw=true" width="640" alt="s17.png">
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/87ef3c547dca0b379abd8fadae255e817435872a/evidence/T-4181/s20.png?raw=true" width="640" alt="s20.png">
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/87ef3c547dca0b379abd8fadae255e817435872a/evidence/T-4181/s26.png?raw=true" width="640" alt="s26.png">
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/87ef3c547dca0b379abd8fadae255e817435872a/evidence/T-4181/s27.png?raw=true" width="640" alt="s27.png">
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/87ef3c547dca0b379abd8fadae255e817435872a/evidence/T-4181/s29.png?raw=true" width="640" alt="s29.png">
