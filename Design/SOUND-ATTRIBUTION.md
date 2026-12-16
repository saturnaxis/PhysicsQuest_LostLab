# Ambient sound credits

All five source recordings are published under [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). The edits use the public high-quality MP3 previews served by Freesound. Source timestamps refer to those previews.

| Game file | Recording and creator | Freesound ID | Source clip | Final loop | Use |
| --- | --- | --- | --- | --- | --- |
| `coastal-surf.mp3` | [Ocean Waves Ambience](https://freesound.org/people/jcdeegs123/sounds/757115/) by **jcdeegs123** (@jcdeeganYT) | 757115 | 0:12–0:36 | 22 s | Coastal approach and muffled surf in the launcher room |
| `window-rain.mp3` | [Rain_Hitting_Window_9](https://freesound.org/people/SignatureSoundsOrg/sounds/869851/) by **SignatureSoundsOrg** | 869851 | 0:08–0:34 | 24 s | Survey office window rain |
| `lab-room-tone.mp3` | [Room Tone Small Apartment](https://freesound.org/people/artemditkovsky/sounds/860933/) by **artemditkovsky** | 860933 | 0:15–0:34 | 17 s | Test laboratory interior hum |
| `river-flow.mp3` | [River Flow 1](https://freesound.org/people/deadrobotmusic/sounds/591733/) by **deadrobotmusic** | 591733 | 0:12–0:36 | 22 s | Rear stairs, ferry dock, ferry controls, and the Pantheon Walk stone crossing |
| `pantheon-forest.mp3` | [Ambiance Natural Forest Birds Wind Loop Stereo](https://freesound.org/people/Nox_Sound/sounds/570492/) by **Nox_Sound** | 570492 | Full HQ preview | ≈30 s | Pantheon Walk woodland, steps, and house approach |

The four original room clips were high- and low-pass filtered, leveled toward −23 dBFS RMS with a peak ceiling, and edited with a two-second raised-cosine overlap between tail and head. Loops are encoded at 32 kHz. Coastal surf retains the source mono format, and the other beds are stereo. The game fades between recordings over approximately 0.8 seconds and adjusts gain and filtering between the indoor ferry station and the exposed dock.

Instrument and interaction cues are synthesized in the game from noise and a sine tone. They do not use additional recordings.

## Music

- **Timber and Tide** — soundtrack supplied by Billy Quarles. The game edit trims trailing silence and crossfades the loop boundary.

- **A Solitary Waltz** — Arrival Hall soundtrack supplied by Billy Quarles. Re-encoded for the offline build.
- **The Brass Caliper** — Instrument House soundtrack supplied by Billy Quarles. Re-encoded for the offline build.
- The walk uses only outdoor ambience. The forest loop is band-limited and re-encoded. The crossing uses the existing river bed.

The Instrument House and Arrival Hall use the existing room tone and synthesized interaction cues.

v0.1.71: The Brass Caliper is re-encoded at 80 kb/s stereo, 44.1 kHz. Decoded length is unchanged; RMS is approximately 0.44 dB lower, and the measured end/start sample discontinuity remains zero. Solitary Waltz and Timber and Tide retain their previous encodings. Human listening comparison remains outstanding.

v0.1.74: A Solitary Waltz and The Brass Caliper re-encoded at 64 kb/s, 32 kHz stereo, with 1.5 dB input attenuation for headroom. Both retain their decoded sample counts at a common 32 kHz reference; loop-boundary sample jumps remain below 0.00001. These are objective checks, not a subjective listening test. Timber and Tide unchanged.

v0.1.75: No recorded assets or encodings changed. Local clock, timing, generator and moving tram beds are synthesized by the game from deterministic noise and oscillatory components; wrench, gate, brake and arrival cues are also synthesized. Chapter 1 regional music and ambience source gains were rebalanced; see DEVELOPMENT.md for the measurements and STYLE-GUIDE.md for the reusable sound standards.

## v0.2.00 Cartography Tower pilot

No new recordings or music assets. The pilot reuses the existing forest and lab recordings at the landing and indoors, respectively, with the existing procedural step, paper, detent and latch cues. Regional music and final localized machinery are deferred to the later Chapter 2 audio milestone.

## v0.2.21 — Chapter 2

- **The Meridian Register** and **Beneath the Meridian** — Gemini compositions supplied by Billy Quarles. Stereo 32 kHz / 80 kb/s MP3, 1.5-second loop-boundary blend, attenuated for headroom, short edge fades. Regional mix trim 0.30; 0.8-second area crossfade.
- [Selected CC0 sources](Chapter-02/AUDIO-SOURCES.json) are catalogued but not bundled: source audio bytes were not available. Existing forest and room-tone beds and synthesized physical cues are the interim audible content. Import credits are generated in Chapter-02/AUDIO-IMPORTS.json when actual source bytes are supplied. No unacquired clip is credited as shipped.


## v0.2.22 — localized recordings

All nine supplied recordings are CC0. See [asset and excerpt ledger](Chapter-02/AUDIO-IMPORTS.json) for each original file, author, source URL, hashes, selected interval and game path. Wind and underground ambience still unacquired.


## v0.2.23 — environmental recordings

Wind Over Holehead Hill — Sandy-Ogilvie, Freesound 847257; Underground Ambiance — William020304, Freesound 593650. Both CC0, source and edit details in Chapter-02/AUDIO-IMPORTS.json. All 11 selected recordings are now included offline.


## v0.3.23 — Chapter 3 supplied field recordings and score

All sixteen field recordings were supplied as the exact Freesound originals selected earlier under the CC0-only policy. The prior selection reported CC0; listings have not been independently rechecked in this release. Keep original attribution and source hashes in [Chapter-03/AUDIO-IMPORTS-323.json](Chapter-03/AUDIO-IMPORTS-323.json). Verify source licensing at final publication acceptance.

| Game edit | Freesound recording / source filename | Source |
|---|---|---|
| `museum-room.mp3` | 697579__composingatnight__1800s-church-room-tone.m4a | [697579](https://freesound.org/s/697579/) |
| `clock-tick.mp3` | 212181__owlstorm__loopable-ticking-clock.wav | [212181](https://freesound.org/s/212181/) |
| `gear-turn.mp3` | 524027__sidequesting__gears.wav | [524027](https://freesound.org/s/524027/) |
| `precision-gear.mp3` | 831394__sheyvan__small-metal-gear.wav | [831394](https://freesound.org/s/831394/) |
| `cart-roll.mp3` | 481113__craigsmith__r20-27-large-metal-cart.wav | [481113](https://freesound.org/s/481113/) |
| `metal-catch.mp3` | 761156__wasserbjorn__small-metal-clank-2.wav | [761156](https://freesound.org/s/761156/) |
| `page-turn.mp3` | 749880__beussa__page-turned.wav | [749880](https://freesound.org/s/749880/) |
| `stone-step.mp3` | 757207__henkonen__footsteps-stone-floor.wav | [757207](https://freesound.org/s/757207/) |
| `projector-run.mp3` | 864881__oldome__communications-audio-visual-projector-16mm-switch-on-switch-off-forward-rewind-empty.wav | [864881](https://freesound.org/s/864881/) |
| `projector-end.mp3` | 411981__stefan021__film-projector-reel-runs-out.wav | [411981](https://freesound.org/s/411981/) |
| `train-idle.mp3` | 817161__craigsmith__train-idle.wav | [817161](https://freesound.org/s/817161/) |
| `train-start.mp3` | 473904__cauby43__steam-train-leaving-the-station.m4a | [473904](https://freesound.org/s/473904/) |
| `train-interior.mp3` | 133099__allh__steam-train-interior.mp3 | [133099](https://freesound.org/s/133099/) |
| `train-rattle.mp3` | 179348__lolamadeus__steam-train-in-motion-4-from-inside-window-rattling.wav | [179348](https://freesound.org/s/179348/) |
| `train-whistle.mp3` | 699746__jpgls__train-whistling.wav | [699746](https://freesound.org/s/699746/) |
| `train-stop.mp3` | 438765__craigsmith__g47-16-steam-train-in-stop.wav | [438765](https://freesound.org/s/438765/) |

Original music supplied by Billy Quarles: **The Measure of Motion**, **Echoes of the Iron Road**, **Beyond the Museum**, **Where the Land Meets the Sea**. Full game-compressed tracks are included; see the mix specification for current cue points.

### v0.3.39 — Licensing audit
All 20 Chapter 3 runtime hashes match the recorded import ledger. Freesound listings 757207, 411981, 133099, 179348, 212181, 831394, 749880 and 864881 explicitly displayed CC0 on 2026-12-14. The remaining 8 listings were inaccessible; earlier CC0 selection is not independent confirmation. Four supplied compositions require creator/provider distribution-rights confirmation. See Chapter-03/REPOSITORY-AUDIT-339.json for each source URL and status. Retain original credits; publication approval remains open.

## v0.3.41 — Earlier-chapter audio consistency

No new audio assets or encodings. Existing Museum `page-turn.mp3` (Beussa, Freesound 749880) and `stone-step.mp3` (henkonen, 757207) are also routed to earlier paper/step cues. Refer to existing Museum ledger and v0.3.39 independent source-rights review; reuse does not resolve any previously open distribution permissions. All 41 bundled audio asset hashes are unchanged. Source-level measurements and mix rationale are in `EARLY-AUDIO-341-LEVELS.json` and `EARLY-AUDIO-341.md`.

### v0.4.05 — Station UX consistency

No new sources or encodings in v0.4.05. Chapter 4 reuses existing recorded paper, step, mechanical detent, catch, unlock and relay cues. Timber and Tide remains the regional score with measured gain trim, and the existing protected summed bus is used. Prior distribution-rights limitations remain.


### v0.4.08 — Production and travel polish

v0.4.08: no new imported audio or encodings. Procedural ferry motor bed generated in code, existing coastal surf and recorded effects reused. Protected buses and pending distribution-rights checks unchanged.
