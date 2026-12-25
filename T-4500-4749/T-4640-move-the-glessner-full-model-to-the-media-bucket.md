---
id: T-4640
title: Move the Glessner full model to the media bucket
state: claimed
epic: META
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-25
closed: null
pr: null
claimed_by: run 12/25/2026, 7:46:21 AM CT
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: 2026-12-25T13:46:22.218Z
decision: null
decision_answer: null
---

The published site is at its size budget (795 of 798 MiB) and cannot grow past about 815 MiB as it is hosted
(docs/SITE-BUDGET.md §§ 19-20). Owner, 2026-12-25: move large files to the media storage, using the bucket we
already have at its current address; no DNS change, nothing bought.

The first file is Glessner House's as-built full model (34.0 MiB, the largest single file of the site).

**Acceptance:**
- The deployed site no longer carries `data/gltf/glessner_house__as_built_1887.glb`; the size gate counts the
  tree without it.
- A visitor at Full detail in 1904 gets the same model, byte for byte, from the media bucket: read back with
  its hash, the right content type, a long cache header, and CORS for both the production and the dev origin.
- The bucket's address is one setting (`tools/audio-hosting.json` `public_base`).
- If the bucket refuses, rate-limits or serves other bytes, the house is still drawn, from its Light model on
  the site, and the page says so in its problems list. Nothing else in the year changes.
- A kept offline year still holds the full model.
- Localhost, the gate and the smoke harnesses run without the bucket.
