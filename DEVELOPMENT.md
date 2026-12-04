# Development and deployment

## Tier 2 — Instrument House

The Tier 2 packages share a cumulative source tree. The version selects which room interactions are enabled in the `0.1.01`–`0.1.06` snapshots. The `0.2.00` milestone enables the certified departure door. Run `npm test` and `npm run build` from an extracted source package. Each web package launches from its own `index.html` offline.

The room and viewpoint registry is in `src/js/areas.js`. `src/js/instrument-model.js` contains independent v1 scenario generation and pure apparatus models. `src/js/instrument-house.js` registers routes, visual scenes, evidence, goals and interactions. House progress has its own save per mode and a version 3 checkpoint envelope. Existing Chapter 4 export versions 1–2 still import. Upgrading a route preview saved beyond a newly locked door resumes in the workshop that now controls access.

| Task | Evidence required | Trial and acceptance |
| --- | --- | --- |
| Seat the collar | Caliper reading in mm. Maker’s plate lists stock bores in cm and specifies diametral clearance. | Convert stock bore to mm and subtract shaft diameter. The inclusive 0.05–0.15 mm band is checked in integer hundredths of a millimetre. |
| Calibrate the divider | The log provides count and exact gate duration. The manual gives the target and the divider relationship. | Divide the count by gate duration to find the input rate. Set an integer number of pulses per output and submit a prediction. Prediction, sensor and target must agree at 0.01 s resolution. The measured result uses the simulation model. |
| Certify the instrument | The certification docket explains which slips the press checks. | Recheck both accepted trials against the active scenario, then print one certificate. |
| Investigate dimensions | The pendulum maker’s notebook specifies length and acceleration as the model variables. | Compare the units of each proposed expression. The successful optional trial records the time dimension and leaves the multiplier undetermined. |

The six square WebPs share normalized hotspot and indicator coordinates. Stage 6 adds the room art and score, with named fallback controls in each illustrated view. See `SOUND-ATTRIBUTION.md` for the regional score provenance. Run `python3 tests/instrument_house.py` against the built milestone for an offline desktop and simulated touch playthrough. Set `CHROMIUM_PATH` for a custom Chromium executable. The test derives its settings from the HTML evidence and checks retry, focus return, checkpoint validation and journal exports.

### v0.1.00

Completed Tier 1 for the Coastal Signal Station, with an offline build, isolated play modes and backward-compatible checkpoint import.

### v0.0.49

Validated every art and audio reference through the build manifest and retained the single-file offline build.

### v0.0.48

Added the regional entrance, separate campaign and assignment progress, and a discovered route map.

### v0.0.47

Scoped Chapter 4 evidence, formulas, goals, journal exports and deterministic scenarios to the station.

### v0.0.46

Added stable area checkpoints, legacy migration, and validation before restoring progress.

### v0.0.45

Added route-based room transitions and Back now restores the originating viewpoint.

### v0.0.44

Registered the Coastal Signal Station and its legacy locations, with a v0.0.43 checkpoint fixture.

## GitHub Pages

Commit the source (including `.github/workflows/pages.yml`) to `main` in `PhysicsQuest-LostLaboratory`. Generated `dist/` is ignored; the source ZIP includes it for offline play. In repository **Settings → Pages → Build and deployment → Source**, choose **GitHub Actions**. Push to `main` or run **Deploy and release Lost Laboratory** manually on `main`.

The workflow installs, tests, builds and deploys the exact web artifact. After successful deployment it creates a release with the matching changelog entry and a web ZIP, if that version has not already been released. It does not overwrite an existing release. No personal token is normally required; the workflow scopes its own token permissions.

For each new patch, run `npm version patch --no-git-tag-version`, add the padded version heading to `CHANGELOG.md`, and run `npm test` and `npm run build` before committing. npm `0.0.8` maps to display `0.0.08` and tag `v0.0.08`. A minor milestone uses `npm version minor --no-git-tag-version` (e.g. `0.1.00`). No manual tag is necessary.

## Release checklist

1. Compare the release diff and changelog against [STYLE-GUIDE.md](STYLE-GUIDE.md). Add any new style conventions to the relevant sections, then set its **Last reviewed release** line to the release version. Advance the review version after checking a release with no style changes.
2. Update the package version and changelog, run the tests and offline build, and include the guide in the root-level source ZIP.
3. Commit the guide with the release changes before deploying. The Pages workflow checks that its review version matches the release version before packaging.

## Source map

- `src/js/state.js`: investigation state, migrations, and checkpoints.
- `src/js/ui.js`: shared instrument controls, evidence, journal, hints, and exports.
- `src/js/rooms/`: room scenes, equipment, and shared relay controls.
- `src/js/main.js`: room routing and startup. Keep it last in the scripts listed in `src/index.html`. The build uses that order to bundle the scripts in a single private scope.
- `src/physics.js`: deterministic scenarios and analytical models.
- `src/style.css`: room, hotspot, apparatus and notebook styling.
- `src/index.html`: shell, navigation and journal dialog.
- `scripts/build.cjs`: dependency-free standalone HTML build. The build embeds both room and approach WebPs in the same HTML used for Pages and offline play.
- `tests/physics.test.cjs`: numerical model regressions.
- `tests/browser_smoke.py`, `tests/embedded_timer.py`, `tests/room_evidence.py`, `tests/survey_office.py`: local Playwright/Chromium tests. Run after building. Set `CHROMIUM_PATH` if Chromium is installed outside `/usr/bin/chromium`.

## Launcher room

The launcher uses three aligned crops of an embedded WebP. Drafting inputs use the active survey scenario. The survey datum marks the lower edge. The worksheet and capsule collision model use the centre one half-height above it. The worksheet checks the drop below the line of aim once and uses that quantity for the dial setting. The saved launch plan is logged once. With the instructor query option, each trial records whether a complete draft preceded it. Previously completed launcher saves retain access.

## Test Laboratory

The laboratory uses three square crops of an embedded WebP. Room turns are view-only. Receipt transfers and reader state persist with the existing lab save. The bench uses the measured time directly from the accepted shot, and the station computer verifies both receipts against the accepted results before opening the launcher door.

## Survey Office pilot

The room image (`src/assets/survey-office.webp`) defines a fixed 3:2 frame. Desktop hotspot coordinates in `src/style.css` are percentages of that frame. The transparent buttons retain accessible names and keyboard focus indicators. The image, hotspots, beacon and latch all use the same frame at every width.

The close-up uses a native dialog and reuses the survey equipment controls. Chart coordinates come from the active scenario and stay in readable HTML. Evidence uses the existing clue identifiers and journal records. The door and both indicators derive from the existing survey milestone (`done[0]` in save schema 3), so existing saves need no migration.

The new browser test derives the two signed settings from the chart display and exercises wrong and correct settings, touch, keyboard focus, reload and traversal through the unlocked door.

The coastal approach uses six perspective crops of one WebP. The current step is stored in schema 3, and existing in-room saves start with the route completed. The notice uses the existing journal clue identifier. Handbook equations use browser-native MathML in the offline build.

Precision rules: exact heights of 4, 5 or 6 m; g = 9.81 m/s²; laboratory time and range displayed to 3 significant figures. Selected test speeds of 10.0, 10.2, 10.9 or 11.0 m/s ensure the quotient of displayed measurements rounds to the actual speed at 0.1 m/s. Both speed dials use 0.1 m/s; the helm uses 0.1°; survey travel uses 1 m. No calibration factor. Every supported parameter combination must remain solvable from displayed values. Physics assumes uniform gravity, no drag, and constant ferry velocity. Client-side state is not a secure grading mechanism. Test accessibility and workload before formal classroom use.

For each revision, run the browser note contrast checks after building. They check visible note text against its computed solid background at 4.5:1 or higher. Visually review decorated paper, image-backed text, and the sticky headers at narrow widths as well.

## Tier 1 baseline

The exact v0.0.43 source archive has SHA-256 `8179da60c232d723b7a77ccb1bf352c1a23f366e8aef7edf4f4671937a09125f`. Its 16 Node tests passed before changes. The archive's checkpoint handler generated `tests/fixtures/v0.0.43-ferry.json` through Save Checkpoint, using preloaded sample progress at the ferry helm. It captures envelope version 1 with investigation schema 3.


The design reference was `LostLaboratory-Area-Style-Guide-v2-draft(1).md` (SHA-256 `6e1236d737c4e18d34897ee1a4a550133a66fc875bff65a3a8a8de6fe17b3550`).

### Tier 1 release structure

- `src/js/areas.js` defines stable chapter, room and viewpoint IDs, route gates, and the legacy coordinate mapping. `station-content.js` registers the existing Chapter 4 scenario functions, evidence and formula references.
- Envelope 2 writes the active area and per-area progress by stable area ID. At the Tier 1 milestone the only playable area was Chapter 4. Its original envelope remains supported. The original campaign save key remains the default and the assignment uses its own key. Audio preferences remain shared.
- The asset manifest includes artwork and audio referenced by the built sources. The build rejects missing registrations, unused entries and missing files.
- The release web ZIP contains the standalone HTML and version metadata. The source ZIP includes the original Pages and automatic release workflow.

## Pass C artwork pilot

The source archive contained the production WebPs. A search by room and subject did not locate larger masters for these three views. The pilot used the same composition and compared the native and resampled candidates at 390 and 640 pixels wide. Both switchboard states used the same 1200 × 800 target. The candidates softened small markings at the lower quality settings and offered no meaningful recovery of detail at higher settings. The production files therefore retain their original pixels and hotspot alignment.

| Asset | Production bytes | Candidate Q78 Δ | Candidate Q80 Δ | Candidate Q82 Δ |
|---|---:|---:|---:|---:|
| Fitting Workshop, 1024 × 1024 candidate | 74,912 | +18,764 | +25,150 | +32,712 |
| Switchboard closed, 1200 × 800 candidate | 84,670 | −12,994 | −7,074 | +490 |
| Switchboard open, 1200 × 800 candidate | 77,900 | −11,410 | −5,526 | +868 |

The retained scene assets add zero bytes to the offline build. The title screen shares the existing Arrival Hall data URI. The v0.1.17 standalone HTML measured 14,838,745 bytes. The v0.1.19 standalone HTML measures 14,855,840 bytes, an increase of 17,095 bytes from markup, styles, and scripts.

## Adventure interaction pass (0.1.25–0.1.30)

The chapter scenario generator and physical validation rules are unchanged. The caliper uses the same exact hundredth-millimetre model. The service key is stored in campaign state; carried objects are derived from installation and filing flags. Timing and certification rooms are explorable before repair, but the controller cannot run without the reference clock and the press requires verified slips. Existing room IDs and checkpoint formats remain. The tram ride is a saved intermediate view.

Run `npm test` and `npm run build` before release. `python tests/adventure_campaign.py` exercises the new campaign sequence. For a restricted browser preview, `LAB_EMBEDDED_TEST=1 python tests/adventure_campaign.py` loads the HTML directly and substitutes in-memory storage. The latter does not verify native browser persistence.

The environment artwork and most scene viewpoints remain those of 0.1.24. The new close-ups use procedural layered SVG/CSS; a dedicated photorealistic apparatus and spatial continuity pass is still outstanding. Chapter 2 and 3 remain placeholders.

## Exploration and discovery (0.1.37)

The new optional loop joins Clock Hall, Service Gallery, Archive Passage, Reference Archive, Stock Room, Fitting Workshop, Timing Service Wall and Timing Workshop. All new rooms use stable IDs and reciprocal connections; `house-discovery.js` owns their scenes, evidence and mechanisms. The normal physics route and gating conditions remain. New discovery flags and a bounded return-history list are additive fields in the existing checkpoint schema. Older saves default to no optional discoveries and an empty return history.

Four distinct scene backgrounds were generated for this release, then exported as WebP; four matching component close-ups are crops. Numerical instruments retain their established renderers and models. Dedicated new stair and tram camera views, realistic moving clockwork components, accurate calibrated scale overlays, press/receipt motion, and room-scale generator restoration remain art priorities. Retain the campaign order Arrival Hall → Pantheon Walk → Instrument House → Sky Tram → Cartography Tower → Museum of Motion → Coastal Signal Station; Chapters 2–3 remain deferred.

Repository cleanup: the old unused monolithic `src/app.js`, three unregistered media assets, superseded campaign plan and apparatus audit were removed. The durable guidance is in this document and STYLE-GUIDE.md; prior documents remain in Git history. Do not commit generated `dist/`, `release/`, caches, or local Git metadata. Run `npm ci`, `npm test`, `npm run build`, the verify and package blocks in `.github/workflows/pages.yml`, `LAB_EMBEDDED_TEST=1 python tests/adventure_campaign.py`, and `python tests/discovery_routes.py`. The last two browser tests require Playwright and Chromium.

## 0.1.39–0.1.45 integration notes

The source baseline is 0.1.37 with 0.1.38 document assets merged forward. The eight apparatus photographs are separately generated atlas tiles used alongside the live calibrated models, not replacements for their numerical scales. New stair and tram views are provisional low-resolution crops from generated artwork; preserve the established navigation graph and replace them with full-size scene masters in a later art pass. The short reference instrument selection gates new certifications only; previously completed certification remains valid. The optional propagation exercise uses independent standard uncertainties and a one-standard-uncertainty screening rule, not a guarantee of conformance. Do not add mandatory routes or puzzles to meet art targets.

## Integrated apparatus releases (0.1.48–0.1.54)

The working Chapter 1 interfaces now use separated photographic-style parts and live calibrated controls rather than a hero image above a second representation. The industrial drive is illustrative: pulley and belt motion is state-linked, not an engineering simulation. The optional cabinet and grille use scene-derived cutouts with the original hardware removed from their stationary faces. The key, some secondary indicators and labels remain SVG/CSS; the drawer interior and open states are composited rather than full matching photographic renders. The provisional staircase/tram backgrounds from 0.1.42–0.1.43 remain. Chapter 4's technical diagrams and physics are intentionally unchanged. Keep Chapters 2–3 deferred; verify the one-hour target with representative students rather than assuming it from automated runs.

Run `npm test`, `npm run build`, and the packaging shell block in `.github/workflows/pages.yml` for every release. With Playwright and Chromium, run `LAB_EMBEDDED_TEST=1 python tests/industrial_art.py` for the full campaign including generator failure outcomes and tram interlocks; repeat with `TEST_WIDTH=390` for touch layout. Run `python tests/discovery_routes.py` and `python tests/opening_polish.py` for saved discoveries and opening interactions. The embedded browser fixtures use in-memory storage.

## 0.1.58–0.1.60 navigation and environment pass

Explicit local-direction exits, physical backtracking and separate perimeter movement controls are implemented. The new Clock Hall is a dedicated 1254-square render. Six other principal rooms and four discovery rooms received conservative native-resolution restoration, not newly generated high-resolution detail. The older original lower stair and crossing art were recovered at larger native sizes, and the upper staircase uses a clean 600-square crop from a single new render with no painted-in arrows. Middle stair, tram boarding and actual tower landing remain provisional; their original proportions are preserved. Generated images containing promotional layouts were excluded. Further native high-resolution replacements remain outstanding. No chapter puzzle logic, physics model, story content, or Chapter 4 art was changed. The navigation rails occupy space outside the scene to avoid overlapping hotspots. The four-direction arrows are not part of the generated artwork.

## v0.1.63 certification and environmental pass

The certification press is now interactive while blocked: the attempt shows missing seated reference instrument verification and/or missing verified fitting/timing slips. The actual stamping interlock is unchanged. All eight combinations are tested; the campaign tests also attempt pulls before the check and after a rejected instrument trial.

Art status: dedicated Fitting Workshop 1254×1254 (previous 512×512), aligned to the unchanged map; wider upper stair native crop 850×850 (previous 600×600). The prior Clock Hall is already 1254×1254. Other generated outputs were unusable interface illustrations rather than standalone room backgrounds, so no claim of complete native-resolution replacement is made. Remaining dedicated full-resolution art: Timing Workshop, Certification Office, Reference Archive, Generator Room, Tram Platform (512 px); Service Gallery, Archive Passage, Stock Room, Timing Rear (623 px); lower and middle stairs (519 square and 370×281), upper stair (850 square), tram boarding (372×282), crossing (717 square), tower landing (230×129). Keep the actual floor plan and inspect regions during replacements. The press retains its original work surface because the tested replacement looked repetitive. No source files are retired in this release.

## v0.1.64 narrative bindings and environment continuation

The Red/Blue books use separately recolored transparent 1200×900 textured blank spread assets. Both preserve the exact parchment, corner guards, page geometry and live prose; the ribbon is in the upper margin. Timing Workshop is a new native 1254×1254 room render, with four clue/apparatus hotspots and two side exit regions registered to physical objects; no route or physics changed.

Environmental art remains incomplete: other generation outputs were release posters with baked text, so they were rejected. No resolution claim is made for the unchanged rooms. Dedicated replacements still needed: Certification Office, Reference Archive, Generator Room, Tram Platform; four discovery rooms; lower/middle/upper stair views, boarding/crossing and tower landing (upper and crossing already intermediate quality). Do not crop promotional collages, upsample solely to meet a dimension test, or duplicate a generator scene as a new room. No files retired.

## v0.1.65 live inspection and repair polish
The caliper and divider now use their original live SVG as the lens source, with a noninteractive clipped magnification layer and optional witness mark. The survey-chart loupe remains unchanged. The Clock Hall uses a cleared stationary photograph and extracted pendulum sprite when repaired; reduced-motion users retain the original still. Remaining room backgrounds except Reference Archive retain their previous native resolution. The new archive uses dedicated 1254-square art. Remaining high-resolution scene replacements, portal socket regeneration and full journal artwork are outstanding.

## v0.1.66 coupling service and environmental continuation
The generator uses a side elevation of two coaxial shafts connected by a split clamp sleeve. One screw is already secure; the remaining captive screw has 1.20 cm flats, so the 12 mm wrench tightens it. The original `couplingSeated` Boolean is retained for existing saves (now interpreted as secured); no schema or physics change. The one-second animation illustrates final tightening, not a specified number of turns or torque. The wrench is removed automatically, then drive engagement closes an illustrative guard. Surface highlights and the orbiting clamp face depict a common axis, not an engineering dynamics simulation. Scene-derived housing crops and live SVG geometry are deliberately combined for a readable mechanical view. Generator environment is 1254-square native art, with map-compatible stair and clue targets. The attempted certification scene returned a promotional collage and was excluded. Other low-resolution scenes remain unchanged. Retired assets: `src/assets/apparatus/industrial-flywheel.webp`, `src/assets/apparatus/industrial-pulley.webp`, `src/assets/apparatus/industrial-coupling.webp`. Apply those deletions when overlaying a Git checkout.

## v0.1.67 service hardware and middle staircase

The new generated transparent service key is shared by drawer, inventory and reserve keyway. The optional cabinet uses the existing photographic clock-door asset and a matching oak texture crop, with separate brass keepers and a fixed recess. This is a composite, not a new matched cabinet render. The middle staircase uses the original 542 × 542 view recovered from the earlier source archive, replacing 370 × 281; forward movement is aligned to the visible stair. Certification Office, rooftop tram platform, boarding interior and tower landing remain at their earlier resolutions; generated infographics were rejected. No map or puzzle-state changes; no file removals in this release.

## v0.1.68 environment continuity
Certification Office is a dedicated native 1254-square render. Three unused discovery-room openings have been closed using perspective-warped matching door art, at their original 623-square resolution. Existing exits, clues, physics and saves are unchanged. Remaining tram platform, boarding, landing, discovery rooms and stairs still need dedicated high-resolution art. No promotional images or upsampled collage crops included. No file removals.

## v0.1.69 narrative surfaces
Portal recesses are composited into the original 657 × 692 ring photograph at its existing mounts; no new core, location, glow, or activation. Existing blank book and masonry textures provide flexible field-book sheets and carved-inscription presentation; these are texture composites, not new high-resolution generated backgrounds. The awakening uses the existing darkened Arrival Hall with reduced-motion support. All content stays live and exportable. Outstanding native high-resolution environments from v0.1.68 remain outstanding. No new promotional artwork, file retirements, or physics changes.

## v0.1.70 mechanical immersion
Two short photographic texture strips derived from the existing full-resolution rooms animate the visible timing rim and a shaft surface only after restoration. The rim animation is illustrative, not an exact simulation of the gear train or reference frequency; the shaft texture roll preserves the housing and does not imply a new engineering model. Both are registered to the original scene pixels and hidden in reduced-motion mode. Room animations pause during modal inspection. Locked certification and roof passages now report the missing requirement when attempted by mouse, touch or keyboard; actual movement remains gated. Remaining low-resolution tram, stair, landing and discovery room masters are not replaced in this pass. No new promotional or summary art is included. No file retirements.

## v0.1.71 Chapter 1 release candidate
Repeated CSS background URLs now share a single custom property per image in the standalone build; the development stylesheet and manifest stay unchanged. Certification and Timing Workshop WebP recompressions preserve 1254-square dimensions and passed SSIM >= 0.985 and edge PSNR >= 35 dB versus the v0.1.70 assets; timing motion was recomputed to match. The Brass Caliper is 80 kb/s stereo at 44.1 kHz: decoded sample count unchanged, RMS -0.44 dB, waveform correlation 0.99924, boundary sample jump zero. Solitary Waltz candidates failed the peak guard and were rejected; Chapter 4 audio unchanged. No claim of a human audio audition. The asset manifest is authoritative; unregistered legacy files are not embedded. Retired files (delete from existing checkout for cleanup; not needed for building):
- `src/assets/apparatus/archive.webp`
- `src/assets/apparatus/caliper.webp`
- `src/assets/apparatus/clock.webp`
- `src/assets/apparatus/divider.webp`
- `src/assets/apparatus/fitting.webp`
- `src/assets/apparatus/generator.webp`
- `src/assets/apparatus/press.webp`
- `src/assets/apparatus/tram.webp`
- `src/assets/polish/archive.webp`
- `src/assets/polish/clock.webp`
- `src/assets/polish/press.webp`
- `src/assets/polish/timer.webp`

### Classroom acceptance (not yet performed)
- Run the Chapter 1 campaign and independent assignment with first-time representative students; target approximately 45–60 min including calculations and investigation, without a walkthrough or forced extra travel. Record completion times, incorrect attempts, hints used, optional exploration time, and any correct rounded response rejected. Review confusing transitions before adding content.
- Verify actual iOS and Android touch, rotation/fullscreen, sound and save/load in a normal browser, including native persistence and offline checkpoint download/import. Run both reduced and normal motion. Listen to loop seams and compare compressed music against v0.1.70.
- Outstanding environment masters: rooftop tram platform (512 square), four discovery rooms (623 square), lower/middle/upper stairs (519/542/850 square), tram boarding (372×282), crossing (717 square), tower landing (230×129). Preserve artwork and fixed map until suitable dedicated room renders are available. No promotional layouts or collage crops. These are not high-resolution replacements.
- This is a candidate, not a classroom-validated final release. Obtain owner acceptance before v0.2.00. Chapters 2–3 are deferred; Chapter 4 mechanics and media remain intact.

### v0.1.72 targeted artwork fixes
- Four Pantheon trail-marker close-ups use the new 1448 × 1086 nailed-paper board asset. Existing environmental signposts, statue inscriptions and saved evidence IDs remain unchanged.
- Tower landing now uses the supplied native square 1254 × 1254 image instead of the 230 × 129 crop. Removed the legacy letterbox hotspot correction for that scene and aligned three records and the tram return. No other room or puzzle changes.

## 0.1.73 mobile investigation layout

Compact CSS uses the dynamic viewport, proportional artwork, side-by-side short-landscape workstations and scrollable overflow for long content. The desktop layout and all physics logic are unchanged. Seeded renderer measurements across nine Chapter 1 dialogs: at 844×390, vertical overflow totals 3716→426 CSS pixels (5/9 rather than 1/9 fit without scrolling); at 390×844, 1007→280 (8/9 rather than 5/9 fit); at 667×375, 3880→604; at 360×640, 2315→714. These are representative initial dialog states, not a guarantee that feedback, extra records or the optional uncertainty expansion fit. `tests/mobile_investigations.py` and `tests/mobile_station_layout.py` use test-only seeded renderers; `LAB_EMBEDDED_TEST=1 TEST_WIDTH=844 TEST_HEIGHT=390 python tests/industrial_art.py` exercises the full campaign in landscape. Portrait run with TEST_WIDTH=390 also passed. Chapter 4 layout checked for horizontal overflow, not a full functional Chapter 4 playthrough. Real phones, native browser chrome/keyboard and GitHub deployment remain unverified.
