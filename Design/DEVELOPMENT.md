# Development and deployment

Technical reference and full implementation history, distinct from the faculty-facing [GAME-DEVELOPMENT-NARRATIVE.md](GAME-DEVELOPMENT-NARRATIVE.md). See [README.md](README.md) for documentation ownership. Paths beginning `src/`, `scripts/`, `tests/` or `.github/` are repository-root paths.

## Current production policy — v0.4.10

The reconstructed v0.4.10 source is the current confirmed archive baseline; Git branch/commit is not established by the archive. Historical sections below do not override this policy.

> Develop the game through recoverable, narrowly scoped increments. Prefer targeted source changes and reusable automated verification over repeated whole-project packaging and analysis. Separate lightweight design and isolated fixes from coordinated integration, audiovisual production, and milestone acceptance. Preserve the established scientific correctness, instrument precision, in-world discovery, accessibility, narrative continuity, checkpoint compatibility, and locked-chapter boundaries at every stage. A smaller release artifact never justifies lower quality or missing verification. Maintain one canonical repository and current governing documents; retain full release artifacts at meaningful playable milestones or when explicitly requested. Record the baseline, scope, tests actually performed, residual limitations, and recovery path for each increment.

### 2. Adopt three development modes

| Mode | Use for | Expected output |
|---|---|---|
| **Design / lightweight (default for planning and small changes)** | Physics derivation, puzzle specifications, in-world lore, targeted JavaScript/CSS/HTML changes, test design, isolated bug fixes | Focused explanation, complete applicable Git diff or exact code replacement, affected files, test commands, and concise changelog entry |
| **Implementation / integration** | Applying a batch of approved patches, coordinated multi-file changes, shared mechanics, state or checkpoint changes, significant new apparatus | Applied source changes, focused automated checks, regression results, dependency notes, updated version and relevant documentation |
| **Milestone / acceptance** | New chapter completion, major playable milestones, art/audio production, end-to-end UI and gameplay audits, cross-chapter acceptance, release builds | Validated cumulative source, necessary playable/deployment artifacts, release notes, verification report, and remaining limitations |

Use the lowest-cost mode appropriate to the request. A simple question or planning request should not trigger whole-project execution. A targeted implementation request should actually implement the scoped change when tools and source are available; do not silently substitute advice for implementation. If the user requests patch-only output, provide it without executing or packaging. If the requested change requires a broader integration pass, explain the reason and ask before expanding significantly beyond the requested scope.

For chat-only work, favor the available Instant model for planning and small code suggestions; the user can choose a higher-reasoning model when necessary. Do not promise that a particular tool call, file operation, or model will consume a specific quantity of allowance. Scope the work rather than trying to select or bypass metering.

### 3. Patch-first release policy

- Retain the established three-component numeric version convention (major.milestone.patch). Each approved, implemented increment should have a recoverable Git commit; use tags for versioned states where appropriate. Keep version metadata synchronized and do not tag unverified work as an accepted milestone.
- For small increments, prefer a unified diff, small patch ZIP containing only changed files when necessary, or a local Git commit. Include the precise baseline version/commit, changed paths, apply instructions, and acceptance checks. Binary assets require actual files, not placeholder diffs. Identify dependencies and prerequisites.
- Do not regenerate full source ZIPs, web ZIPs, standalone HTML, screenshots, duplicated documentation or large media by default for every small increment. These should be generated for milestone/acceptance releases, when needed for a specific playtest, or when explicitly requested.
- Keep a single canonical repository and canonical design/continuity documents; update the affected sections in place rather than creating another versioned copy of each unchanged document. Preserve the changelog's release-summary headers and history.
- Test each targeted increment as appropriate; package fewer artifacts, not less reliable code. Maintain the existing chapter lock and acceptance gates. Distinguish planned, implemented, statically checked, browser-tested, physically device-tested, and student-piloted states.
- Preserve completed chapter milestones within the user's existing ten-version Library retention policy. Retain unique original assets and current continuity/design records. Do not delete old archives, rewrite Git history, or push/deploy changes without specific authorization. Git tags and backups must be verified as recoverable before any separate cleanup.

### 4. Automate repeatable work

Inspect the existing project scripts and workflows before proposing replacements. Reuse or extend working tooling, preferably as one bounded developer-productivity task separate from gameplay features. Aim for:

- Local commands for version consistency, changelog validation, syntax checks, asset/reference checks, focused tests and complete regression tests.
- Playwright or existing browser-harness checks for monitor/tablet layouts, navigation/back hotspots, control operability, checkpoint compatibility, tickets, optional discovery, puzzle precision, audio controls, and locked-chapter regression.
- Deterministic source/web/standalone packaging only when requested, with existing GitHub Pages deployment compatibility and clean repository contents.
- GitHub Actions for automated validation and reproducible milestone builds. Make build and deployment separate operations; preserve user control over publication.
- A lightweight file map and AGENTS.md (or existing equivalent) that explain architecture, test commands, release modes and frozen areas. Add these only if useful; avoid duplicating existing canonical documents.

Do not claim that tests were executed merely because a test script was written. Report actual results and distinguish reduced-media or headless tests from full-media visual/audio acceptance, real devices and student pilots.

### 6. Standard response for subsequent increments

For an incremental request, report concisely:

1. Mode selected and baseline version.
2. Requested change and affected files.
3. Patch or implemented changes, with dependencies.
4. Tests performed and results (or commands for the user to run when operating in patch-only mode).
5. Version/changelog update, unresolved issues, and whether a milestone build is warranted.

For milestone requests, add the relevant full route, physics, UX, checkpoint, audio, deployment and regression evidence, and produce only the necessary cumulative release artifacts.


Existing Pages automation deploys and packages on main pushes; until separately revised, use local commits or non-main branches for incremental work. Do not push without authorization.

## Current baseline and how to read this file

**v0.1.75** is the current Chapter 1 gameplay baseline; it incorporates the final audio polish and expanded development standards. v0.2.00 now implements the first Cartography Tower datum investigation; see the current milestone appended below. Sections below preserve earlier development history, including historical descriptions of artwork and milestone targets. Those historical descriptions are not current implementation requirements. Use the final handoff sections and [STYLE-GUIDE.md](STYLE-GUIDE.md) for current standards. Historical planning and audit sections are retained; the v0.1.75 implementation record supersedes them where appropriate.

## Tier 2 — Instrument House (historical baseline)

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

Commit the source (including `.github/workflows/pages.yml`) to `main` in the existing repository identified in the current README (`saturnaxis/PhysicsQuest_LostLab`). Verify the configured remote before pushing. Generated `dist/` is ignored and excluded from current source ZIPs; the standalone HTML and web ZIP are separate deliverables. In repository **Settings → Pages → Build and deployment → Source**, choose **GitHub Actions**. Push to `main` or run **Deploy and release Lost Laboratory** manually on `main`.

The workflow installs, tests, builds and deploys the exact web artifact. After successful deployment it creates a release with the matching changelog entry and a web ZIP, if that version has not already been released. It does not overwrite an existing release. No personal token is normally required; the workflow scopes its own token permissions.

For each new patch, run `npm version patch --no-git-tag-version`, add the padded version heading to `CHANGELOG.md`, and run scope-appropriate checks before committing; run `npm test` and `npm run build` for integration and milestone gates. npm `0.0.8` maps to display `0.0.08` and tag `v0.0.08`. A minor milestone uses `npm version minor --no-git-tag-version` (e.g. `0.1.00`). No manual tag is necessary.

## Release checklist

1. Compare the release diff and changelog against [STYLE-GUIDE.md](STYLE-GUIDE.md). Add any new style conventions to the relevant sections, then set its **Last reviewed release** line to the release version. Advance the review version after checking a release with no style changes.
2. Update package version and changelog for gameplay increments; run scope-appropriate tests. Build offline and include the guide in the root-level source ZIP when milestone packaging is warranted. Documentation-only policy adoption does not increment gameplay version.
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

## Chapter 1 final polish (0.1.74)
The rooftop tram platform is now a dedicated native 1254-square environment. The new route and clue target bounds and restoration overlays follow the visible door, controls, lamp and plates; the topology is unchanged. Title animation respects reduced motion. A fourth loupe target reveals a bezel inscription with an optional eastward hint, scoped to Arrival Hall evidence. Existing work order, inspector log, generator shift log and alignment crew note contain short conflicting historical annotations; old saved records remain and updated transcriptions are logged when revisited. The chapter finale asks which of two explanations the alignment records might support. No new mandatory steps, no Chapter 4 changes. The compression target is advisory; retain native images and adequate audio quality. Physical-device testing, listening comparison and student timings remain outstanding. Chapter 2 begins with v0.2.00 only after review.


## v0.1.74 audio audit and original v0.1.75 proposal (historical)

The instructor reported that the background music masked mechanical ambience in the last test. Before adding recordings, inspected `src/ambient.js`, its callers, the registered MP3s and their credits. This audit is a documentation update only. No settings, source code, audio encodings or assets have been changed. At the time of the audit, v0.1.74 was the baseline. See the v0.1.75 implementation record below.

### Existing sound system

- `src/ambient.js` owns `stationAmbient`, the Web Audio context, buffer cache, room profiles, regional music, volume controls and short synthesized cues. Existing methods: `setRoom(room, dockStep, houseScore)`, `clearRoom()`, `cue(name)`, `dispose()`. No continuous machine-specific loop API currently exists.
- `channels` defaults to `{ambient:10,effects:20,music:5}`. Each slider controls an independent gain, with localStorage keys `lost-laboratory-sound-ambient`, `lost-laboratory-sound-effects`, `lost-laboratory-sound-music`. Legacy ambient preferences are migrated on read. Keep explicit saved preferences and support mute (0%).
- Room tone for Arrival Hall and Instrument House uses an additional level of 0.16 with a low-pass filter (4000 Hz indoors, 7200 Hz at the approach). Forest uses 0.24; river crossing uses 0.20. Regional music ramps to 1.0 before the Music channel gain. Ambient and music crossfade duration is 0.8 seconds. `houseScore` is enabled for current Chapter 1 stage; Pantheon has no music. Chapter 4 uses its own existing bed and score.
- `clock-miss` is a three-tick irregular cue; `clock-steady` is four ticks at 0.55-second intervals. The repaired clock triggers the steady cue on installation; the house renderer also plays the relevant entrance cue. The generator uses `generator-start` (~1.09 s total); coupling currently uses general tool/lever/latch cues. `tram-depart` lasts about 1.01 s; the controls use detents and latches. These are finite noise/oscillator sequences, not persistent machinery beds. See `SOUND-ATTRIBUTION.md` for existing recording and encoding provenance.

### Reproduced gain diagnosis (v0.1.74 exact archive)

Decoded each MP3 to 32-bit float PCM using ffmpeg; computed RMS across all decoded samples and channels, `20 log10(sqrt(mean(x*x)))`. Estimated output RMS by adding `20 log10(channel gain × track/profile gain)`; no filtering, device volume or concurrent sound included. These are pre-filter estimates, not LUFS, measured speaker levels or perceptual loudness.

| Asset | Source RMS (dBFS) | Default effective gain | Estimated output RMS (dBFS) |
| --- | ---: | ---: | ---: |
| `solitary-waltz.mp3` | -16.66 | 0.05 | -42.68 |
| `brass-caliper.mp3` | -17.12 | 0.05 | -43.14 |
| `lab-room-tone.mp3` | -23.40 | 0.10 × 0.16 | -59.32 |
| `pantheon-forest.mp3` | -49.72 | 0.10 × 0.24 | -82.12 |
| `river-flow.mp3` (Pantheon crossing) | -23.28 | 0.10 × 0.20 | -57.26 |

Instrument House music is about 16.2 dB above the room-tone estimate. The forest recording is particularly quiet relative to the other ambient beds. The music files are already encoded at 64 kb/s, 32 kHz stereo in v0.1.74; a further bitrate change is not the remedy for this gain imbalance. Begin with the existing Sound dialog at Ambient 20 / Effects 20 / Music 1 for a diagnostic listening comparison. These are proposed temporary listening settings, not changed defaults.

### Proposed implementation priority and acceptance

| Priority | Change | Implementation and completion checks |
| --- | --- | --- |
| P0 | Rebalance existing mix | Add region-specific music trim and independent ambient source leveling. Compare music/room bed and forest/river; do not globally boost everything. Calibrate to a useful slider range with comfortable headroom. Keep Chapter 4 profiles/gains and saved choices intact. Final defaults only after listening. |
| P1 | Pendulum clock | Replace finite overlapping entrance sequences with one local state-dependent clock bed: irregular before repair, steady afterward. Start/stop on actual room/repair transitions; restored saves begin in the appropriate state. The audible tick is not the calibrated reference pulse. |
| P1 | Generator coupling | Distinct noise/tonal envelopes for engagement, binding, loose wrench, tightening and release; time to the existing visual sequence. No tightening cue for 10/14 mm failure. Preserve the 12 mm acceptance and `couplingSeated` state. |
| P1 | Running generator | Retain startup cue; add low mechanical bed only after power engages. Fade on exit, optionally attenuate at roof, no startup replay on reopen/restore. No change to coupling geometry, calculations or interlock. |
| P1 | Tram journey | Separate gate, brake, departure and arrival cues; restrained sustained movement/rattle during actual transit, stop/fade on arrival and skip. Parked tram stays quiet. Use forest/wind bed where supported. No extra travel steps. |
| P2 | Timing Workshop | Subtle local gear/escapement sound tied to verified running state; avoid an audible 20–50 Hz signal used as a measurement. |
| P2 | Music ducking | Optional short, gentle dip during major actions with restoration of current preference. Do not duck on every detent or permit repeated calls to leave music muted. |

Use existing procedural sound first; consider new CC0 recordings only if listening demonstrates an unmet need. Route one-shot actions to Effects and sustained machinery to an ambient-controlled subordinate bus; document all gain trims. The audio controller should accept an explicit, idempotent room/machine state, track current loops and timers, and stop or fade them when route, mode, visibility or lifecycle changes. Avoid spawning loops each time `renderHouse()` runs. Handle async decode cancellation, `AudioContext` unlock and unsupported playback, muted channels, menu/reset, restored checkpoints and skipped tram travel. Audio never controls physics or progression. No additional checkpoint flags should be necessary for purely derived sound state.

Test `tests/ambient_audio.py` and add deterministic mocked Web Audio coverage for sustained sources and cue routing, room/repair transitions, duplicate render, saved-state restoration, mute/volume, crossfades, duck recovery, route and mode isolation, disposal, skipped travel and async cancellation. Also run `opening_polish.py`, `industrial_art.py`, `adventure_campaign.py`, `expedition_isolation.py` and relevant Chapter 4 audio regression. Use test-only embedded fixtures when native file navigation is unavailable; identify which tests actually pass. Check peak headroom with concurrent beds and cues; compare decoded duration and seams for any changed recordings. Listen through headphones and phone/laptop speakers at several slider positions with music on and off. Human listening is still outstanding. Update `SOUND-ATTRIBUTION.md`, STYLE-GUIDE defaults and changelog only to match implemented and accepted behavior; do not describe this proposal as completed. Package as v0.1.75 only if the instructor requests implementation; otherwise carry the standards into Chapter 2.

## Chapter 2 handoff — reusable architecture from v0.1.74

The v0.1.75 source is the technical starting point for design, not evidence of student validation. Chapter 2 (`cartography-tower`) is currently an area registration placeholder; Chapter 1's `tower-landing` is not a playable Chapter 2. Chapter 3 retains the legacy internal ID `incline-railway` with the display title Museum of Motion. The Coastal Signal Station is a playable independent Chapter 4 and remains protected.

### Implementation reference map (current source)

| Source | Reuse or extend for Cartography Tower |
| --- | --- |
| `src/js/areas.js` | Area and room/view registry; `validateAreas`, `expeditionKey`, stable IDs and mode-specific storage namespaces. Add new scenario version and `exportPrefix` intentionally. |
| `src/js/instrument-model.js` | `HousePhysics` pure models and seeded measurement scenarios; pattern for a separate vector model and numerical tests, not a place to mix chapter-specific calculations indiscriminately. |
| `src/js/instrument-house.js` | `houseFloorPlan`, `houseConnections`, `houseDirections`, `houseExits`, `houseMoveRegions`, `houseMovementBounds`; reference for explicit physical topology and collision-free target registration. `newHouse`, `validHouse`, `normalizeHouse`, `loadHouse`, `saveHouse`, `houseCheckpoint`, `parseHouseCheckpoint` show persistent-state validation and migration. `houseClues`, `houseScenes`, `houseActions`, `houseLog` and `renderHouse` demonstrate local data-driven content and scene/state rendering. Use as patterns, not a reason to overload House state. |
| `src/js/house-extension.js` | Generator clamp and tram control, local interlock feedback, travel and `showTowerArrival`; the integration point for an eventual transition into Chapter 2. |
| `src/js/house-discovery.js` | Optional evidence, hinged cabinet and item transfer; model for optional branches not blocking required trials. |
| `src/js/arrival.js`, `pantheon.js` | Campaign prologue, portal/core state, narrative documents and local evidence; do not award a core in Unit 1. |
| `src/js/expedition.js`, `checkpoints.js`, `state.js`, `main.js` | Mode dispatch, visited map, checkpoint envelope/read/write, station state and startup. Extend dispatch explicitly for a new area, retain the original station path. `main.js` remains last in the application scripts. |
| `src/js/ui.js` | `digitReels`, `bindDigitReels`, `surveyDial`, `updateSignedDial`, `bindDialPointer`, `receiptCard`, `signalLockedDoor`, `openJournal`, `renderJournal`, `exportJournalMarkdown`, `exportJournalCsv`, Working Notes and inventory. Audit assumptions about supported chapter/mode before reuse. |
| `src/js/hardware.js`, `tactile.js`, `loupe.js` | Photographic/SVG components, `bindTactileDrag`, `loupeMarks`, `setLoupe`, `activateLoupe`; shared manipulation/accessibility patterns. Reuse relevant components, avoid IDs duplicated by visual cloning. |
| `src/index.html`, `src/style.css` | Modal/satchel/menu shell; brass, paper, responsive apparatus workspaces and reduced-motion CSS. Use scoped classes, do not override Chapter 4 inadvertently. |
| `src/ambient.js` | Shared audio, no additional loop API yet; see planned audio update above. |
| `src/asset-manifest.json`, `scripts/build.cjs`, `scripts/asset-css.cjs` | Explicit registered assets, dependency-free offline embedding and CSS deduplication. Literal asset references must be registered, manifest entries must be used. Keep any new JS files in HTML script order. |
| `Chapter-01/INSTRUMENT-HOUSE-MAP.md`, `STYLE-GUIDE.md`, `SOUND-ATTRIBUTION.md` | Persistent design, topology and audio provenance; consult [STORY-BIBLE.md](STORY-BIBLE.md) for canon. |

### Start with a vertical slice rather than a complete artwork pass

1. Read the actual Chapter 2 notes; agree on learning goals and storyline, required investigations and estimated duration. The local mission should answer a meaningful alignment question left by Chapter 1. Do not settle the Harlan–Vale dispute, reveal the full geography, or recover a portal core. No Chapter 2 puzzle sequence or map is approved by this document.
2. Specify an explicit floor plan and reciprocal routes, including arrival and return to the tram. Separate route availability from physical adjacency. Register stable IDs and define new deterministic vector scenarios, sign conventions, angle reference/sense and displayed precision. Test exact rounded solutions, equivalent angle conventions, failure and invalid input before UI development.
3. Implement one complete playable investigation: inspect local clues, manipulate a vector-related mechanism, execute and observe the trial, accept at visible precision, change the environment, record evidence, save/restore, and export. Include independent assignment access separate from campaign. Use existing paper and apparatus components and a provisional environment only if needed for gameplay testing.
4. Expand approved missions after the slice passes. Use the production sheets in the updated STYLE-GUIDE before generating each dedicated native-resolution scene. Build static and moving layers for each instrument; test live targets and state transitions. Avoid rebuilding the journal, title screen, nav system, save framework or dials for every room.
5. Complete chapter closure and next-area handoff, then run cross-chapter regressions. Keep estimated student time within 45–60 minutes. Obtain instructor feedback on first-time student play and actual phone behavior before declaring classroom readiness. Independent chapter assignments must not change campaign portal state, progress, or location.

### Current artwork and performance baseline

All eight principal Instrument House scenes are verified native 1254 × 1254 WebPs: approach, Clock Hall, Fitting Workshop, Timing Workshop, Certification Office, Reference Archive, Generator Room and rooftop tram platform. The running Clock Hall plate and Tower Landing are also 1254 square. Four optional discovery rooms remain 623 square, and several staircase and transit images remain intermediate/legacy quality. That is a documented carryover, not evidence that the full environmental pass was completed. Do not regenerate already successful rooms simply to homogenize styles. No promotional images or release-summary art belong in this repository.

The delivered v0.1.74 standalone HTML is exactly 24,357,174 bytes (24.36 decimal MB); the requested 16–18 MB target was not met. Preserve readable native artwork and audio quality over forcing a size target. Measure the incremental contribution of Chapter 2 media and deduplicate genuinely repeated data when appropriate. Avoid cross-area art substitutions that break continuity or unnecessary re-encoding. No network media dependencies. v0.1.74 reported 71/71 automated tests, successful desktop campaign, mobile interaction completion with teardown timeout, and identical clean/overlay builds. Native file-origin tests were blocked; no physical-device, student-duration, subjective audio or live deployment verification is claimed.

### Release regression matrix and packaging procedure

| Test family | Existing useful reference / new coverage |
| --- | --- |
| Registry, scenarios and precision | `areas.test.cjs`, `instrument-model.test.cjs`, `physics.test.cjs`; add new vector model and all supported seed/precision cases. |
| Routes and scene registration | `house-navigation.test.cjs`, `cursor_navigation.py`, `continuity-art.test.cjs`, `scene-quality.test.cjs`; add Chapter 2 floor plan/door reciprocity, lock-state and target hit tests. |
| Apparatus, evidence and lore | `industrial_art.py`, `apparatus_art.py`, `discovery_routes.py`, `portal_loupe.py`, `narrative_surfaces.py`; test every new manipulation, retry, accepted output, optional clue and completion. |
| Mode, persistence and export | `checkpoints.test.cjs`, `upgrade_checkpoint.py`, `expedition_isolation.py`, `adventure_campaign.py`; test old imports, new campaign/assignment isolation, state validation, route restore and journal data. |
| Mobile, readability and audio | `mobile_investigations.py`, `mobile_station_layout.py`, `mobile_fullscreen.py`, `note_contrast.py`, `ambient_audio.py`; cover initial/blocked/finished states, rotation, keyboard/touch and reduced motion. |
| Offline and protected Chapter 4 | `offline-manifest.test.cjs`, `offline-optimization.test.cjs`, `survey_office.py`, `embedded_timer.py`, `roof_deck.py`, `browser_smoke.py`; compare unchanged numerical models and existing interaction behavior. |

For each actual release:

- Start from the latest explicitly approved source archive. Check package version and archive root; compare against previous inventory and preserve earlier tests and required features. Do not silently use a stale working tree.
- Use Node >=22 locally (GitHub Actions uses Node 24). Run `npm ci`, `npm test`, `npm run build`. Inspect test logs; if browser access is blocked or runner teardown fails, report that explicitly. Playwright requires installed Chromium; set `CHROMIUM_PATH` if needed. Embedded fixtures may test interactions but do not prove native storage, download or file-origin behavior.
- Check that `package.json`, root version in `package-lock.json`, changelog heading and exact `Last reviewed release: vX.Y.ZZ` match. Execute actual Verify build and Package versioned release shell steps from `.github/workflows/pages.yml` (including nonempty dist files, journal dialog, matching changelog, release zip and tag). Do not alter the workflow to bypass failed checks.
- Validate source ZIP integrity, root layout, manifest, offline HTML, web ZIP and version metadata. Exclude `.git`, `node_modules`, `dist`, `release`, caches and private planning documents from source package. Provide exact retired-file paths and distinguish required deletions from optional cleanup. Test both a clean build and a prior-archive overlay after applying required removals; compare built HTML. A ZIP overlay never deletes a stale tracked file automatically.
- Preserve README as user-facing, maintain this history and the full style guide. Live deployment is confirmed only by the actual remote workflow. No new version for documentation-only updates unless explicitly requested; this documentation remains reviewed against v0.1.75.


## v0.1.75 final audio polish — implementation record

The audio release is implemented. No recordings were downloaded, re-encoded or added. Defaults and existing preferences are preserved. Source estimates (before filtering): indoor bed −47.8 dBFS; Instrument House music −53.6 dBFS; Arrival Hall music −53.1 dBFS; forest −60.2 dBFS; Pantheon river −53.7 dBFS. Relative music/room level changes from +16.2 dB to approximately −5.8 dB. These are computed estimates, not speaker measurements. Chapter 4 source profiles and music gain remain unchanged.

The central controller caches deterministic procedural buffers for irregular and steady clock ticks, verified timing gears, powered generator and moving tram. Sources fade when state or route changes, stop on ambient mute/hidden tab/menu, and resume from derived current state. Finite clock entrance sequences were removed to prevent double ticking. Wrench binding/slipping/tightening cues differ; gate and brake have dedicated cues, transit uses the existing departure cue and a new arrival braking sequence. Tightening, startup, departure and arrival briefly duck Chapter 1 music and restore its internal level. No new persisted state.

The expanded Chapter 2 documentation is included in full. Reuse the audio lifecycle and existing controls, not Chapter 1 room names or scientific scenario. No new Chapter 2 content, mandatory Chapter 1 steps, artwork or numerical changes. Subjective listening, physical-device checks and student playtesting remain outstanding.

Verification: 75/75 Node tests, real Chromium offline controller/MP3 decoding and procedural loop smoke test (`tests/mechanical_audio.py`), full desktop and emulated mobile industrial campaign tests (including parser, export and assignment isolation), local Pages shell packaging and source-overlay build verification. The controller smoke test exercises the same engine and embedded recordings in an isolated browser fixture; the full campaign uses the embedded storage fixture. These do not establish subjective listening quality or native-device compatibility. No remote deployment performed.

## v0.2.00 — Cartography Tower first playable investigation

The reorganized v0.1.75 archive is the source baseline. The registered seven-room pilot follows `Design/Chapter-02/cartography-map.json` through the North Landing. `src/js/cartography-model.js` is the pure map/data/trial/validation namespace; `src/js/cartography.js` supplies scenes, state, clue records, direct manipulation and UI hooks. `areas.js`, the shared title, journal, route-map and checkpoint dispatchers recognize the new chapter. Chapter 1 and Chapter 4 numerical models, assets and existing save schema are unchanged. A standalone Chapter 2 export uses envelope version 5; an Arrival Hall campaign export retains v4 with optional `tower` progress and `room: tower`. Original v4 exports without tower remain valid. Assignment and campaign keys remain distinct. The earlier Chapter 1 landing is not automatically converted.

The first playable artwork is intentionally provisional; precise SVG scales and signed coordinates drive the mechanism, rather than approximate illustration coordinates. Existing recorded ambience and procedural cues supply sound without a new recording or score. No high-resolution final room generation yet. See [pilot implementation](Chapter-02/PILOT-IMPLEMENTATION.md) for implementation scope, test commands and caveats.

## v0.2.01 — Crown interaction refinement
User feedback after the vertical slice led to continuous blue-tail motion, passive coordinate-reference cycling, shared precision sight dials, the Signal Alcove datum plate and a distinct Vale example/blueprint. `cartography-model.js` accepts all four equivalent frames, keeps canonical evidence, and validates optional free-tail coordinates without a schema bump. `cartography.js` renders and binds the controls. `style.css` uses compact paired dials and an engraved plate. Existing Chapter 1/4 source and assets are not changed. The Survey Floor is deferred to the next release; the chapter roadmap is renumbered accordingly.


## v0.2.02 — Three-digit sight registers

The Crown sight registers use three independent combination-lock digit cylinders and a movable decimal point. Tap to advance, swipe vertically to increment/decrement, or use the up/down arrow keys. Decimal placement cycles through X.XX, XX.X and XXX; leading zeros are intermediate settings, not additional significant figures. The two final readings use three significant digits (length 10.0 m; azimuth 53.1°, 323°, 233° or 143° in the four cardinal frames). The apparatus explicitly rejects out-of-range registers. Direct sight manipulation updates the same registers. Verification accepts the correctly rounded reading for the chosen frame and retains compatibility with legacy tenth-degree settings; on sealing, the arm seats at the canonical recorded direction (53.1° from east) and later coordinate changes display three significant digits without changing the canonical record. This preserves existing checkpoints and all later survey inputs. The historical component record remains unchanged. No new artwork or Survey Floor gameplay is included.

## v0.2.03 — Crown usability refinement

Reproduced the Rail II reset from the previous toggle handler: clicking a joined rail flipped `joined` false and forced tail coordinates to (−3,−3). The new pure helpers `railTail`, `seatRail`, `releaseRail`, `cycleRail` use the existing state and preserve the actual tail on release. The board uses a square 300-unit viewBox, origin (150,150), 8.4 SVG units per meter (formerly 6.2), and a 252-unit plot spanning ±15 m. The plot clips long off-board arrow segments; grips stay reachable and legacy unjoined coordinates outside ±15 are brought into the visible domain when opening the apparatus. Vale’s example uses the already-bundled rectangular field-paper texture. All inline clue buttons and explicit location hints have been removed; records are accessible at their fixed targets and via journal after discovery. Rail direction buttons cycle in 90° steps, with reference changes updating labels and geometry. The map, canonical evidence, three-digit validation and checkpoint format are preserved. No new asset files. Survey Floor is scheduled for v0.2.04.

## v0.2.04 — Crown workspace refinement

The v0.2.04 patch is scoped to `src/js/cartography.js` and a Crown-specific CSS block. `ctRange=10` and `ctScale=126/ctRange` define the 252-unit plot. The true scale is 12.6 units/m (previously 8.4), with calibrated drag coordinates, clipped off-plot arrows and reachable grips; opening the dialog no longer mutates legacy free-tail coordinates. The verified receipt is a full-width sibling of the graph and controls. It uses two columns on wide screens and one in portrait, retaining canonical record, distance/displacement, selected frame and release status. The existing model and all checkpoint formats remain untouched. Survey Floor now targets v0.2.05.


## v0.2.05 — Survey Floor implementation

The runtime map in `cartography-model.js` now includes the approved L3 suite and S32/2F boundary, with fixed ports. `cartography.js` adds survey room art, local evidence, scope angle controls, measurement plates, live plan/elevation carriage and B receipt. `ui.js` provides two progress flags, bearing hints and inventory/export support. `ambient.js` selects existing outdoor tone for the gallery. No new media or numerical physics changes outside the tower. The P2 input is 126.9° at 0.1° precision, 5.00 m horizontal and −2.00 m elevation; the component target is derived from the displayed readings and rounded to 0.01 m. `bearingVerified` requires valid readings and canonical milestone; old envelope 5 and embedded v4 records are upgraded in place when opened. Test `cartography-model.test.cjs` checks topology, signs, precision, legacy migration and gated access. `cartography_survey.py` exercises imported old checkpoint, all new room exits, local measurements, invalid angle, acquisition, wrong signs, receipt, visited map, saved continuation, and objectives; `cartography_pilot.py` retains Crown checks with updated boundary. See Chapter-02/SURVEY-IMPLEMENTATION.md for scope, verification and outstanding tasks. Crown duplicate-example and alcove-hint cleanup is explicitly deferred to v0.2.09.


### Survey Floor supporting optical mechanism

`cartography-model.js` now adds an optional persisted `relay` object (m1, m2, open), discrete 45° mirror rotation, physical reflection `2*mirror−incident` normalized in degrees, receiver alignment, and an idempotent shutter latch. `cartography.js` renders the actual reflected direction, dark/lit receiver and a separate shutter lever; its room view covers both scale targets until opening and its measurement dialog blocks premature disclosure. Carriage verification additionally requires the open shutter. `Cartography.validate` rejects impossible open mirrors, revealed scale flags without a latch, and verified bearing state without open relay; `upgrade` initializes missing relay for published Crown-era saves. Checkpoint envelope unchanged. No new asset dependencies. Tests enumerate all 16 mirror configurations and exercise locked lever, evidence reveal and persistence. `style.css` adds an apparatus-specific responsive layout. Art/audio pass should replace schematic panels with mounted glass mirrors, illuminated receiver and physical shutter layers plus latch/slide effects. This pattern is a permanent game-wide requirement for future chapter design reviews.


## v0.2.06 — relay interaction refinement

New shared `relay-model.js` traces nearest intersections of a ray with three finite mirror segments, a receiver disk or the board boundary. The dot-product reflection rule updates propagation; the solver rejects a receiver miss. Five position and four angular detents per mirror produce 8,000 possible configurations; exhaustive testing found exactly one receiver-reaching path. Direct mouse/touch drag uses stable container pointer capture while SVG is redrawn; buttons provide equivalent input. Existing completed two-mirror checkpoints migrate to the three-mirror solution; legacy partial positions initialize on guide centers, retaining their prior angles. The evidence gate and B verification remain unchanged. The independent three-selector circuit model has one valid state out of eight and wrong throws ending at insulated contacts; the developer prototype demonstrates the connection path and return without inserting another game gate.

### Post-v0.2.06 circuit prototype revision (design only)

Revised the standalone circuit relay in `Design/Prototypes/` after usability feedback. The new pure graph model is separate from the existing runtime optical geometry and historical three-selector helper. `tests/circuit-board.test.cjs` exhaustively checks the 16 combinations, outgoing conductor connections for both throws, open/closed internal bridges, receiver and return inclusion, and exact model embedding in the offline prototype. No runtime files, version metadata, checkpoint schemas or current chapter progression change. Future implementation should reuse the board model and attach it to an evidence gate with persistent state.

## v0.2.07 — Drafting Floor and circuit-maze integration

Baseline: cumulative v0.2.06 plus the separate exploratory circuit design update and approved maze specification. `src/js/circuit-maze-model.js` embeds the exact design fixture without the answer array, and `src/js/drafting.js` contains room layers, contact inspection, maze zoom, receiver/lever controls, notebook inspection, draggable vector strips and signed result cylinders. `cartography-model.js` extends the approved map and backward-compatible progress validator; `cartography.js` adds hotspots, route map and floor boundary; `ui.js` updates carried receipts, objectives and export. The drawer latch and C/H reads produce stable evidence; saved progress uses three verification flags. The portable Python validator resolves the script folder or notebook current directory (Colab). The approved maze topology, Crown/Survey inputs, 3D arithmetic and other chapter models are unchanged. See Chapter-02/DRAFTING-IMPLEMENTATION.md for scope and verification; new media remains provisional and no external assets are required.

## v0.2.08 — Survey Floor refinement

Refine Survey Floor navigation and bearing workspace: North Landing forward enters Meridian Hall, back returns to S43; compact scope/carriage and full-width receipt; plan-view displacement plate and handbook clarify the distinction from x alone. New expeditions use 130° integer azimuth, 5.20 m plan magnitude and −1.50 m elevation; B = (−3.34, +3.98, −1.50) m. C becomes (+9.34, −6.98, +1.50) m, preserving R = (+12, +5, 0) m and amended H = (+5, +12, 0) m. Existing untagged checkpoints retain the original dataset and original 0.1° scale; no mixing of survey versions. Preserve the Crown, circuit and optical relay mechanics, fixed room adjacency and Chapter 1/4 models. Ground Floor comparator deferred to v0.2.09.

The dataset marker is carried in the bearing and drafting settings. The model derives components from the displayed inputs, and all dependent geometry, clue text, receipts and verification use the active dataset. Tests exercise the new and legacy datasets and the saved transition. See Chapter-02/SURVEY-REFINEMENT.md.


## v0.2.09 — navigation regression

User reported a forward loop at North Landing/Meridian Hall. The v0.2.08 tests actually asserted that loop. Rotate L3 fixed cameras and ports together, update the design JSON and tests; preserve all IDs, coordinates, gates and checkpoint state. S32 is now forward from South Landing; L2 entry already works. Fix S21 lower arrival and align planned L1 cameras; P4 remains deferred. No scientific changes.

## v0.2.10 — Drafting Floor refinement

Replace the fixed-index seating model with an optional ordered-prefix state; migrate legacy contiguous seats and preserve all verified receipts. Implement red tip dragging with inverse SVG coordinates and pointer capture, signed component synchronization, projection guides, selected-order elevation and a live unsolved component ledger. Compact the modal, preserve digit precision and support post-seal permutation cycling. Tests cover all six permutations in both datasets, release/reattach, malformed order, legacy verification and persistent stair access. The Ground Floor comparator moves to v0.2.11, Vale's tunnel to v0.2.12, and Crown duplicate-example/explicit-alcove cleanup to the lore pass v0.2.13. No physics dataset, fixed map or checkpoint envelope changes.


### v0.2.11 — drafting input reliability

User reported rejection after dragging and fine-tuning until reopening the apparatus. A routine desktop drag/click sequence passed on v0.2.10; missing lostpointercapture cleanup was identified as a possible failure path. v0.2.11 hardens gesture termination and commits the visible register state before verification. The browser regression exercises interrupted capture, mouse/touch edits, rejection followed by correction and successful verification in a single dialog. An interrupted-capture browser regression reproduced stale drag motion in v0.2.10. Physical touch taps exposed another unreliable input path; cylinder taps now commit on pointerup rather than relying on synthesized click, while swipes commit only their detents and keyboard input remains available. No change to numerical tolerances or checkpoints.

### v0.2.12 — Ground Floor and main-route completion

Added ordered vector-products model, Ground Floor renderer, local records, two-arm physical controls, projection and angle pointer capture, signed normal, cylinder settings, responsive ledger and full-width receipt. Added six room locations beyond the existing North Landing without altering the approved topology. Gate and departure evidence are validated against actual settings and earlier receipts; old checkpoint envelopes migrate with a fourth completion flag. The road commits only once, with a future Chapter 3 front-entry ID and an explicit development boundary. Underpass access is deferred. Reuse existing room/forest ambience and cues; no new audio files. See Chapter-02/GROUND-IMPLEMENTATION.md.

## v0.2.13 — Ground Floor reduction release

Rebuilt from the user-attached v0.2.12 archive rather than unavailable temporary source. Added independent arm seating, drag/pointer capture, four-digit working registers, shared ticket readers, three-stage P4, separate satchel Tickets dialog, guard-digit CSV fields, live MathML notes and scroll-padding repair. The four common completion flags and canonical legacy product data remain intact. New stage evidence is validated on import; old completed P4 migrates to recovered tickets. Updated the roadmap (P5 v0.2.14), faculty narrative, and branch handoff. The chapter remains provisional art. See RELEASE-HANDOFF.md and CONTEXT-LOG.md.

### v0.2.14 — combined presentation and alternate-route release

Implement `src/js/underground.js`, deterministic P5 state, evidence validation, physical key/vault, one-shot collapse, route register, separate tunnel datum and boundary. B1 cameras face south; ports rotate together without altering coordinates or connectivity. P4 presentation: reorganize notes and ledger, display ordinary inverse tangent for current acute geometry, clarify area magnitude/normal and independent angular check; replace obsolete oval/rear board with single graybox instrument. Preserve all common numerical contracts. Add route/map/checkpoint regressions. Update release handoff and context log.

## v0.2.14-hotfix.1 — Service key and hatch regression

Playtest reported a disabled Insert Key button alongside a message saying the key fits. The old predicate also disabled the control when a departure was recorded, but its feedback omitted that state. Direct object pickup now reuses the Arrival Hall artwork; the lock always permits inspection and reports its actual state. Confirmed surface-route reconsideration before Chapter 3 preserves the completed academic work and prior route history. Regression covers collecting without the note, overland-first attempt, cancellation, confirmed withdrawal, unlocking, complete underground traversal and checkpoint round-trip at desktop and touch viewports. The exact reported saved state was not supplied.

## v0.2.15 — Rotary shaft and clue/lore pass

Use `src/js/underground.js` and the shared `Cartography.escapeDialStep/escapeDialAngle` helpers for the synchronized signed knobs. `cartography.js` provides generic Crown blueprint, structured scientific notes and revised-instruction journal normalization; `ui.js` supplies seven optional staged hint topics. Preserve the previous release’s numerical contracts, navigation topology, key/hatch behavior and checkpoint envelope. The next numeric release is 0.2.16 (principal artwork).

### v0.2.16 — principal artwork and readability

The v0.2.16 scene pass registers twelve principal views in `src/js/cartography-art.js` and `src/cartography-art-registration.json`, fourteen new native WebP plates (two alternate states), and state-only overlays. Optional authoring renderer `scripts/art/render-tower.py` uses VTK/Pillow/NumPy; these are not runtime or CI dependencies. The offline builder embeds all registered assets. Handwritten scientific notes grow by 20%, with independent math sizing. Models and checkpoint schema are unchanged. See local art implementation and verification. The completion pass replaced the thirteen intermediate plates using their registered scene geometry as reference. The reference renderer writes to release/tower-graybox rather than the production assets; secondary/stair/tunnel art remains scheduled.


## v0.3.23 — Chapter 3 scene-based sound engineering (current)

All 16 supplied field recordings and four original scores integrated in 25 scene profiles. See `AUDIO-MIX-323.md` and `AUDIO-IMPORTS-323.json` in Chapter-03; earlier audio plans are historical. User requests dedicated audio release and prior-chapter audio consistency audit **after Chapter 3 is finished**. Existing 10/20/5 sliders and saved values preserved; browser cannot read OS output, Chapter 3 digital sample-peak ceiling ±0.20. No art or numerical/route/checkpoint changes. Current roadmap in `FOCUSED-PRODUCTION-ROADMAP.md`: 0.3.24 remaining research-room art, 0.3.25 railway visuals and sound retiming, 0.3.26 mechanical motion, 0.3.27 Chapter 3 acceptance/design lock, 0.3.28 prior-chapter audio audit and Unit 1 readiness. Chapter 4 frozen. Actual verification and limits in RELEASE-VERIFICATION.txt.


## v0.3.28 — artwork-focused release
Current executable 0.3.28. Independent 1254-square wayside master, registered red/green lens state, actual Athena inspection, photo carriage body/wheel and bob layers. Previous coastal approach retained after three unsuitable generations. All scientific and audio contracts unchanged; no design lock. See `Design/Chapter-03/VISUAL-328.md`, `ART-328-PROVENANCE.json`, `FOCUSED-PRODUCTION-ROADMAP.md` and `RELEASE-VERIFICATION.txt`. Remaining visual acceptance and housekeeping v0.3.29, prior-chapter audio audit v0.3.30 after lock.


### v0.3.39 — Technical, repository and narrative acceptance
251 tests, full-media independent Chapter 3 walkthrough and 8 fresh-page checkpoint cases pass; 364 runtime files unchanged. Current narrative, pacing, design inventory and source licensing audit reconciled. See Chapter-03/RELEASE-0339.md and acceptance register. Human, native storage, full predecessor campaign, license and deployment gates remain open.


### v0.3.40 — Museum acceptance candidate
Current implementation and narrative consolidated; no new historical claims or runtime changes. 251 Node tests; 130 scene and 150 apparatus viewport cases; actual prior-route and earlier-chapter browser regressions passed on identical runtime. No student/device/listening or complete rights approval. See RELEASE-0340.md and ACCEPTANCE-REGISTER.md for current acceptance evidence. Design lock deferred; no post-lock audio or Chapter 4 science until approval.

### v0.3.41 — Earlier-chapter audio consistency

See EARLY-AUDIO-341.md for implementation, source level measurements, targeted tests and remaining acceptance limitations. Chapter 3 development approved by creator; Chapter 4 scientific scope unchanged.

### v0.4.00 — Chapter 4 design foundation
See Chapter-04/RELEASE-0400.md. New design topology and contracts, narrow Harlan continuity edits, saved-progress-preserving physical entry. No new art or science.


### Delivery record — v0.4.06

Eastward Ferry and Island Landing. See `Design/Chapter-04/RELEASE-0406.md` for implemented scope, actual tests and remaining limitations.


### Delivery record — v0.4.07

Expedition Folio and Unit 1 Climax. See `Design/Chapter-04/RELEASE-0407.md` for implemented scope, actual tests and remaining limitations.


### Delivery record — v0.4.08

Production Scene and Travel Polish. See `Design/Chapter-04/RELEASE-0408.md` for implemented scope, actual tests and remaining limitations.
