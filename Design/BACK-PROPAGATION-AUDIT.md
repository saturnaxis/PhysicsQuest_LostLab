# Prologue and Chapter 1 standards audit; Chapter 2 loupe plan
**2026-12-07 | Baseline v0.2.18 | Documentation only; no gameplay edits.**

Source-level audit against STYLE-GUIDE.md, GAME-MECHANICS.md and v0.2.17–18 discovery changes. The Chapter 1 baseline is v0.1.75. Findings describe the current source; proposed work is not yet shipped. This is not a new browser or student playtest.

## Campaign scope and dependency
- Polish Prologue, Chapter 1 and Chapter 2 in the 0.2.x cycle. Preserve scientific contracts, room IDs, routes, journal entries and checkpoints.
- **Chapter 4 is frozen until Chapter 3 is complete.** No incidental Chapter 4 changes, including shared styles, clue interactions, ticket migration, asset replacements or campaign integration. Regression-test its standalone prototype only.
- Chapter 3 (Museum of Motion) is next after the Chapter 2 release candidate. Completion means an approved map, both entrances converging on the common investigations, complete playable route, validated science, tested checkpoints and accessibility. Only then schedule Chapter 4 modernization and connection.
- Proposed sequence: 0.2.19 standards back-propagation and tower loupe; 0.2.20 secondary art; 0.2.21 audio and reactions; 0.2.22 localized sound effects; 0.2.23 release candidate. Split into smaller patches if necessary. Chapter 3 is the 0.3.x cycle; Chapter 4 is deferred to 0.4.x. These are planning labels, not shipped versions.

## Confirmed cross-chapter gaps

| Standard | Current baseline | Required follow-up |
|---|---|---|
| Environmental discovery | Chapter 2 uses ctStorageType/ctInspectClue and four photographic close-up variants; older arrival/house documents use direct document views and older paper treatments | Reuse shared folded, torn, filed and shelf discovery components where the scene actually contains a storage source. Keep ordinary visible signs, engraved plates, live instrument scales, diagrams and visible book spines directly accessible. Never make a clue appear on a surface without an actual depicted source. |
| Action cursors | Chapter 2 CSS distinguishes drawer, shelf, inspect, apparatus and movements; earlier key drawer still uses operate and books inspect | Scope the common cursor language to chapters 0–2. Drawer=open-drawer; bookshelf=book; machinery=hand; close inspection=magnifier; passage=direction arrow. Keyboard/touch must retain equivalent interaction (cursor alone is not sufficient). |
| Handwriting | ValeHand (Dancing Script bundled, weight 700, OFL), live mathematical notation and larger scientific notes implemented in tower; older private records and journal still use system fallback typography | Apply readable bundled handwriting to personal notes and journal, with sufficient size/contrast and live separate equations. Keep manuals, official forms, labels, red/blue bindings and two-page books distinct. Do not rewrite established lore or use manuscript type for UI. |
| Receipts and transfer | Chapter 2 LabTickets captures typed nonconsuming tickets; Chapter 1 has genuine physical fit/timing slips and certification slots but tickets button is tower-conditioned | Adopt common read-only archival ticket presentation for Chapter 1 without recreating measurements or making physical slips consumable twice. Derive copies from existing fit/timing/seal state; retain original insertion mechanics, physical gates and checkpoint compatibility. None required in Prologue. |
| Scientific writing | Chapter 2 uses punctuated live math and explanatory narrative; earlier records vary | Audit dimensions, units, scientific notation, explanatory prose and significant figures where relevant. Preserve original numerical acceptance and exact counts; no global calibration or arbitrary rounding. |
| Room circulation and artwork | Chapter 1 fixed reciprocal map and movement bounds already provide a strong foundation; Chapter 2 doorway clearance was separately corrected | Visual sweep of every actual earlier scene and camera angle against its registered ports and furniture. Correct genuine threshold obstruction or overlapping hotspots only; no map redesign, no new transit steps. Current source check cannot certify image clearance. |
| Evidence-state integrity | Existing journal, inventory, shutters, key and physical state have persistence | Keep clue discovery idempotent and earned only after reading, not opening a drawer. Retain optional provenance, physical responses, checkpoint state, key pickup and old saves. |

## Prologue: Arrival Hall and Pantheon Walk

| View / interaction | Audit and recommended standard |
|---|---|
| Arrival Hall desk and portal | Warden scroll currently directly opens document; move private folded correspondence to an actual drawer/file if scene supports it. Portal service book remains selectable as a visible book. Portal ring, service markings and bezel remain inspectable as apparatus. Existing brass loupe inscription is an excellent optional precedent; keep it. |
| Book alcove | Red and blue volumes are visible and have book interactions; change cursor to book, retain bindings and page navigation, no unnecessary additional shelf screen. Route chart is legitimate exposed evidence. |
| Switchboard | Keep cell/latch/mechanical labels directly readable. Give private switch log a naturally stored scrap or filed slip when artwork supports it. Warden drawer must visually and semantically open as a drawer; retain actual brass key pickup/disappearance and satchel entry. Never replace the key scene with a generic paper popup. |
| Pantheon Walk / staked signs | Statues and posted signs remain direct environmental discovery. Do not restore nameplates, add mandatory riddles or move signs into imaginary storage. Check actual sign and navigation hit bounds and preserve route. |

Prologue has a primarily narrative and orientation purpose. No ticket or new scientific gate is needed. Preserve reserve-power/exit feedback and existing portal/service interaction.

## Chapter 1: Instrument House

| Area | Proposed action | Preserve |
|---|---|---|
| Approach, Clock Hall, service gallery and archive passage | Directory, instrument witness marks and route/service plates are legitimate direct clues. Rehouse handwritten work orders/logs in physically depicted desks/shelves; inspect threshold and cursor bounds. | Existing approach sequence and sightlines, fixed cardinal routes, actual instrument shaft response. |
| Reference Archive | Field notebook from a visible spine or protruding volume; personal calculation scrap in credible filed papers. Present dimensional analysis as explanatory prose with live square-root notation: sqrt([L]/([L][T]^-2)) has dimension time. | Existing model and recorded period; no invented physical calibration constant or new dependency. |
| Fitting Workshop and stock | Distinguish actual caliper, stock labels, clearance rule and private working notes. Use existing caliper loupe witness marking; prioritize natural storage for paper and accessible targeted zoom. | Jaw/tool simulation, 0.01 mm scale, actual stock data, clearance 0.05–0.15 mm, uncertainty requirement and seat/gauge state. |
| Timing Workshop | Store private clock log and working note in drawer/shelf rather than exposed generic paper. Technical manual remains visibly book-like. Use existing timing loupe and live expressions for frequency and period. | Exact pulse counts, timing register precision, divider settings, recorded data, mechanical timing response. |
| Certification | Official docket/inspector log retain form typography; slot guidance directly on instrument. Add shared ticket archive copies of fit/timing slips after they are earned, including after inserting originals. | Both real receipt slots, seating and reference-check feedback, certification and gate state. |
| Generator and coupling | Vale's generator note can be a protruding filed slip or folded letter among maintenance papers; technical coupling plate and tool tray remain direct. | Physical repair tools, actual interlocks and state changes; no premature E&M assignment. |
| Roof and tram | Crew note may be stored in logbook or drawer if depicted; route plate, map, supply lamp and interlock remain directly available. | Stair access, tram sequence and Chapter 2 entry, no additional walking frames. |

For each substantial investigation, check that at least three independent local clues support what to do, how/why, and the needed data. Clues need not all be paper; physical gauges, visual witnesses and technical inscriptions count. Do not impose three clues on every stair or transition. Keep a meaningful optional lore discovery separate from required data. Chapter 1's existing physical instruments, modern map, reduced-motion controls, and prior checkpoint migration are strengths, not candidates for wholesale replacement.

## Chapter 2: Brass loupe opportunities

The loupe is already present in the satchel but has no Cartography Tower mark registrations; loupe.js currently registers portal, caliper, timer and coastal survey marks. Proposed targets deliberately complement ordinary evidence rather than conceal required measurements or answers.

| Priority / room | Existing target | Proposed detail under magnification | Purpose |
|---|---|---|---|
| 1 — Signal Alcove (ct-4d), Level 4 | axes | Double witness tick where the fixed reference plate meets the rotating datum ring | Reinforce fixed reference direction and positive rotation without giving the answer. |
| 1 — Bearing Room (ct-3b), Level 3 | bearingAxes | Fine engraved horizontal sight-line index and vertical reference mark | Distinguish plan bearing from elevation; normal scale and instructions remain readable. |
| 1 — Records Nook (ct-2e), Level 2 | draftH | Tiny registration imprint or trace overprint on amended record | Optional provenance evidence about record revision; not proof of authorship or deceit. Preserve original-record latch. |
| 1 — Ground Rotunda (ct-1a), Level 1 | productsPlate | Engraved order witness R then H beside normal-direction mark | Emphasize vector order/sign and orientation; not the answer or a new gate. |
| 2 — Survey Vault (ct-b1b), optional B1 | vaultProvenance | Faint filing/service stamp on an already accessible record | Optional story detail; verify narrative wording against Story Bible. Not required to obtain key, unlock vault or escape. |

Alternative if a particular scene cannot convincingly depict the mark: Drafting Studio registration witness on its fixed carriage structure, or Field Locker perpendicular projection alignment mark. Substitute rather than increase clue density gratuitously. These are proposed marks, not existing hidden content. The actual key stays in the Field Locker left chest lower drawer; no loupe or note-reading prerequisite.

Implementation contract: reuse loupe.js and add a tower-specific evidence dispatcher with stable validated IDs and idempotent optional journal records. Register a real visible mark in an appropriate existing close-up; coordinate follows same image/SVG transform. Do not steal drag/dial/arrow events, impose pixel hunting, require a timed gesture or force a new popup for ordinary clue reading. Offer keyboard-focus/touch activation and equivalent text. Never bypass shutters or latches. Scope new CSS to Prologue/Ch1/Ch2; Chapter 4 survey loupe unchanged.

## Implementation and acceptance checklist for 0.2.19
1. Inventory current physical scene/hotspot registrations before relocating documents; retain source-compatible art or commission only necessary assets. Check entrances and door clearance from each displayed view and match action bounds to visible object. Record screenshots of defects and corrections.
2. Shared discovery/cursor/handwriting components with chapter scoping. Test each paper composition, repeat read without duplicate journal record, direct signage, real key collection, touch and keyboard.
3. Chapter 1 archival ticket reader; verify old and new save fixtures, in-progress fit/timing, original seating, completion, reopening, independent assignments, no fabricated receipt or duplicate scientific credit.
4. Tower loupe registration and optional journal evidence; exercise every mark with mouse and touch/keyboard, preserve puzzles and route gates when skipped, verify pre/post-reload, no pointer collision.
5. Regress opening_polish.py, narrative_opening.py, instrument_house.py, house-navigation.test.cjs, note_contrast.py, mobile and upgrade_checkpoint.py, expedition_isolation.py and all relevant tower and standalone coastal tests. Use actual suite names in repo; report missing or blocked checks explicitly. Run npm test/build and workflow packaging checks. A later visual/playtest pass must validate clear paths and reading ease; no claim of game duration from automation.
6. Keep Chapter 4 model, assets, rendering behavior and independent saves unchanged. Only test its existing behaviors during 0.2.x and 0.3.x; explicitly defer actual changes until Chapter 3 completion.

This audit is developer-facing (contains spoilers). Do not publish it alongside student gameplay. Update both rolling handoff and campaign roadmap when branching.

## Implementation follow-up (v0.2.19)
Implemented selected storage mappings, cursor taxonomy, early typography, archive copies, live dimensional and timing notation, and five tower loupe registrations. Real signs, visible crew slip and gallery ledger remain directly inspectable; physical key and gated documents unchanged. Existing earlier scene artwork reviewed in contact sheet; no room artwork changed. Static/unit checks passed; real browser verification blocked by missing Chromium binary. See RELEASE-VERIFICATION.txt before further release candidate.
