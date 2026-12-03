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

2026-12-02 — Original Edwards OCR retrieved by [CI extraction](https://github.com/kevinrhaas/chicago/actions/runs/46975684815); 732 named firms and numbering unchanged. Raw 211 headings/752 observations include false headings (e.g. Wyoming and ad copy), rejected as final weights. Face endpoint drift from concurrent dev requires verification; no non-coordinate changes accepted. Added conservative observed-heading filter and synonym normalization, broader classified-address fallback with source samples and deduplication, and spatial adjacency guard for off-face fronts. Temporary evidence workflow now checks exact named firms/numbering/non-coordinate fields and reports endpoint drift (<2m bound for diagnosis). No generated dataset committed yet. Current head `6b84a8d3378e2e9759ba3fc2928532a92804d27f`; [extraction](https://github.com/kevinrhaas/chicago/actions/runs/46990073553), [gate](https://github.com/kevinrhaas/chicago/actions/runs/46990073541), [moving frames](https://github.com/kevinrhaas/chicago/actions/runs/46990073663) pending. No reviews or unresolved threads reported; branch protection requirements not independently exposed. Local clone DNS unavailable. Audit actual extraction samples/counts, preserve named assignments, regenerate dataset, validate all tiers/desktop/phone memory and remove temporary workflow before readiness. Retain draft and existing claim; no merge.

2026-12-02 — [Revised original OCR extraction](https://github.com/kevinrhaas/chicago/actions/runs/46990073553) succeeded, 65 → 92 locally observed headings, 1,771 citywide sampled observations; 732 firms, numbering and non-coordinate fields unchanged; maximum endpoint drift 1.4003 m, still requires acceptance review. Crockery and queensware are supported by printed pp. 995 and 1005. [Artifact](https://github.com/kevinrhaas/chicago/actions/runs/46990073553/artifacts/15664562245) retained. Actual source examples still exposed false ad fragments (Ice Dealers, Wines and Liquors); new draft head `e309c70647e60ae2b0117bc9c6898dd8c23c76fc` applies a stricter shared name/office/ad filter solely to weights, records OCR SHA-256, and retains up to eight source examples per trade. Normalizes two overlapping categories. This is deliberately conservative, not a census; audit revised counts and samples before committing regenerated dataset. Prior-head moving frames and upload-release succeeded; new head needs all checks and visual/phone memory validation. No review submissions or threads returned; branch rules not independently exposed. Local git DNS still unavailable. Retain claim and draft.

2026-12-02 — [Original OCR extraction at e309c70](https://github.com/kevinrhaas/chicago/actions/runs/46994366689) succeeded. Source SHA-256 `411b10581b7a34d28d2fcee5c4b526ac724debbc4088f232bcd72804d9cb0aed`; 89 local headings (previously 65), 97 citywide fallback categories and 1,731 deduplicated classified trade/address observations on 110 distinct street spellings. Reviewed source examples across categories, including crockery (pp. 1005, 1038–1039) and queensware (p. 995); source samples are not a complete census and cross-category listings remain possible. [Regenerated artifact](https://github.com/kevinrhaas/chicago/actions/runs/46994366689/artifacts/15666997051). Committed draft dataset recovered from generator-logged exact fields and face deltas (a2957f9); original 732 named firm records, numbering and non-coordinate face fields are unchanged. The 26 affected faces touch Randolph Street; max regenerated endpoint delta 1.400321 m, still requires visual assignment review. New head `98c01e6b12247b633bafe2f439bd084af9122d3a` adds a strict byte-for-byte regeneration comparison (no tolerance); [extraction](https://github.com/kevinrhaas/chicago/actions/runs/47003564568), [gate](https://github.com/kevinrhaas/chicago/actions/runs/47003564602) and [moving frames](https://github.com/kevinrhaas/chicago/actions/runs/47003564585) queued. Prior head all eight gate parts, aggregate, moving frames and upload-release succeeded, not transferable. No submitted reviews/threads; required review policy and content build not independently verified. Need final exact regeneration, representative actual near/far scene counts, assignment/geometry audit and desktop/phone memory comparison before readiness. Local clone DNS unavailable; retain claim and draft.
