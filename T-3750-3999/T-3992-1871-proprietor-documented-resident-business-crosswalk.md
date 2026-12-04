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

## 2026-12-04 — adjudicated individuals and applicant cohort

Of 134 possible alphabetical affiliations found mechanically in the original 732 fronts, no automatic matches were made. Discovery also misses OCR-corrupted firm names and names without a parenthesis. Reproduce it with `evidence/T-3992/parenthetical_candidates.py directory_fronts.json edwards_djvu.txt` and the Edwards 1871 DjVu text SHA-256 `411b10581b7a34d28d2fcee5c4b526ac724debbc4088f232bcd72804d9cb0aed`. The eight manually adjudicated people/identity leads below are a separate measurement; they include leads from outside that particular discovery pass.

| Named unit | Finding | Source locator |
| --- | --- | --- |
| Lyman Baird | Partner at Baird & Bradley; Chicago residence corroborated; no parcel or scene-hour placement. | Edwards p. 91, right column (individual, then firm at 90 LaSalle); Chicago Sun-Times, 2021-10-08, “Private firms’ search for property records helped Chicago’s post-fire recovery,” opening paragraphs. |
| Francis Bradley | Partner at Baird & Bradley; resident of Evanston, excluded from Chicago resident count. | Edwards alphabetical OCR 30839; successor firm's “The Second Generation of Bairds” explicitly calls him a co-partner. |
| Charles A. Schmidt | Cashier at Baird & Bradley; employee only. Named separately from many Charles Schmidts with other occupations. | Edwards original p. 793, right column, explicitly gives residence “459 North av.”; OCR 209391–209393. |
| James R. Long | Individually identified proprietor of Clarendon House at 152 North Clark. Business is unlocated; residence unrecorded in these entries. | Original pp. 200 and 559, right columns; p. 1030 credits J. R. Long & Co., whose other members are unnamed. The 1872 address of a later hotel does not locate this one. |
| J. H. Allen | Clerk at Baird & Bradley; initials are insufficient here to resolve a personal identity. | Edwards OCR 11639; do not merge with John H. Allen at Allen & Mackey (11623). |
| P. Fitzgerald | Exchange Hotel proprietor at 124 N. Canal; full name unresolved. Later evidence may involve a different year or establishment. | Original p. 1030, right column; alphabetical OCR 79282–79284; numerous Patrick listings with other occupations. |
| John Kessel | One printed proprietor attribution, with no second identification or residence established. **Correction:** the scan reads **192 W. Randolph**, not the earlier OCR transcription of 102. | Original p. 1030, right column, immediately after Exchange Hotel. Other Farmers Hotels have different proprietors and addresses. |
| Charles J. Hull | A resident of Clarendon House with his own real-estate office; no evidence here that he owned the hotel. | Edwards alphabetical OCR 116455–116457, explicitly distinguishes room 20, 183 Clark from “r. Clarendon House.” |

Four accepted **role links** comprise one proprietor, two partners and one employee. Of these only Baird and Schmidt enter the documented Chicago resident count. The first cohort of 25 documented owners/partners is incomplete: three owner/partner identities are supported so far; at least 22 more supported identities would reach 25. Confirm a broader cohort (including women where evidence supports the role) with individual entries, firm or advertisement evidence and independent corroboration where available. Exact home and scene-date placements remain unasserted.

### Six additional identity leads among existing women-named listings

All six legacy frontage names explicitly styled “Miss” or “Mrs.” were cross-checked in the Edwards alphabetical/classified OCR. These additional six reach **14 individually reviewed leads** altogether (four accepted role links, ten held). The citywide automated 134 remains a separate measure.

| Frontage | Primary evidence (Edwards OCR line numbers) | Individual ruling |
| --- | --- | --- |
| `miss_j_farmer_142_clark` | 75683 and 267069 both record Miss J. Farmer, 142 Clark; the alphabetical entry says dress and cloak maker. | Initial only and no stated owner role. |
| `miss_jane_baldwin_130_dearborn` | 261931 has Jane Baldwin, 130 Dearborn, in the booksellers and stationers section. | Full name, but the classified listing alone does not document ownership or residence. |
| `mrs_w_k_stow_145_lake` | 228411 describes millinery at 145 Lake; 276883 repeats Mrs. W. K. Stow there. Rachel Stow at 487 Clark is a distinct listing (228409). | No expansion of W. K., no match to Rachel and no owner role. |
| `mrs_m_j_bates_181_madison` | 19553–19555 lists an intelligence office at 181 Madison and separately residence at 10 Peck Court; classified 268077 repeats business address. | Initials and a business listing cannot resolve ownership. Retain the residential address only as research evidence. |
| `jackson_d_a_mrs_50_state` | 119155–119157 distinguishes millinery at 50 State from a residence OCR renders “El'jin”; 276758 repeats Mrs. D. A. Jackson. | No expanded name, proprietor role or Chicago residence established. |
| `miss_catherine_holmes_152_state` | 282049 lists Miss Catherine Holmes at 152 State in the classified text, while 112825 says Catherine Holmes, widow of Austin, laundry at 152 State. 112827 names a further Catherine Holmes, widow of William, at another address. | Title/trade conflict. Do not assign either widow to a restaurant from the flattened classified page; reread both original columns and corroborate independently. |

The original classified spread confirms the Restaurants heading on printed p. 1076 and the “Holmes Catherine Miss, 152 State” continuation on **p. 1077**, left column. That rules out a heading imported from the neighboring column. It leaves the identity/trade conflict with the alphabetical widow/laundry listing unresolved. Original p. 141, right column, confirms Francis Bradley at Baird & Bradley and residence in Evanston.
