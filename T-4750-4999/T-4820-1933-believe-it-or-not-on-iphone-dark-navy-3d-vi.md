---
id: T-4820
title: 1933 Believe It or Not on iPhone — dark navy 3D view with display interruption banner and visible Goal 1 HUD
state: claimed
epic: RENDERING
requested_by: owner
seen: true
effort: S
legacy_id: null
parent: null
opened: 2026-12-29
closed: null
pr: null
claimed_by: run 12/29/2026, 6:27:06 PM CT
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: 2026-12-30T00:27:09.794Z
decision: null
decision_answer: null
group: T-4808,T-4818,T-4819,T-4820
---

## User observation

On iPhone via iPhone Mirroring, **1933** on the post-retry build `dev@c7f27bfcc`. All times are approximate and in UTC.

1. **00:21:07** — The tester restarted **Believe It or Not** using **Jump there**.
2. **00:22:38** — The tester released a forward hold.
3. By **00:22:42**, the 3D view was solid dark navy. The HUD remained visible. Goal 1 showed **1:24** and **1,643 ft** to go. A banner read **“The display was interrupted. Waiting for it to recover...”**
4. The view remained dark through **00:22:47** and was still dark with the same banner and Goal 1 at **1:24** through at least **00:23:42**, about **60 seconds** after first observation. There was no intervening phone input after releasing the forward control.

## Subsequent input and display state

- **00:23:42** — An attempted Navigator click activated iPhone Mirroring. A second attempt at **00:23:46** opened the Navigator map.
- Around **00:23:49**, the tester opened **Confidence** and saw **X-ray** selected. The tester had not checked which mode was selected before the interruption.
- Around **00:23:51**, the tester selected **Normal** and closed the panel. The 3D view remained dark and the banner remained visible.

The HUD responded to input while the 3D view remained dark. No page stop or restart was observed through this follow-up. Recovery and the trek outcome were still pending. Seeing X-ray selected afterward does not establish when it became active or whether it was related to the interruption.

## Limits and related reports

The mirrored view does not establish when the app received the input or release, how closely the mirrored frames reflected the phone display, or what caused the interruption.

[T-4808](T-4808-iphone-jump-from-1812-to-1835-river-settlement-s.md) covers observed returns to the arrival screen and page-stop banners, including a different run of this trek. [T-4816](T-4816-1933-confidence-on-iphone-by-grade-stayed-visibl.md) covers Confidence controls and tint changes. This observation concerns an explicit display-interruption banner with the HUD still visible. No shared cause is established.

## Verification

On iPhone, start the same trek via Jump there and check the 3D view and HUD during Goal 1 while walking forward and after releasing the control. Compare the phone display directly with the mirrored view. If the banner appears, record its duration, whether the scene recovers, whether the trek state is retained and whether a page restart occurs.
