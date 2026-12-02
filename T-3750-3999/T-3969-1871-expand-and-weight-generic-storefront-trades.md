---
id: T-3969
title: "1871 generic storefronts: expand trades and weight assignments by historical directory frequency"
state: claimed
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: T-3803
opened: 2026-12-02
closed: null
pr: 2633
claimed_by: interactive ChatGPT
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: 2026-12-02T20:25:00Z
decision: null
decision_answer: null
---

Owner approved 2026-12-02: broaden the generic storefront selection and weight the distribution by actual frequency in Edwards' 1871 directory. Existing directory_fronts.json has 65 unique generic trade headings, 16 per street; build_1871_directory_fronts.py truncates the classified counts and city-signs-1871.js chooses uniformly from them.

**Acceptance**

- Re-extract classified commercial entries from Edwards' 1871 directory (edwardsannualdir141871chic OCR), keeping observed counts by trade and street and a citywide fallback for unlisted faces. Audit OCR, duplicates, malformed headings and address parsing; normalize equivalent categories and retain source provenance and reproducible counts. Use genuine directory categories, including crockery/queensware where supported; do not force unsupported trades or fabricate weights.
- Remove the arbitrary 16-per-street cap, substantially increase the legitimate diversity beyond 65 if source evidence permits, and document before/after category counts and frequency distributions. Use deterministic weighted selection based on the observed counts, with clearly documented fallback for sparse streets and a guard against identical adjacent signs. Avoid visually implausible non-storefront classifications; preserve the actual named business assignments and historical numbering.
- Regenerate the committed dataset through its generator; cover near and far signs and full/balanced/light. Test weighted sampling against known fixtures, deterministic repeatability, fallback, adjacency, preservation of documented businesses and representative actual scene counts. Include desktop/phone views and verify no material memory/draw regression.

## In progress — 2026-12-02

Draft PR #2633 implements uncapped extraction of deduplicated classified counts on researched faces, weighted deterministic selection with adjacency guard, and regression assertions. Standalone sampling smoke with 8:1:1 fixture yielded 2429/290/281 in 3000 draws. Original Internet Archive OCR text is not available in this execution session; regenerate and audit the dataset, validate citywide fallback scope and run browser and CI gates before readiness. Existing dataset is unchanged, so this draft must not be treated as complete.

## Work in progress — 2026-12-02

[Draft PR #2633](https://github.com/kevinrhaas/chicago/pull/2633). Recovered existing draft PR #2633, with deduplicated classified counts on researched faces and weighted deterministic selection. Local DNS and direct web retrieval of the Internet Archive OCR were unavailable. Added temporary, read-only CI extraction job (head fdf443f, run 46963892758) to fetch the public-domain original, regenerate the dataset, verify unchanged firms/faces/numbering and emit observed counts plus artifact. Still queued; no weights or data changes claimed yet. Review source quality, expand fallback beyond sampled downtown streets as supported, fix adjacency for off-face rows, and remove the temporary workflow before ready/merge. Desktop/phone and gate still pending.
