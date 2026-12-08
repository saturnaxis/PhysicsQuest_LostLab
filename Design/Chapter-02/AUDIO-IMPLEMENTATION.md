# Chapter 2 audio implementation — v0.2.21

## Shipped
- The Meridian Register (source 117.159 s; game loop ≈115.61 s) in all above-ground tower rooms, including road. Beneath the Meridian (source 85.525 s; game loop ≈84.02 s) beginning CT-S10, all B1/B2 rooms and the lower stair. Both original compositions supplied by Billy Quarles, 32 kHz stereo 80 kb/s MP3 with 1.5 s end/head blend and short fades. Existing source music/ambience files unchanged.
- Area transitions 0.8 s; repeated render or moves within one area retain the same playback source. Ambient profiles use progressively filtered and quieter wind on lower floors, and muted underground room tone until selected ambience is imported. Defaults Ambient 10%, Effects 20%, Music 5%; saved channel settings take precedence.
- Drawer/shelf inspection gives distinct feedback (drawer vs paper); Field Locker key drawer opens with drawer sound, successful lock operation gets unlock cue, gate crossings get gate cue, optical shutter success and circuit relay switches/catch get shutter/relay/hatch cues. Successful verified certificates trigger printer cues; failures retain latch feedback. Collapse remains one-shot on the existing persisted first-entry flag and ducks music. All science, navigation, visible status and accessible feedback remain unchanged.
- Recorded sample replacement is eligible in Prologue and Ch1/2 only. No Chapter 4 cue replacement, file or gameplay edits. The old station print cue is unchanged.

## Explicitly pending
All 11 Freesound files in AUDIO-SOURCES.json were selected with verified CC0 listings; their actual audio bytes were not available to this release. No substituted recording is passed off as the selected clip. The old forest and lab beds and synthesized cues are active and playable offline. In particular, underground dripping from the selected recording is not present yet. Audition before freeze, including sound levels, fades, no duplicate/replayed cues, and precise clip selection in longer recordings.

## Import once source files are acquired
Download the exact ID from its link in AUDIO-SOURCES.json. Give the local file to the included script (ffmpeg/ffprobe required), e.g.
```sh
python scripts/import-chapter2-audio.py 847257=/path/wind.wav 593650=/path/underground.wav
python scripts/import-chapter2-audio.py 567249=/path/collapse.wav
```
For longer effects select an auditioned short excerpt with `--clip 803213=START,LENGTH` (numbers in seconds; within source duration and catalog limit). The import tool encodes the audio, registers the manifest and the runtime recording map, and creates a provenance ledger. Do not use unverified substitution files. Rebuild, run tests, audition, and increment the version before release. No network dependency is introduced.

## Verification
Unit tests exercise regional continuity, 0.8 s transition, imported ambience profile filtering and localized effects, same-room render stability, stale cue cancellation, shared early-chapter routing, and Chapter 4 exclusion. Actual browser audio decoding/listening requires a working Chromium or browser on a device; VM tests alone are not auditory review. Existing art state is preserved. 


## v0.2.22 — supplied localized recordings
All nine exact uploaded localized effects are now shipped; the earlier pending section is historical. Excerpts selected using waveform/transient measurements (not subjective audition). Mono 32 kHz/64 kb/s, short edge fades and 3 dB extra headroom after loudness processing. Source files, hashes and source licenses are recorded in AUDIO-IMPORTS.json.

| Freesound ID | Game file | Start (s) | Decoded (s) | Peak |
|---|---|---:|---:|---:|
| 567249 | masonry-collapse | 0.00 | 4.202 | 0.656 |
| 399448 | iron-gate | 0.00 | 2.168 | 0.341 |
| 445519 | service-lock | 1.10 | 0.680 | 0.511 |
| 803213 | wood-drawer | 0.30 | 0.900 | 0.549 |
| 637736 | mechanical-detent | 16.12 | 0.380 | 0.507 |
| 516486 | optical-shutter | 3.60 | 0.800 | 0.496 |
| 384698 | electrical-relay | 0.00 | 0.189 | 0.665 |
| 842383 | metal-hatch | 0.00 | 1.469 | 0.816 |
| 345057 | ticket-printer | 4.35 | 3.000 | 0.571 |

Total new MP3 bytes: 117,714. Pending the two environmental ambience sources 847257 and 593650; listening audit remains pending.


## v0.2.23 — environmental ambience complete

Wind Over Holehead Hill (847257) and Underground Ambiance (593650) from the exact supplied WAVs, first 64 s of each, 1.5 s raised-cosine tail/head blend, 20 ms fades for codec seam suppression; 62.5 s decoded stereo 32 kHz/64 kb/s loops. Wind peak 0.629, endpoint jump 0.000661; underground peak 0.722, endpoint jump 0.001381. Both source hashes and credits in AUDIO-IMPORTS.json. Wind is louder/brighter outdoors (CT-4A, CT-3D, CT-1H), filtered and reduced indoors/lower floors. Underground starts on CT-S10, stays in B1/B2/CT-S0B; crossing the boundary transitions in 0.8 s. The production mapping test checks all 42 room IDs. Chapter 4 unchanged. No remaining planned audio asset acquisition. Subjective review pending.
