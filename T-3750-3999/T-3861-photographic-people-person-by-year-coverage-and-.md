---
id: T-3861
title: Photographic people: person-by-year coverage and a reusable six-view intake command and page
state: done
epic: RENDERING
requested_by: owner
seen: false
effort: S
legacy_id: null
parent: null
opened: 2026-11-28
closed: 2026-11-29
pr: 2478
claimed_by: interactive photo-likeness session (own claim renewal) 11/29/2026, 12:59:59 AM CT
blocked_on: null
needs_bake: false
closed_at: 2026-11-29T09:42:24Z
claimed_run: null
claimed_at: 2026-11-29T07:00:01.447Z
decision: null
decision_answer: null
group: T-3860,T-3861
---

Photographic people: person-by-year coverage and a reusable six-view intake command and page.

Owner approved the person-by-year photographic-coverage follow-up on 29 November 2026. Reuse the existing photo_face.py, six-view full-head baker and historical portrait bank; no duplicate import pipeline and no per-person tickets.

**Acceptance:**

- One documented command and one usable page enumerate named-photo coverage for 1812, 1835, 1871 and 1904, distinguishing a person's own portrait, owner-selected reference, labelled stand-in, and missing photographic mapping. A generic photographic face never counts as a historical likeness.
- Show exact person/year bindings, source date versus scene age, original source/rights, reference lineage, active versus archived assignments, and known stored portraits not yet mapped, including Robinson and Shabbona. Do not infer identity links from names alone or use unapproved source rights.
- The same page explains and prepares the existing intake command for supplied reference views. Support the agreed six-view template while retaining the existing four-view workflow. Generated unseen angles remain explicitly reconstructed; validate inputs before changing assets.
- Validate the report against current committed data and verify the intake with an existing owner-authorized reference in isolation. Report gaps and absent source files explicitly, without promising perfect unseen features or silently substituting another person.
- Required native checks and relevant desktop/mobile browser verification pass; commit the report, documentation and implementation with provenance intact.


## Implementation review — frozen source b7e764 (29 November 2026, Chicago)

`python3 tools/photo_people.py` now builds the standalone person/year coverage and intake page; desktop and mobile operator-page checks pass with zero browser errors. The existing importer accepts six separate views or a six-view sheet, keeps the original four-view path, validates before writes, and retains reviewed marks and the exact fitted-head file when requested. The full Dorothy six-view import reproduced the approved tracked outputs; its importer and every Dorothy path remain exact in the final candidate. [Execution and compatibility receipts, page and app gallery](https://github.com/kevinrhaas/chicago-evidence/blob/5c91a34a844ece493217717da49da18bac225dce/evidence/photo-likeness-T-3860-T-3861/README.md).

Coverage is explicit: 1904 has 20 own historical portraits, four owner references and five labelled stand-ins (29 mapped records, 28 active); 398 compiled people have no personal mapping. Earlier scenes have no personal photographic mappings. Robinson and Shabbona are recorded as unmapped research candidates with source/use/age limits. Generic photo-library coverage is not represented as an individual historical likeness.

Release qualification is continuing before dev merge; the ticket remains claimed until the concrete PR is open.
