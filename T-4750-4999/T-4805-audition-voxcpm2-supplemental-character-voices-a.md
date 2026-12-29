---
id: T-4805
title: Audition VoxCPM2 supplemental character voices across six years
state: claimed
epic: RENDERING
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-29
closed: null
pr: null
claimed_by: run 12/29/2026, 4:27:29 PM CT
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: 2026-12-29T22:27:31.246Z
decision: null
decision_answer: null
---

## Request

Owner, 2026-12-29: "How good is this? Good enough to use for some voices or others in Chicago 4D ? Maybe supplemental?" followed by "Do it" in response to a proposed 20-voice VoxCPM2 pilot. Preserve the existing ElevenLabs narrators, named character voices and audio controls. Evaluate a supplemental engine for fictional ambient speech before any integration.

## Evidence and scope

- https://github.com/OpenBMB/VoxCPM — current implementation, Apache-2.0 code and weights, 48 kHz output, natural-language voice design, MPS device option.
- https://huggingface.co/openbmb/VoxCPM2 — model card; style may vary between takes and long input can be unstable. The published scores are the authors' test, not a Chicago 4D test.
- https://openbmb.github.io/voxcpm2-demopage/ — official audition examples; https://arxiv.org/abs/2606.06928 — technical report.
- Existing contracts: chicago/4d/docs/AUDIO.md, AUDIO-HOSTING.md, tools/narrate_jaunts.mjs, data/narration/voices.json, renderers/web/js/narration.js and audio credits. ElevenLabs remains unchanged. No paid service request, public upload, provider change or scene audio deployment is authorized by this audition alone.
- Use original voice design, not cloning a real person or an existing proprietary voice. All words and performances below are fictional reconstructed test material, not quotes or evidence for speech, accent, or the occurrence of any event. Avoid ethnic caricature; do not manufacture Indigenous-language or named historical-person voices.

## Candidate cast — 20 adult, fictional voices

Each row provides a voice-direction brief and an original short audition line. In addition generate the same neutral comparison text for each voice: "There is a breeze off the lake. We'll wait here a little while, then walk down the street." Compare matched lines with available, authorized existing speech voices (no new paid synthesis without authorization); if no identical baseline exists, make that limitation explicit. Review both the clean voice and a quiet spatial-audio mix.

| ID | Year | Voice direction | Audition line |
|---|---|---|---|
| fort-carpenter | 1812 | Middle-aged man, low and steady, matter-of-fact, conversational | Hold that board a little higher, if you please. |
| fort-householder | 1812 | Adult woman, measured, warm, clear and brisk | Come in out of the wind. There is room by the fire. |
| fort-boatman | 1812 | Older man, slightly rough, unhurried, projecting over water | Mind the rope; the boat is moving away from the bank. |
| tavern-keeper | 1835 | Older woman, friendly, practical, medium-low voice | The kettle is on, and there's a place at the table. |
| shop-clerk | 1835 | Young adult man, clear, quick but intelligible | I've put your parcel aside. Would you like it wrapped? |
| teamster | 1835 | Middle-aged man, resonant, dry humor | Give us a little room here; the wagon has to turn. |
| newspaper-vendor | 1871 | Young adult woman, bright, energetic street projection | The morning paper! Come and have a look at the news. |
| dry-goods-merchant | 1871 | Middle-aged man, articulate, courteous and confident | Feel the cloth before you decide; we have several colors. |
| seamstress | 1871 | Adult woman, focused and soft, natural cadence | Leave the sleeve a little longer until we've had the fitting. |
| dock-worker | 1871 | Older man, gravelly but intelligible, cheerful | Set the crate down here; we'll move the rest together. |
| fair-visitor | 1893 | Adult woman, delighted without exaggeration, buoyant | Look at the buildings! I hardly know which way to turn. |
| exposition-guide | 1893 | Adult man, poised and clear, public-facing projection | This way, please. There is more to see beyond the next court. |
| midway-vendor | 1893 | Middle-aged woman, lively and inviting, moderate pace | Step a little closer and see what we've brought to the fair. |
| german-visitor | 1893 | Adult man, native German speaker, light natural rhythm, no parody | Wie schön! Gehen wir noch ein Stück weiter. |
| prairie-driver | 1904 | Older man, reserved and polished, unhurried | Shall I bring the carriage round to the front? |
| prairie-household | 1904 | Adult woman, composed, warm but direct | Please let me know when our guests have arrived. |
| delivery-clerk | 1904 | Young adult man, pragmatic, lightly animated | I have a delivery for the household; where shall I leave it? |
| fair-announcer | 1933 | Adult man, crisp projection, restrained 1930s broadcast cadence, no celebrity imitation | Ladies and gentlemen, the next demonstration will begin shortly. |
| fair-demonstrator | 1933 | Adult woman, confident and precise, conversational presenter | Now watch closely as I switch the current on. |
| fair-worker | 1933 | Middle-aged man, conversational, lightly amused | It's a busy afternoon. We'll have to keep the line moving. |

## Acceptance

- Run the upstream model with a recorded package version and checkpoint revision on an authorized Mac MPS or suitable GPU; record real time factor, peak memory and any failures. Generate locally into a scratch directory, 1–3 takes per line, fixed seeds and parameters for reproducibility; retain a selected reference clip for each reusable voice and test consistency on a second line. Do not copy model weights or audio into the web bundle.
- Produce 20 audible, clearly identified candidates (or an honest rejected/failure list), plus matched blind A/B where a legitimate same-script baseline exists. Include a simple local audition page; no auto-play, and one voice at a time. Score naturalness, intelligibility, consistency, pronunciation, instruction following, perceived period plausibility and distracting artifacts. Do not equate period plausibility to attestation.
- Validate WAVs (sample rate, channels, duration, clipping, silence); derive review-only mono compressed assets at comparable loudness. Save text, direction, seed, model revision, parameters, checksums and provenance for each generated clip. Model identity/version metadata is for reproducibility, not historical evidence.
- Recommend which of the 20 are usable for ambient voices versus named narration; reject rather than substitute a different engine under the VoxCPM2 label. No existing ElevenLabs assets, configuration or narrator default changed.
- A subsequent integration ticket only if listening passes: use existing recorded audio catalogue + verified content-addressed R2 hosting and spatial Effects scheduling; respect default sound-off, mute/hidden/dispose, scene year, distance, concurrency, cache budgets, mobile memory, desktop and phone listening tests. Label synthetic fictional speech, record the reconstruction liberty, asset provenance and rights; update STATUS and audio credits. Keep primary narrators as-is. Never send TTS model weights to the client. No new age-level recordings.

## Environment checkpoint (2026-12-29)

Existing source and audio documentation reviewed. This session's Linux executor lacks VoxCPM, PyTorch, GPU and direct Hugging Face weight access, and the checkout is not an authenticated local clone; no genuine audio generated or project gate asserted here. The official playground or the owner's M5 Mac are the next audition routes. Keep open until actual samples and comparison evidence exist.

## First external audition — 2026-12-29

Official Hugging Face VoxCPM demo, Voice Design mode; no reference audio. Successfully submitted newspaper-vendor, 1871. The demo returned a completed playable MP3 of about four seconds after approximately 89 seconds including shared queue time (not local inference speed).

Control instruction: Young adult woman, bright and energetic, projecting naturally across a busy street, clear American English, a lightly old-fashioned but unforced cadence, no caricature.

Target text: The morning paper! Come and have a look at the news.

The browser was left with the generated result available for the owner to play. Both attempts to transfer its MP3 to the executor timed out. No durable audio file, independently verified listening score, exact seed/model revision, local GPU benchmark, or comparative score is being claimed. Reproduce this voice in the local batch; the other 19 candidates remain ungenerated. No renderer, voice mapping, or deployed asset was modified.

## Owner authorization and Mac handoff — 2026-12-29

Owner: "Go ahead and generate all 20 voices on my Mac, let me hear the comparisons and integrate the best ones into Chicago 4D, merge to dev when green."

The original audition-only authorization above is extended: use the owner's Apple Silicon Mac for all 20 voices, deliver real playable comparisons, and integrate only the passing supplemental voices through the existing recorded spatial audio system. Authorized squash merge to dev when all project gates are green. No production promotion, no changes to current narrator defaults, no cloning named people, no new school-age editions and no new paid synthesis without specific spending authorization.

Current session checked its executor and available device tools; it is a Linux cloud workspace, not the owner's Mac. Owner chose to switch to the Mac-connected session. No new audio, integration PR, or merge has been performed this turn. The Mac session should claim this ticket via ticket.mjs, run on the latest dev in an isolated checkout, and use the 20-row cast above. Use the current upstream API (https://voxcpm.readthedocs.io/en/latest/quickstart.html): explicitly select MPS, no silent CPU fallback; record exact code/weights version and settings, warm-up and per-clip timings, seed, memory, hashes. Generate a signature line per voice and a second matched test line using the approved original synthetic voice itself as reference. If comparator clips are already available, compare truly matched text at similar loudness; otherwise disclose the unmatched baseline and do not incur paid credits without approval. Prepare a local single-playback audition page, both all 20 signature clips and matched pairs with quality scores/rejections. File a separately scoped integration ticket after review, link its selection evidence, apply only successful voices as new sound-off-by-default recorded assets, verify actual playback and phone/desktop performance, and merge dev only after full green gates. Preserve the current configuration and assets. Post the comparison link and PR/merge SHA to the owner.
