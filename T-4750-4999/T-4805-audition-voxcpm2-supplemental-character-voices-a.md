---
id: T-4805
title: Audition VoxCPM2 supplemental character voices across six years
state: done
epic: RENDERING
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-29
closed: 2026-12-29
pr: 3492
claimed_by: run 12/29/2026, 4:27:29 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-30T01:08:01Z
claimed_run: null
claimed_at: 2026-12-29T22:27:31.246Z
decision: null
decision_answer: null
group: T-4805,T-4806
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

## Local audition, 29 December 2026

All 20 original designs heard clean and under the project's wind, plus a neutral reading and a same-script comparison per candidate. No cloning of real or library voices. Only the signature supplied the synthetic reference. No signature or lake line matched the hosted index. For A/B, reproduced the exact existing street-1904 lady and gent greeting texts with the new speakers, verified text, spoken and audio hashes, then level-matched the playback copies. These two library voices are reference points, not an engine-wide ranking. The existing greetings tend to be more conversational than the projected calls. The gent file ends abruptly on “corner”. Keep all named roles and narration unchanged.

Owner Mac • ~/Chicago4D/T4805/Listening Room.html (self-contained), manifest.json, raw/, logs/ and requirements.txt. VoxCPM 2.0.3, checkpoint openbmb/VoxCPM2 at 7936080b41163874f38610f46f438e2c0757f9fd, PyTorch 2.11.0 MPS float32 with CPU fallback disabled. 2.16.0 failed on torch.jit.script at import. Load 5.91 s, warm-up 7.27 s for 0.96 s. 60 clean mono 48 kHz WAVs, 220.64 s in 199.60 s (0.905 RTF, 0.863 median), peak sampled Metal driver allocation 11.87 GiB and peak RSS 14.28 GiB (shared memory, do not sum). No clipped samples, failed renders or silent files. Seeds 480500 + 10 × zero-based row + 0/1/2 for scene/lake/greeting. CFG 2, 10 steps, 150 token cap, no retries or denoising. Review MP3s −24.59 to −24.42 LUFS. Blind pair controls randomize the source side by role. Single assistant listening review, not a listener panel or evidence of period sound.

Scores in order, 1–5 higher is better for naturalness, intelligibility, consistency, pronunciation, direction, period impression and freedom from artifacts. First means selected for ambient use only. [Integration ticket T-4806](https://github.com/kevinrhaas/chicago-tickets/blob/main/T-4750-4999/T-4806-place-six-selected-fictional-street-voices-on-sp.md).

| Design | Scores | Decision | Listening notes |
|---|---|---|---|
| fort-carpenter | 4 5 5 5 4 4 5 | reserve | Clear and even. The pause before “if you please” sounds rehearsed, and the low register is less distinct in wind. |
| fort-householder | 3 5 4 4 4 3 2 | hold | Warm, but a hiss follows the words and the opening catches on “in”. |
| fort-boatman | 4 5 5 5 5 5 4 | first | The call on “rope” carries through wind. A little grain and a slower second phrase fit the wharf. |
| tavern-keeper | 4 5 5 5 3 4 5 | first | An inviting pause after “on” gives the offer space. Sounds younger than directed. |
| shop-clerk | 3 5 4 4 3 3 4 | reserve | The question is easy to follow, though each phrase lands with the same emphatic stress. |
| teamster | 3 5 4 5 3 3 3 | hold | The shout fits a wagon turn but turns the quiet test line into another order. Hard edges on the loud vowels. |
| newspaper-vendor | 4 5 4 5 4 4 4 | first | A short, bright two-part call reads well across the street. The same projection overstates the lake line. |
| dry-goods-merchant | 3 5 4 5 4 4 3 | reserve | Clear words and courteous timing. A hollow room sound trails the ends of phrases. |
| seamstress | 4 5 5 5 4 3 5 | reserve | A clean, close voice. The upward inflection makes the instruction sound like a question and gets lost in wind. |
| dock-worker | 3 5 4 5 4 3 3 | hold | Strong call but a strained shout on all three readings. Too similar in delivery to the teamster. |
| fair-visitor | 3 5 4 5 3 3 4 | hold | The very high, emphatic delivery sounds much younger than the brief. Hard stresses dominate the scene. |
| exposition-guide | 4 5 5 5 5 5 4 | first | A clear invitation followed by a useful pause. The firm second phrase stays intelligible under wind. |
| midway-vendor | 3 5 3 5 4 3 3 | hold | The invitation starts strongly. Breathy sibilants and a change of accent on the test line distract. |
| german-visitor | 4 5 3 4 4 4 4 | reserve | Lively, compact German line. English changes the resonance and rhythm considerably. A fluent reviewer could check the fast middle words. |
| prairie-driver | 4 5 5 5 5 5 5 | first | The low, unhurried question sounds at home by a carriage. Keeps its character on the lake line. |
| prairie-household | 3 5 5 5 3 4 4 | reserve | Clean and quick. The high, emphatic close sounds more urgent than a composed household request. |
| delivery-clerk | 3 5 4 5 3 3 4 | hold | The pitch jumps sharply on “leave it” and the repeated hard stress overwhelms the quieter lines. |
| fair-announcer | 4 5 5 5 4 4 3 | reserve | Excellent diction, but a little static is audible before the opening and the delivery feels contemporary. |
| fair-demonstrator | 4 5 4 5 5 4 5 | first | Clear, steady scene take. “Switch the current on” cuts through the wind. The greeting changes accent, so use the scene line alone. |
| fair-worker | 3 5 4 5 4 3 4 | reserve | A strong first phrase with a conspicuous breath before the next. Sounds more commanding than amused. |
