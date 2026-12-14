# v0.3.23 — Scene-based sound engineering

**Baseline:** clean v0.3.22 cumulative source; dedicated audio release by creator request. The four outstanding Museum background plates, photographic close-ups, railway visuals and animated clockwork remain separate production stages. No scientific model, room topology, puzzle validation, checkpoint schema, or artwork changes.

## Design standard

- OS volume is unavailable to the standard browser Web Audio API. The player retains control of device and OS output. A digital gain is not a calibrated SPL or perceived loudness measurement.
- Existing defaults remain Ambient 10%, Effects 20%, Music 5%; saved values take precedence and all three can independently reach zero. Each scene has its own pre-bus gain and low-pass cutoff. The effective linear multiplier is the scene trim times slider / 100.
- Chapter 3 uses an isolated summing bus with a near-linear response up to 0.15 full scale and a soft-knee curve asymptotic to ±0.20 (approximately −14 dBFS sample peak), even when sliders are raised above 20%. The other chapters retain their current mixer, profiles, sources and preference behavior. This is a digital ceiling, not 20% of the OS slider.
- Room ambience, sustained clock and projector/locomotive beds use Ambient; discrete instrument, lever, cart-motion, film-end and locomotive transition effects use Effects; all four compositions use Music. Sound never supplies a measurement or a puzzle solution.
- Region music is continuous across adjoining rooms; shared beds adjust gain/filter without restarting. Bed changes crossfade in about 0.8 s with at most one retiring voice per lane. Quiet reading/research rooms have lower trims. Motion ducks music to 60% of its scene trim. Rapid discrete cues are rate-limited and bounded to four active voices (brief retiring tails possible).
- Film playback mutes the ongoing Museum music without restarting it and uses the historical track plus projector loop. At normal completion the film score stops rapidly, the reel-end cue plays, and the regional music returns. Close and Skip cancel the film without a false ending cue.
- Outbound/return music follows existing 10 s travel animation, with start and whistle effects, interior and window-rattle layers. At the unexpected stop the music cuts rapidly, the brake cue plays, then stationary idle remains. Outside at wayside, only forest ambience is present. Onward travel uses the coastal-reveal score; on arrival the score fades and surf/idle remain. Music is a timed excerpt of the supplied composition; the complete game-compressed tracks are retained for later cinematic retiming.
- Reduced-motion travel and film skips do not launch long motion beds or cinematic music. A normal skip ends the soundtrack and does not fabricate a braking or reel-end cue. On hidden tab, scene change, close, reset, return to title or checkpoint restore, pending/active voices are canceled as appropriate; stationary state is reconstructed, not historical one-shots replayed. No change to existing visual durations or animation/gameplay outcomes.

## Scene profiles (actual mixer constants)

The multipliers below are relative to their separate bus slider, not device volume. LP = low-pass frequency.

| Scene | Main ambience | Additional local ambience | Music |
|---|---|---|---|
| Museum Front | Forest ×0.48 · LP 10,000 Hz | — | The Measure of Motion ×0.45 |
| Entrance Vestibule | Museum room tone ×0.70 · LP 8,500 Hz | — | The Measure of Motion ×0.65 |
| Lower Workshop Entrance | Underground ×0.54 · LP 2,200 Hz | — | — |
| Service Stair | Underground ×0.35 · LP 3,000 Hz | — | The Measure of Motion ×0.35 |
| Workshop Landing | Museum room tone ×0.65 · LP 8,500 Hz | — | The Measure of Motion ×0.58 |
| Mechanical Gallery | Museum room tone ×0.72 · LP 8,500 Hz | Clock ticking ×0.40 · LP 5,200 Hz | The Measure of Motion ×0.62 |
| Central Museum Hall | Museum room tone ×1.00 · LP 8,500 Hz | — | The Measure of Motion ×0.76 |
| Exhibition Gallery | Museum room tone ×0.88 · LP 8,500 Hz | — | The Measure of Motion ×0.72 |
| Research Library | Museum room tone ×0.52 · LP 8,500 Hz | — | The Measure of Motion ×0.42 |
| Carriage Archive | Museum room tone ×0.48 · LP 8,500 Hz | — | The Measure of Motion ×0.40 |
| Inventor’s Workshop | Laboratory room tone ×0.55 · LP 3,900 Hz | — | The Measure of Motion ×0.44 |
| Level Track Hall | Museum room tone ×0.65 · LP 8,500 Hz | — | The Measure of Motion ×0.48 |
| Incline Hall | Museum room tone ×0.68 · LP 8,500 Hz | — | The Measure of Motion ×0.49 |
| Motion Recording Room | Museum room tone ×0.54 · LP 8,500 Hz | — | The Measure of Motion ×0.38 |
| Vertical Motion Laboratory | Museum room tone ×0.54 · LP 8,500 Hz | — | The Measure of Motion ×0.38 |
| Timing Chamber | Museum room tone ×0.55 · LP 8,500 Hz | — | The Measure of Motion ×0.40 |
| Dispatch Office | Museum room tone ×0.54 · LP 8,500 Hz | — | The Measure of Motion ×0.55 |
| Museum railway platform | Tower wind ×0.42 · LP 8,500 Hz | Train idle ×0.72 · LP 7,000 Hz | The Measure of Motion ×0.30 |
| Passenger carriage, stationary | Train idle ×0.46 · LP 2,600 Hz | — | The Measure of Motion ×0.24 |
| Southbound railway | Train interior ×0.94 · LP 7,000 Hz | Window rattle ×0.38 · LP 4,900 Hz | Beyond the Museum ×1.00 · once |
| Train halted at wayside | Train idle ×0.36 · LP 2,400 Hz | — | — |
| Wayside relay house | Forest ×0.56 · LP 9,500 Hz | — | — |
| Passenger carriage, ready | Train idle ×0.47 · LP 3,200 Hz | — | — |
| Coastal approach | Train interior ×0.85 · LP 7,000 Hz | Window rattle ×0.32 · LP 5,000 Hz | Where the Land Meets the Sea ×1.00 · once |
| Coastal town railway station | Coastal surf ×0.50 · LP 7,500 Hz | Train idle ×0.27 · LP 5,500 Hz | — |

## Local effects (actual cue routes)

| Event | Recording | Relative effect gain |
|---|---|---:|
| `footstep` | Stone footsteps | 0.55 |
| `paper` | Page turn | 0.60 |
| `escapement` | Gears | 0.65 |
| `coupling-turn` | Gears | 0.70 |
| `coupling-latch` | Metal catch | 0.78 |
| `detent` | Small metal gear | 0.45 |
| `mirror-detent` | Small metal gear | 0.42 |
| `datum-seat` | Metal catch | 0.62 |
| `selector` | Electrical relay | 0.58 |
| `isolator` | Metal catch | 0.76 |
| `shunt-stop` | Metal catch | 0.76 |
| `incline-catch` | Metal catch | 0.60 |
| `incline-stop` | Metal catch | 0.72 |
| `diorama-contact` | Electrical relay | 0.50 |
| `keeper-release` | Service lock | 0.63 |
| `cover-open` | Metal hatch | 0.52 |
| `drum-feed` | Gears | 0.55 |
| `trace-stylus` | Small metal gear | 0.50 |
| `drop-catch-seat` | Metal catch | 0.64 |
| `drop-shield-latch` | Metal hatch | 0.53 |
| `drop-shield-open` | Metal hatch | 0.45 |
| `drop-clock-reset` | Small metal gear | 0.48 |
| `drop-release` | Electrical relay | 0.60 |
| `drop-capture` | Metal catch | 0.75 |
| `drop-clock-latch` | Electrical relay | 0.50 |
| `ticket-eject` | Ticket printer | 0.65 |
| `ticket-print` | Ticket printer | 0.65 |
| `ticket-pickup` | Page turn | 0.55 |
| `ticket-withdraw` | Page turn | 0.55 |
| `ticket-seat` | Page turn | 0.44 |
| `shutter-open` | Optical shutter | 0.64 |
| `phase-latch` | Metal catch | 0.70 |
| `module-pickup` | Metal catch | 0.55 |
| `module-withdraw` | Metal catch | 0.55 |
| `module-dock` | Metal catch | 0.68 |
| `dispatch-complete` | Page turn | 0.65 |
| `rail-points` | Gears | 0.74 |
| `rail-check` | Electrical relay | 0.55 |
| `rail-commission` | Metal catch | 0.78 |
| `rail-signal` | Metal catch | 0.72 |
| `review-confirm` | Electrical relay | 0.58 |
| `rail-board` | Stone footsteps | 0.60 |
| `rail-brake` | Train stop | 0.82 |
| `rail-whistle` | Train whistle | 0.72 |
| `rail-start` | Train start | 0.82 |
| `reel-cut` | Reel runs out | 0.68 |

## Imported sound preparation

20/20 supplied assets: sixteen Freesound recordings and four original compositions supplied by Billy Quarles. `scripts/prepare-museum-audio.py` uses the original files (not new downloads), 32 kHz PCM decoding, 35 Hz high-pass, energy-based excerpt selection, raised-cosine loop overlap where appropriate, short edge fades and measured RMS leveling with peak reserve and bounded gain. Encode mono 48 kb/s, stereo effects/ambience 64 kb/s, stereo music 80 kb/s. Selection is based on waveform/energy measurements, not a human audition. Original masters are unchanged; retain the supplied ZIP and music separately. `AUDIO-IMPORTS-323.json` contains exact filenames, source SHA256, source offsets/durations, loop overlap, encoded hashes, decoded measurements and credit URLs.

| Game recording | Source start (s) | Duration (s) | RMS dBFS | Peak dBFS |
|---|---:|---:|---:|---:|
| `museum-room` | 12.20 | 38.50 | -29.70 | -14.10 |
| `clock-tick` | 0.00 | 3.89 | -27.50 | -2.85 |
| `gear-turn` | 33.60 | 1.35 | -19.46 | -5.81 |
| `precision-gear` | 3.20 | 0.45 | -22.04 | -4.24 |
| `cart-roll` | 0.60 | 5.55 | -22.40 | -9.84 |
| `metal-catch` | 3.20 | 0.45 | -22.53 | -3.08 |
| `page-turn` | 0.00 | 0.68 | -26.62 | -3.50 |
| `stone-step` | 3.00 | 0.65 | -28.53 | -3.51 |
| `projector-run` | 13.40 | 8.40 | -22.38 | -8.21 |
| `projector-end` | 32.40 | 1.70 | -26.31 | -3.53 |
| `train-idle` | 21.00 | 22.80 | -21.41 | -7.23 |
| `train-start` | 12.00 | 3.20 | -19.47 | -4.98 |
| `train-interior` | 73.00 | 26.70 | -27.53 | -3.29 |
| `train-rattle` | 2.00 | 15.20 | -27.05 | -3.64 |
| `train-whistle` | 0.00 | 4.20 | -20.44 | -10.48 |
| `train-stop` | 28.60 | 3.00 | -20.44 | -8.15 |
| `measure-of-motion` | 0.00 | 176.19 | -19.44 | -3.84 |
| `echoes-of-iron-road` | 0.00 | 62.33 | -19.44 | -3.95 |
| `beyond-museum` | 0.00 | 106.42 | -19.86 | -3.57 |
| `land-meets-sea` | 0.00 | 108.43 | -20.32 | -3.92 |

Total added audio: 5,587,576 bytes (5.59 MB decimal). Full offline build grows by approximately 7.45 MB from base64 embedding. No external runtime audio network requests.

## Verification and listening limits

See root `RELEASE-VERIFICATION.txt` for actual results. Model/VM tests verify scene coverage, source hashes, legacy isolation, source reuse, independent mute, rapid navigation, cancellation and the output ceiling. The Chromium Web Audio test uses the real embedded recordings, checks decoding, graph transitions, mute, and actual sample peaks at maximum settings. It does not measure true intersample peak, human perceived loudness, or acoustic SPL. Source clips and transitions still require headphone/speaker listening review and final retiming when cinema visual lengths change. Freesound licensing follows the prior CC0 selection; source listings were not independently rechecked in this release.

## Later audit (after Chapter 3 design lock)

Perform a dedicated Prologue/Chapters 1–2 audio consistency audit, not a puzzle redesign. Inventory every scene and state, measure existing source RMS and peak, compare at the same player/OS settings, verify wind and forest levels (including legacy forest ×3.0), clock/generator/tram state, tower floor filtering, cave ambience and collapse, document handling, mechanical feedback and regional music crossfades. Bring prior chapters onto the scene-based volume reference only after comparison and listening; preserve all saved preferences, clue consolidation, science and route topology. Test silent and maximum settings, interrupted animations, checkpoints, phone/tablet output and full-media campaign. Chapter 4 remains frozen until separately approved.
