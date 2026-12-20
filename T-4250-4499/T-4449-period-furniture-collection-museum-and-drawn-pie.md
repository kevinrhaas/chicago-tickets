---
id: T-4449
title: Period-furniture collection: museum and drawn pieces made 3D for the 1871 and 1904 rooms
state: done
epic: SOUTH_TIME
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-19
closed: 2026-12-19
pr: 3085
claimed_by: run 12/19/2026, 7:34:18 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-20T04:33:09Z
claimed_run: null
claimed_at: 2026-12-20T01:34:19.750Z
decision: null
decision_answer: null
---

Kevin, 2026-12-18/19 (thread "Assess Tripo and AI 3D for higher fidelity"): build a first, polished
collection of period furniture for every era's rooms with recolourable parts, made by TRELLIS.2
image-to-3D on our own L4 machine ("1871 first, then decide"; the 1904 pass to include the Prairie
Avenue and Glessner house pieces); pieces with no museum photograph start from an AI-drawn
reference marked reconstructed (card "AI-drawn reference, marked reconstructed").
Kevin, 2026-12-20: "Merge to dev".

**Scope.**
- 125 generated pieces in `interiors/furniture/generated` and `interiors/furniture/models.json`
  (`glb`: file, source, credit, size, turn, regions): 1871, 22 from public-domain museum photographs
  (Art Institute, Met, Smithsonian) and 49 from AI-drawn references; 1904, 8 museum pieces and 46 drawn.
- Drawn only on computers (not a phone or the Light tier); the procedural model stays as the fallback.
- The GLBs (about 65 MB) are fetched from the media host the audio uses (R2, content-addressed
  `media/<sha256>.glb`), not from the site, which is at its size budget.
- Soft beds (Kevin, 2026-12-20, "absurdly square"): rounded mattresses and pillows; coverlets lie on
  the mattress of a squashed bed.
- Tools: `tools/ai3d_pilot` (L4 batch, polish, wiring), `tools/stamp_furniture_media.py`,
  `.github/workflows/chicago-4d-furniture-host.yml`.

**Acceptance:**
- Every generated piece has its GLB, source, credit and a procedural fallback; the media name matches
  the file (`tools/test_interiors_models.mjs`).
- Every hosted object reads back from the public address with its full SHA-256 and CORS for the
  production and dev origins.
- AI-drawn pieces are recorded as reconstructed (docs/LIBERTIES.md), never as evidence.
- Gate green; phone (390x780) unchanged (procedural furniture).

**Completion note (2026-12-20, PR #3085).** 125 pieces wired (1871: 22 museum, 49 drawn; 1904: 8 museum,
46 drawn), hosted on the media host as `media/<sha256>.glb` (run 50565773186 read all 125 back), soft
beds. Kimball house, 1801 Prairie Avenue, 1904, on a computer; left today's procedural furniture, right the collection:

![parlor](https://github.com/kevinrhaas/chicago-evidence/blob/main/evidence/T-4449/parlor.jpg?raw=true)

![library](https://github.com/kevinrhaas/chicago-evidence/blob/main/evidence/T-4449/library.jpg?raw=true)

![dining](https://github.com/kevinrhaas/chicago-evidence/blob/main/evidence/T-4449/dining.jpg?raw=true)

Soft beds, before and after:

![beds](https://github.com/kevinrhaas/chicago-evidence/blob/main/evidence/T-4449/beds.jpg?raw=true)

Leftovers: the drawn 1904 sideboard is far smaller than its slot; umbrella stand, washstand, water closet,
wine bin and spittoon keep their procedural models.
