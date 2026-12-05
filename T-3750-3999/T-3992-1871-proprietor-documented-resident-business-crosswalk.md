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
| John Kessel | Accepted, proprietor of Farmers Hotel at 192 W. Randolph. Residence unknown. | Original 1871 p. 1030 and 1870–71 p. 239. See the source adjudication below. |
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

### Expanded partnership assessment

The earlier 14 individual assessments and the 22 additional named people below account for 36 individually assessed identities. An additional spelling review, Foote, brings the individually considered total to 37. The 134 machine-discovered candidates are a separate population. The source cards now cover 25 distinct proprietors or partners and one cashier (26 people, 27 links). Silas M. Moore has two separately documented partnerships. Each dated link describes the directory issue. Chicago residency remains unknown for Ebenezer Towner Root, John J. Janes and James R. Long. Francis Bradley lived in Evanston. No generated identity was used.

| Individual | Firm | 1871 directory locator | Independent role/identity evidence |
|---|---|---|---|
| Aaron B. Mead | `mead_coe_154_washington` | 1871 alphabetical entry: OCR 161261, compare classified 277742. Firm: OCR 46933, 154 Washington. | andreas_1885_v2, Mead & Coe, printed p. 575, OCR 115268–115277. Names the two founders of the 1867 firm and describes its continuing work. |
| Albert L. Coe | `mead_coe_154_washington` | 1871 alphabetical entry: OCR 49349. Firm: OCR 46933, 154 Washington. | andreas_1885_v2, Mead & Coe, printed p. 575, OCR 115268–115277. Names the two founders of the 1867 firm and describes its continuing work. |
| Amos S. Alexander | `merriam_alexander_48_clark` | 1871 alphabetical entry: OCR 11244–11245. Firm: OCR 274439, 48 Clark. | andreas_1885_v2, Joseph W. Merriam biography, OCR 96220–96228. Locates his fourteen-year partnership with Amos S. Alexander between his earlier practice and his practice before 1880. |
| Anthony F. Seeberger | `seeberger_breakey_62_lake` | 1871 alphabetical entry: OCR 213556–213558, individual listing, initial damaged in OCR. Firm: OCR 277236, 62 Lake. | andreas_1885_v2, Seeberger, Breakey & Co., printed p. 683, OCR 134991–135006. Names the two founders; the same firm continued at Lake and State until the fire. A son joined in 1880. |
| Benjamin A. Breakey | `seeberger_breakey_62_lake` | 1871 alphabetical entry: OCR 32004–32006. Firm: OCR 277236, 62 Lake. | andreas_1885_v2, Seeberger, Breakey & Co., printed p. 683, OCR 134991–135006. Names the two founders; the same firm continued at Lake and State until the fire. A son joined in 1880. |
| Benjamin E. Gallup | `gallup_peabody_104_state` | 1871 alphabetical entry: OCR 86274–86275. Firm: OCR 86285, 104 State. | andreas_1885_v2, F. B. Peabody & Co., OCR 116984–116992 and 117012–117021. The firm comprised Gallup and Peabody from 1866 to dissolution in 1875. |
| Charles R. Larrabee | `larrabee_north_174_lake` | 1871 alphabetical entry: OCR 138585–138587; the bookkeeper at 138582 is Charles D.. Firm: OCR 138605, 174 Lake. | andreas_1885_v2, Larrabee & North, OCR 134817–134832. Charles R. Larrabee became a partner and Robert L. North bought Dominick’s interest in 1857; the firm continued at 174 Lake until the fire. |
| Ebenezer Towner Root | `root_cady_67_washington` | 1871 alphabetical entry: OCR 201979, directory records E. T. Root. Firm: OCR 277126, 67 Washington. | andreas_1885_v2, George F. Root biography, printed p. 593, OCR 118504–118508 and 118530–118532. George joined as partner, Ebenezer was senior member, and the firm dissolved after the fire. |
| Edmund A. West | `west_bond_146_dearborn` | 1871 alphabetical entry: OCR 249099, E. A. West. Firm: OCR 274716, 146 Dearborn. | andreas_1885_v2, Lester Legrand Bond biography, OCR 97064–97082. Driscoll withdrew in 1865; West and Bond continued as partners. |
| Francis B. Peabody | `gallup_peabody_104_state` | 1871 alphabetical entry: OCR 185348–185350. Firm: OCR 86285, 104 State. | andreas_1885_v2, F. B. Peabody & Co., OCR 116984–116992 and 117012–117021. The firm comprised Gallup and Peabody from 1866 to dissolution in 1875. |
| George F. Root | `root_cady_67_washington` | 1871 alphabetical entry: OCR 201990–201992. Firm: OCR 277126, 67 Washington. | andreas_1885_v2, George F. Root biography, printed p. 593, OCR 118504–118508 and 118530–118532. George joined as partner, Ebenezer was senior member, and the firm dissolved after the fire. |
| James H. Moore | `s_m_moore_co_128_lasalle` | 1871 alphabetical entry: OCR 167683–167685; a letter carrier appears separately at 167682. Firm: OCR 272553, 128 LaSalle. | andreas_1885_v2, Moore & Stearns and S. M. Moore & Co., printed pp. 640–641, OCR 126709–126717 and 126781–126795. Identifies James H. Moore and John J. Janes as admitted partners and Silas M. Moore as a member of the separate fire-insurance firm. |
| John J. Janes | `s_m_moore_co_128_lasalle` | 1871 alphabetical entry: OCR 120103; individual entry gives the firm only. Firm: OCR 272553, 128 LaSalle. | andreas_1885_v2, Moore & Stearns and S. M. Moore & Co., printed pp. 640–641, OCR 126709–126717 and 126781–126795. Identifies James H. Moore and John J. Janes as admitted partners and Silas M. Moore as a member of the separate fire-insurance firm. |
| John K. Stearns | `moore_stearns_101_washington` | 1871 alphabetical entry: OCR 225571; a clerk of Stearns & Co. is a separate entry at 225451. Firm: OCR 272554, 101 Washington. | andreas_1885_v2, Moore & Stearns and S. M. Moore & Co., printed p. 640, OCR 126702–126715. Distinguishes Moore and John K. Stearns’ life-insurance partnership from the fire-insurance firm. |
| Joseph W. Merriam | `merriam_alexander_48_clark` | 1871 alphabetical entry: OCR 162684–162688. Firm: OCR 274439, 48 Clark. | andreas_1885_v2, Joseph W. Merriam biography, OCR 96220–96228. Locates his fourteen-year partnership with Amos S. Alexander between his earlier practice and his practice before 1880. |
| Lester Legrand Bond | `west_bond_146_dearborn` | 1871 alphabetical entry: OCR 28681, L. L. Bond. Firm: OCR 274716, 146 Dearborn. | andreas_1885_v2, Lester Legrand Bond biography, OCR 97064–97082. Driscoll withdrew in 1865; West and Bond continued as partners. |
| Monroe Heath | `heath_milligan_172_randolph` | 1871 alphabetical entry: OCR 105419. Firm: OCR 105424, 172 Randolph. | andreas_1886_v3, Heath & Milligan Manufacturing Company, printed p. 276, OCR 39360–39376. William F. Milligan joined Monroe Heath as a partner in 1865; the account identifies the firm through the fire. |
| Robert L. North | `larrabee_north_174_lake` | 1871 alphabetical entry: OCR 176725. Firm: OCR 138605, 174 Lake. | andreas_1885_v2, Larrabee & North, OCR 134817–134832. Charles R. Larrabee became a partner and Robert L. North bought Dominick’s interest in 1857; the firm continued at 174 Lake until the fire. |
| Silas M. Moore | `moore_stearns_101_washington` | 1871 alphabetical entry: OCR 167823–167825. Firm: OCR 272554, 101 Washington. | andreas_1885_v2, Moore & Stearns and S. M. Moore & Co., printed p. 640, OCR 126702–126715. Distinguishes Moore and John K. Stearns’ life-insurance partnership from the fire-insurance firm. |
| Silas M. Moore | `s_m_moore_co_128_lasalle` | 1871 alphabetical entry: OCR 167823–167825. Firm: OCR 272553, 128 LaSalle. | andreas_1885_v2, Moore & Stearns and S. M. Moore & Co., printed pp. 640–641, OCR 126709–126717 and 126781–126795. Identifies James H. Moore and John J. Janes as admitted partners and Silas M. Moore as a member of the separate fire-insurance firm. |
| Thomas A. Moran | `moran_english_122_lasalle` | 1871 alphabetical entry: OCR 168108–168110. Firm: OCR 168152, 122 LaSalle. | andreas_1886_v3, William J. English biography, OCR 76294–76308. Explicitly dates his partnership with Thomas A. Moran to 1871. |
| William F. Milligan | `heath_milligan_172_randolph` | 1871 alphabetical entry: OCR 165673, individual listing for the partner, distinct from H. J. Milligan the foreman at 165660. Firm: OCR 105424, 172 Randolph. | andreas_1886_v3, Heath & Milligan Manufacturing Company, printed p. 276, OCR 39360–39376. William F. Milligan joined Monroe Heath as a partner in 1865; the account identifies the firm through the fire. |
| William J. English | `moran_english_122_lasalle` | 1871 alphabetical entry: OCR 73468–73470. Firm: OCR 168152, 122 LaSalle. | andreas_1886_v3, William J. English biography, OCR 76294–76308. Explicitly dates his partnership with Thomas A. Moran to 1871. |

For Edmund A. West and Lester Legrand Bond the 1867 West & Bond entry (OCR 191834–191836) resolves the initials. For John K. Stearns the 1867 Moore & Stearns entry (128647–128649) supplies the full name and confirms the insurance agency. The 1871 clerk entry at another firm is unaffiliated with this crosswalk.

**Foote correction held outside the owner crosswalk.** [Edwards 1871, original printed p. 325, right column](https://archive.org/download/edwardsannualdir141871chic/page/n318/mode/1up) reads Dewitt C. Foote, cigars at 57 Randolph. The classified listing, OCR 264043, agrees. Preserve the frozen firm identifier `dewitt_c_poole_57_randolph` and its geometry and assignments. Correct its search/display name in the directory overlay. The two listings establish the tobacconist’s identity but do not give an explicit proprietor role.

The rebased candidate preserves 27 documented person-to-firm links. The source-use rebuild resolves all 897 registered source IDs; the all-scene and source-use checks pass on dev bf2a37e065.


### John Kessel, Farmers Hotel, West Randolph

The 1871 directory’s Hotels section explicitly names John Kessel as proprietor of Farmers Hotel at **192 W. Randolph**. The scan resolves the middle digit in the automated reading “102” (OCR 272137–272139). The next hotel in the same column belongs to W. Buschmann at 1105 State; the H. F. Mahler listing at 131 W. Lake is also a separate business. [Original, printed p. 1030, right column, leaf 1027](https://archive.org/download/edwardsannualdir141871chic/page/n1027/mode/1up)

The preceding directory identifies John Kessel as proprietor of **Dupage House**, with business numbers **190 and 192 W. Randolph**. The original printed p. 239, right column, between Duokwitz and Dupee, confirms the partial transcription. The 1868–69 transcription records both hotel names together at 190 and 192 W. Randolph, then under Nicholas Yack. It supports the earlier alternate name. The 1871 record credits Kessel alone. [1870–71 original, D-section PDF image 19](https://collections.newberry.org/asset-management/2KXJ8Z8MDLXT1) · [1870–71 transcription](https://genealogytrails.com/ill/cook/1870_71directory.html) · [1868–69 transcription](https://www.genealogytrails.com/ill/cook/1868_69directory.html)

The circa-1873 guide lists Union at 156 and Halsted at 198 on West Randolph. The 1885 guide gives Union 157 and Halsted 199 and places the even numbers on the south side. These later guides bracket the historical number between the two cross streets, near Halsted. Neither identifies the hotel footprint, lot, entrance, or a residence. The old Chicago Ancestors PDF URL now serves its home page; the guide linked from its current directory collection supplies the original scan. [Circa-1873 guide, printed p. 100, PDF image 93](https://storage.lib.uchicago.edu/pres/2015/pres2015-1059.pdf#page=93) · [1885 Newberry street guide, PDF image 13, left leaf, rightmost column](https://collections.newberry.org/asset-management/2KXJ8Z8MD2ZH7)

One unlocated firm, `edwards_1871_c_272137`, carries the earlier alias. One attested person record, `person_1871_john_kessel`, identifies its proprietor in the 1871 issue. Residence remains unknown and no home or walking destination is assigned. The previously assessed Kessel now raises the cumulative count to 26 distinct owners/partners and one cashier, 28 documented links across 14 firms. The 37 individually assessed candidates still count Kessel once.

Draft for visibility: https://github.com/kevinrhaas/chicago/pull/2683 targets dev from verify/1871-business, head bcdb53376723098313eeb1568a9a40a0962099b0, built on the T-4001 merge 1c7ec5c07b. Exact-head gate https://github.com/kevinrhaas/chicago/actions/runs/47424112809 and requested content build https://github.com/kevinrhaas/chicago/actions/runs/47424179947 are pending. Natural downtown phone memory must remain below 900 MiB. Release acceptance and settlement remain open.

Draft #2683 advanced to 68c4b59b8212342288581e087c62b5a63740d1d4. On its preceding head all eight gate parts and aggregate passed. Natural phone memory peaked at 904.6 MiB (required under 900), and all 18 phone business tier stands passed. The separate content smoke exposed Guide covering Return from Sources. On the corrected CSS, a real phone-viewport tap closed the 898-record drawer and returned to the original stop. Exact-head gate https://github.com/kevinrhaas/chicago/actions/runs/47431046122 and content build https://github.com/kevinrhaas/chicago/actions/runs/47431091342 are pending. Draft and claims remain open.

The draft’s published branch is 3ff7c2af9f. Latest dev 79decda39b includes the new public facilities from #2682. Integration is staged at tree 0168c4a6db28c6f625b42ca63f39e694718ea841, touching the same 82 draft paths relative to dev. The source-use compiler passed on 898 sources; all 24,941 lots and 413 household placements match current dev. The recovery patch reapplied against 79decda39b to exactly that tree. All four local gate parts, exact final-head CI/content build and browser/performance acceptance remain outstanding. The prior natural phone measurements were 904.6 MiB on the draft and 920.1 MiB on clean T-4001. The corrected phone citation and return paths passed for both a ground-floor firm and an upstairs firm. Desktop Light exceeded its distant stand budget; desktop Full met its budget.

Published facilities checkpoint c8f0c32ac02b6981b509c72cb4309f59414238c2 on draft https://github.com/kevinrhaas/chicago/pull/2683. Its tree is 0168c4a6, independently recovered against facilities baseline 79decda39b; all four local parts passed, 1,549 steps in total. The exact-head gate https://github.com/kevinrhaas/chicago/actions/runs/47465968839 and content build https://github.com/kevinrhaas/chicago/actions/runs/47465993355 are running or queued. Before commit, the same tree reached 897.78 MiB on the natural phone walk and passed 35/36 business stands and both phone citation/Back routes. Desktop Light far and the formal whole-city overview exceed budget. Still pending are final-head validation, the newer dev changes including #2684 and #2686, renderer/QA dependency corrections, and applicable review. #2688 is separate and still open.

Merged #2688 includes the five verified census corrections. The integrated scene compilation found 4,614 directory people. The lot regeneration reproduced 24,619 rows and all 412 upstream household assignments. The business links add no inferred home to an identified proprietor. The exact published c8f0c32ac0 ordinary gate passed all eight parts and aggregate. Content build 47465993355 remains incomplete. The published natural phone walk peaked at 999.16 MiB. Draft #2683 and all four claims remain open.
