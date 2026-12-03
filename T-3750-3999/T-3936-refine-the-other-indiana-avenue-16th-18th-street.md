---
id: T-3936
title: Refine the other Indiana Avenue 16th-18th Street drafts in place (sheet 20, Robinson 1886 plate 10, the Blue Book): 1601, 1615, 1619, 1637, 1641, 1703, 1713, 1727, 1735, 209 E. 16th, the ice-cream works and the alley buildings
state: open
epic: SOUTH_TIME
requested_by: owner
seen: true
effort: S
legacy_id: null
parent: T-3841
opened: 2026-11-30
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

Refine the other Indiana Avenue 16th-18th Street drafts in place (sheet 20, Robinson 1886 plate 10, the Blue Book): 1601, 1615, 1619, 1637, 1641, 1703, 1713, 1727, 1735, 209 E. 16th, the ice-cream works and the alley buildings.

Piece 2 of 4 of **T-3841 — Refine the Indiana Avenue background drafts in place, 16th to 22nd Street (the T-3009, T-3019 and T-3151 houses and stables): property-specific silhouettes, openings and materials from their sheets, Robinson 1886 and the directories, each house's draft tier lifted**, split because the parent needed more than one run's demonstration to be done. The parent keeps the full ask and its links; this ticket owns one slice of it.

## SPLIT WHILE WORK STOOD ON THE PARENT

When T-3841 was split (2026-12-01T03:14:21.024Z), this was already on it. Read it before you claim this piece, and check the PR list for a branch that has already taken it:

- claim — taken 9m ago, run 11/30/2026, 9:04:53 PM CT (https://github.com/kevinrhaas/polecat-platform/actions/runs/46561905768) — held by the run that split it
- branch `steward/t3841-1623-indiana-cross-plan` — the splitter's own

The run that split it (https://github.com/kevinrhaas/polecat-platform/actions/runs/46561905768) may be working one of the pieces now.

**Acceptance:** Refine the named houses, row, works and alley buildings under their existing IDs, with a per-building account of the July 1904 outline, storeys, materials and openings supported by the two maps and directory. Retain explicit reconstruction where the sources end. Compare front, oblique, rear and roof views through the published 1904 entry point at 1280×800 and 390×780, record load and rendering costs, and pass the project gate.

**Source reading, 3 December:** At 1703 Indiana the alley shed's two wings are one brick footprint. Sheet 20, columns 1810–2160 and rows 3850–4490, shows the narrow northern range marked 1, the wider southern range marked 2 and SHED, and the circle roof symbol on both. The existing draft gives both ranges two storeys and gables. Its local v axis points south, so r2 is the low northern range. At the 1601 corner the five-storey 1911 tin shop postdates the scene. Preserve the Robinson row at that corner.

**Released 2026-12-02** (claim of interactive queue session 2026-12-03 12/2/2026, 9:27:13 PM CT): Sheet 20 inspection confirmed the 1703 alley shed north wing is one storey and the south two. The local correction regenerated its 23,976-byte web GLB and the draft consistency check passed. Mobile /1904/ scene readiness timed out at 240 seconds on two attempts. No code committed or PR opened. The block-wide refinements and required browser and full-gate evidence remain outstanding.

**Released 2026-12-02** (claim of interactive queue session 2026-12-03 12/2/2026, 9:43:34 PM CT): Rechecked on dev 1fd4ad2. Playwright 1.56.1 and Chromium 141 entered the published 1904 scene at Light on 390x780. A corrected alley camera at local (1332,-3083,5) looking toward (1326,-3103,3) visibly shows the low north wing and taller southern body at 1703. The desktop 1280x800 Full run reached scene readiness at 189 s but did not deliver a usable view within the 600 s project command budget. The native smoke accepts a pushed Git ref and stage/viewport only; its stage 14 checks the buildings in the registry and does not record the required house views. The local liberty correction passes dataset validation (0 errors), compiled liberties and the independent map check. The full gate and remaining block refinements are incomplete. Original and updated patches preserved in workspace scratch; updated patch SHA256 3dad5512f0519452ae7c3fb16c30a1a69e9da176d7a18e3e56f9ffa9cecc66f9. No code push or merge.
