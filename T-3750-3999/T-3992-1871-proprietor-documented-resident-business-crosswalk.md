---
id: T-3992
title: "1871 link historical business proprietors to documented people"
state: claimed
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: T-3803
opened: 2026-12-04
closed: null
pr: null
claimed_by: chicago-1871-proprietors 12/4/2026, 8:09:40 AM CT
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: 2026-12-04T14:09:42.450Z
decision: null
decision_answer: null
---

Owner approved 2026-12-04, improvement #6. Own person/business identity research and crosswalk; T-3989 supplies stable firm IDs and T-3991 consumes links.

**Critical baseline audit:** current data/sidecars/1871/people.json reports 4,587 people, 1,144 households, zero documented residents, all identities reconstructed, zero with works_at or lives_at. Do not match real proprietors to generated names. data/residents_1871 is the source of the flattened index. Start from attested business directory individual entries and source-backed biographical/person records; firm surnames or initials alone do not establish personal identity or partnership.

**Acceptance**
- Re-read Edwards 1871 alphabetical and classified listings and corroborate with contemporary census, advertisements, biographies, or other registered primary sources when available. Prioritize a first cohort of 25 clearly documented proprietors from existing firms, including individual merchants and women where evidence supports identity. Ambiguous partners/initials remain unresolved; report researched, accepted and rejected units with evidence IDs and source locators. No quota-based fabrication.
- Create documented person records and source-backed role/firm links using existing residents/business schemas, with role (proprietor, partner, employee only if stated), date interval, confidence and note. Separate home from business address; don't assert scene-date presence, family relationship, employment or residence absent evidence. Do not silently replace reconstructed households or duplicate real persons.
- Render bidirectional business-to-person/person-to-business Inspect links via existing cards and People/Go-to; unknown homes remain unlocated. Expand cohort via reusable extraction/reconciliation scripts and conservative review.
- Validate source resolution, identity uniqueness, roles and dates, preservation of reconstructed population distinction, desktop/phone interactions and memory. Record exact linked counts and remaining gaps.

## Resumed identity triage — 2026-12-04

In the 158 retained candidate rows (T-3989 candidate evidence blob 4e8694d8b9834ac408f3e4db4f1397dce204e2fb), three explicitly use a proprietor abbreviation: Clarendon House, J. R. Long & Co., 152 N. Clark (line 272100); Exchange Hotel, p. Fitzgerald, 124 N. Canal (272133; OCR case retained); Farmers Hotel, John Kessel, 102 W. Randolph (272137). All are on OCR page 1030. Prioritize original page reread and alphabetical entries; J. R. Long & Co. names a firm, not a proven individual identity. Eight other retained rows carry Mrs., including Elizabeth A. Conley (268362), Clara Meyer & Co. (271283), Ellen H. Devoy (276694), and Lucinda Greenman (277281); these are candidate identities, not proven proprietor roles. These leads are outside the existing-firm cohort and should be handled as a secondary stream after catalog reconciliation. The actual 732 current frontage rows contain no explicit propr./proprs./proprietor wording in their retained listing strings, so use alphabetical entries and independent records rather than treating every named shop as a proprietor. No real person links or reconstructed-household changes made.

## 2026-12-04 — current-frontage identity reread

The existing firm `baird_bradley_90_lasalle` is named at **90 LaSalle** twice in Edwards' classified section (OCR lines 275213–275215 and 281244–281246). Its alphabetical entry at 16390–16391 agrees on address and occupation. Two individual alphabetical entries independently name the firm: **Lyman Baird** (16379) and **Francis Bradley** (30839). The firm's successor identifies both men and their association in [its institutional history](https://www.bairdwarner.com/blog/2021/06/16/the-vault-before-we-were-baird-warner); [its second-generation history](https://www.bairdwarner.com/blog/2013/11/04/the-second-generation-of-bairds) calls Bradley a co-partner. The successor's accounts disagree on Bradley's year of death; neither date is needed to support the 1871 link. Evidence supports two year-specific partner links. Bradley's entry gives Evanston as his residence: do not create a Chicago household for him. Baird's OCR residence string is garbled; do not assign a home or an exact scene-date location to either man. J. H. Allen (11639, clerk) and Charles A. Schmidt (209391, cashier) are separately indexed staff and must not be promoted to partners.

A case/spacing/punctuation-normalized discovery pass over parenthesized alphabetical affiliations found 134 full-given-name candidate rows naming firms in the 732-frontage catalog. The count measures leads, not people proved or links accepted. Some names map to multiple frontage IDs (John H. Allen, 11623; Aaron Bliss, 26504), some OCR names are garbled ('Geortce' at 25884), and parenthetical affiliation alone does not state role. No change to reconstructed people or scene presence follows from this pass.
