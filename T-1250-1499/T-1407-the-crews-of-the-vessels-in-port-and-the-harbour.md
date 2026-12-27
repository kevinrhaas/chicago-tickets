---
id: T-1407
title: The crews of the vessels in port and the harbour-works gang seated, once a committed source gives a schooner her complement and the works their strength
state: done
epic: META
requested_by: owner
seen: true
effort: S
legacy_id: null
parent: T-1385
opened: 2026-09-19
closed: 2026-12-26
pr: 3364
claimed_by: run 12/26/2026, 2:59:57 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-27T03:20:36Z
claimed_run: null
claimed_at: 2026-12-26T20:59:58.259Z
decision: null
decision_answer: null
---

The crews of the vessels in port and the harbour-works gang seated, once a committed source gives a schooner her complement and the works their strength.

Piece 2 of 2 of **T-1385 — Every lodging card printing who lived there, and the crews and the harbour-works gang seated once a committed source gives a complement and a strength**, split because the parent needed more than one run's demonstration to be done. The parent keeps the full ask and its links; this ticket owns one slice of it.

**Acceptance:** (state it before working — one demonstration, never weakened to pass)

**WAITING ON A DOCUMENT, NOT ON A DECISION.** T-1384 seated the hulls and left every one
of them empty; `data/reconstruction/1835_vessels_in_port.json` names each vessel, her
master, her last port and her cargo, and moors her to the reach, and the transient cards
already carry a gated `lodged_at[]` rung of `kind: vessel`. Only the number is missing.

- **The crews.** A committed source that gives an 1830s Great Lakes schooner her
  complement — an enrolment or registry return, a shipping article, a marine list that
  prints hands as well as hulls — finishes this with nothing unpicked. Until then
  `check_vessels` in `tools/model_transients_1835.py` FAILS the gate on any hull that
  acquires a crew, which is the refusal enforced rather than merely written down.
- **The harbour-works gang.** Still bounded by nothing. The federal improvement was at
  work through 1835 and no committed source gives its strength in any month;
  `docs/RESEARCH/north_pier.md` names the Chief Engineer's annual report for 1835 as the
  document that would settle it. A strength invented here would be the same defect as an
  invented crew.

A run that finds either document unblocks this ticket and seats the people. A run that
does not must leave both empty: the hulls are already waiting.

## Completion (2026-12-26, PR #3364)

The five schooners in port on 1 July 1835 carry crews and the federal harbour works have their gang: 72 men, each on a card of his own in `data/residents/transients/`.

- **The crews are on a source.** Six to a schooner, from the *Comet*'s crew in the gale of November 1835 (Mansfield). Twenty to the steamboat, the floor of Blois's "from 20 to 30" (1839).
- **The document this ticket waited for is found, and gives no strength.** The Chief Engineer's report for 1835 (American State Papers, Military Affairs V, p. 657) says workmen were hard to procure and never says how many there were. The gang of 29 is therefore a reconstruction: the men the same department priced for one pier at Dunkirk in October 1836. It is a floor, since two piers were building at Chicago. Liberty L-crews-gang-1835-1407 records it.
- **On screen:** 25 named hands aboard the schooners and 28 men at work on the two piers from 6 to noon and 1 to 6, gone at night and in winter. Click a man for his card; Find leads to him.
- **Left as it is:** the steamboat's 19 hands are in the records only, because no steamboat is modelled.

**The north pier, before and after**

<img src="https://raw.githubusercontent.com/kevinrhaas/chicago-evidence/d03fd3e727e518c227234079f454c7c9556dcb85/evidence/T-1407/compare-north-pier.jpg" width="100%">
<img src="https://raw.githubusercontent.com/kevinrhaas/chicago-evidence/d03fd3e727e518c227234079f454c7c9556dcb85/evidence/T-1407/compare-pier-deck.jpg" width="100%">

**The Hiram, before (anonymous hands) and after (her own five)**

<img src="https://raw.githubusercontent.com/kevinrhaas/chicago-evidence/d03fd3e727e518c227234079f454c7c9556dcb85/evidence/T-1407/compare-hiram.jpg" width="100%">

**Phone, before and after, and a man's card**

<img src="https://raw.githubusercontent.com/kevinrhaas/chicago-evidence/d03fd3e727e518c227234079f454c7c9556dcb85/evidence/T-1407/compare-phone-pier.jpg" width="60%"> <img src="https://raw.githubusercontent.com/kevinrhaas/chicago-evidence/d03fd3e727e518c227234079f454c7c9556dcb85/evidence/T-1407/phone-card.jpg" width="30%">
