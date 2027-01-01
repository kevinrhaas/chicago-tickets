---
id: T-4836
title: Talk with a neighbor in every scene, hear expressive replies and exchange trek clues
state: done
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-31
closed: 2027-01-01
pr: 3537
claimed_by: run 12/31/2026, 3:41:00 PM CT
blocked_on: null
needs_bake: false
closed_at: 2027-01-01T07:08:40Z
claimed_run: Era encounters
claimed_at: 2027-01-01T03:05:53.021Z
decision: null
decision_answer: null
---

Talk with a neighbor in every scene, hear expressive replies and exchange trek clues.

## Acceptance

- Offer a direct Talk action across the seven scenes, including visitors in the stands and aboard downtown cars. Preserve the speaker when a crowd figure changes detail.
- Keep facts and stories within the dated record. Distinguish dramatic dialogue. Let visitors ask a question, ask for directions and help, carry a clue between people and choose whether to start a trek.
- Preserve existing recordings and give missing lines a device reader where available. Support text, emotional delivery, gestures, cancellation and reduced motion. Keep voice generation optional.
- Demonstrate the owner’s follow-up request with a low-cost, opt-in local language model and sentence-streaming voice pilot, without provisioning paid hosting. Provide Mac reproduction steps and state scope and limitations.
- Merge to dev after green gates.

## Verification in progress · 2026-12-31

The 12-speaker rehearsal covers 35 approved topics. Real Qwen3 and Piper turns, loopback-only playback and interrupted speech ran on Linux. An independent review found fair character aliases and pre-departure spoilers. Regression coverage added. Mac performance, hardware rendering and acting quality remain for local validation. See docs/VOICE-LAB.md in the app branch.

Active verification continues. In the published 1904 walk John Glessner answered a question about his profession through the live model. The directory probe and turn returned successfully. Game sound was off for this check. The separate real voice panel streamed two timed sentences and passed interruption and close. The Linux gate passed parts 1 and 2 and is running part 3.

## Integration with the Mac work

PR #3527 landed on dev with the street dialogue, speech, actions and journal. The earlier Linux results above are for the original prototype. T-4836 now builds directly on that merged tree. There is one Talk panel. Ordinary Ask keeps all Mac actions and voice fallbacks. A separate Ask live button on explicit local rehearsal walks uses a bounded, dated pilot. Nearby now includes spectators in the Wild West, ball, Florida and Wings stands. The additional Fullerton profile brings the pilot to 13 speakers and 39 topics. Separate ambient dialogue and scripted effects remain in the game.

The combined control passed live Chromium audio, stop and return to ordinary dialogue at 320, 390 and 1280 pixels. The 3D stand tests passed for all four venues. Running all gates again on the integrated changes.

The published 1835 scene and actual Nearby action returned Fullerton’s line about his 1833 sign and produced a peak of 0.277 on the narration bus with drawing stubbed for a functional check. The fully drawn Linux software-rendering probe timed out. On slow cold loads, use Nearby and Talk once the actor appears if the meeting link has not opened Talk. Physical Mac validation remains requested. Running the timing-sensitive Linux checks without the extra Chromium process.

All four Linux parts passed for the first integration (31e7545917). Dev has since gained the street clues and browser Free chat in #3531 and #3536. The combined voice panel passed with audible replies, cancellation and ordinary dialogue at 320, 390 and 1280 pixels. Re-running all four parts on that combined tree, including both sets of conversation tests.
