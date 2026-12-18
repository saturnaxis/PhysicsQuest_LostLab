# Campaign development map and release sequence
Current demo v0.4.24 (Chapter 1 baseline v0.1.75); this is the global dependency map, not a floor plan. Four unit arcs follow the current PHYS 2425 campaign concept. Chapter count/locations below 5–14 are reserved slots, not approved lesson mappings or titles. Use actual course chapter notes before setting their puzzles.

```text
Arrival Hall → Pantheon Walk → Instrument House (Ch1) → sky tram
    → Cartography Tower (Ch2, four-floor descent)
       ├ Harlan: overland gate → Museum front
       └ Vale: survey vault → collapse → escape shaft → Museum service entrance
    → Museum of Motion (Ch3, common investigation)
    → Museum railway → wayside review interlude → coastal town station
    → overnight rest → automatic first-light headland shuttle → Coastal Signal Station (Ch4)
    → Chapter 4 investigations and eventual eastern departure (modernization authorized; v0.4.00 foundation)
    → Unit 2 / eastern island (Ch5–8; Core I)
    → Unit 3 / far eastern coast (Ch9–11; Core II)
    → Unit 4 / submarine + undersea city (Ch12–14; Core III)
    → Return to Arrival Hall, portal closure
```

| Scope | Educational / narrative dependency | Status and milestone |
|---|---|---|
| Prologue + Ch1 | Units, measurement, precision and reference systems; establish competing records and restore tram | Implemented v0.1.75 baseline; targeted standards back-propagation implemented in v0.2.19; live browser verification outstanding; student pilot outstanding |
| Ch2 | Vectors; restore datum, bearing, traverse and comparator; branch after common evidence | [Local roadmap](Chapter-02/DEVELOPMENT-ROADMAP.md) v0.2.00 Crown pilot implemented; v0.2.01 interaction refinement; v0.2.02 three-digit registers; v0.2.03 Crown usability patch; v0.2.04 workspace and slip refinement; v0.2.05 Survey Floor implemented; v0.2.06 relay refinement implemented; v0.2.07 Drafting Floor implemented; v0.2.08 Survey refinement implemented; v0.2.09 navigation correction implemented; v0.2.10 Drafting refinement implemented; v0.2.11 drafting input reliability; v0.2.12 Ground Floor and overland route implemented; v0.2.13 three-stage Ground Floor implemented; v0.2.14 underground route and presentation implemented; v0.2.15 interactive shaft dials and clue refinement implemented; v0.2.16 principal photographic-style room art and handwriting scale completed; v0.2.17 circulation, discovery and typography implemented; v0.2.18 natural discovery close-ups and distinct cursors implemented; v0.2.19 optional loupe and earlier standards implemented; v0.2.20 complete secondary art; v0.2.21 music implemented; v0.2.22 localized effects implemented; v0.2.23 release candidate packaged; v0.2.24–0.2.33 refinement; v0.2.34 final clue consolidation and content lock; live verification pending |
| Ch3 | Motion in one dimension; receive either entrance and reconstruct carriage event | [Museum and railway](Chapter-03/README.md); all four investigations, supporting relays, two reviews and coastal transfer implemented; acceptance pending |
| Ch4 | 2D/3D motion; align receiver, calibration, launcher and current compensation; planned optional calculus apex detector | [Chapter 4 roadmap](Chapter-04/PRODUCTION-ROADMAP-400.md); modernization active, v0.4.11 implementation; preserve standalone saves and existing progression |
| Ch5–8 | Course alignment pending; island and first core | Reserved, not specified |
| Ch9–11 | Course alignment pending; eastern coast and second core | Reserved, not specified |
| Ch12–14 | Course alignment pending; submarine/undersea city and third core | Reserved, not specified |
| Closure | Return with physical cores, evidence-based narrative resolution | Planned, no mechanism specified |

## Next release gate
Current v0.4.24: phone apparatus, reference and scene accessibility candidate delivered. Chapters 1–4 feature scope retained; live visual, human, device and deployment acceptance remain open. Next: targeted candidate corrections from playtesting, then Unit 1 sign-off.
- v0.2.19: targeted Prologue/Chapter 1 standards back-propagation and optional Chapter 2 loupe interactions implemented; browser verification pending.
- v0.2.20: secondary/stair/tunnel art implemented (42 registered views); v0.2.21: regional music and localized cue integration; nine supplied localized sources shipped in v0.2.22; v0.2.23: two ambient recordings integrated and Chapter 2 release candidate packaged; browser listening and real-route checks remain open.
- v0.3.x: Chapter 3 Museum of Motion design, implementation, validation and completion.
- v0.4.x: only after Chapter 3 is complete, modernize Chapter 4 and integrate it into the campaign.
**Hard scope gate:** no Chapter 4 changes (including indirect global presentation changes) during the 0.2.x or 0.3.x cycle. Standalone regression tests only. Chapter 3 must have its approved map, two converging entrances, complete playable route, validated science, accessibility and checkpoint checks before Chapter 4 work starts. Preserve the dependency across branches. Split milestones when necessary; planned versions are not shipped releases.

## Chapter-completion checklist
Update canonical puzzle log (model, state, evidence, tests), local map and style/asset files; review global guide and sound provenance; promote only shipped story facts; update [faculty narrative](GAME-DEVELOPMENT-NARRATIVE.md) introduction, contents, chapter account, course links, design rationale and evidence limitations; update source metadata and changelog. Keep earlier history rather than condense it.


### Evidence gate convention from v0.2.05

Chapter 2 now demonstrates short environmental prerequisites that unlock data rather than another core assignment. Future area milestones must plan their causal mechanism, evidence dependency and persistent reveal state alongside the main puzzle and art layers. Main-route and alternate-route physics coverage and the chapter time budget remain unchanged.

## v0.2.07 milestone

Drafting Floor (P3) is implemented with its fixed circulation loop, a Projection Room circuit evidence gate, original and amended records, a signed traverse carriage, and S21 to the Ground Floor North Landing. Following the v0.2.09 navigation correction, v0.2.12 implements P4 and the main-route exit; v0.2.13 decomposes P4; v0.2.14 implements Vale's underground route and presentation fixes; final lore/clue cleanup moves to v0.2.15, including the duplicated Crown example and explicit alcove directions. Chapter 1 and Chapter 4 are not reopened in this cycle.


## Release numbering convention
All new releases use three numeric components only (major.milestone.patch), incrementing the patch for corrections or minor updates. Do not append alphabetic suffixes, labels, or build metadata. Existing historical release identifiers are retained for provenance.

- v0.2.24: Contextual prerequisite popups, drafting evidence feedback, sepia notebook studies and optional indexed Map Archive cabinet. Chapter 4 frozen; browser and human pilot pending.

- v0.2.25: Ten corrected room plates, coherent interior and underground lighting, purposeful room dressing and optional Survey Workshop registration jig. Chapter 4 frozen; browser and human pilot pending.

- v0.2.26: Reference-ring and drain-valve discoveries, two-keeper survey vault case, contextual instrument inspections and progression regression tests. Chapter 4 frozen; browser and human pilot pending.

- v0.2.29: Tactile mechanical feedback, survey folios, period ink studies and earlier-chapter interaction back-propagation. Chapter 4 frozen; browser and human pilot pending.

- v0.2.30: Renaissance engineering plates, context-specific documents and photographic mechanical actuator finishing pass. Chapter 4 frozen; browser and human pilot pending.

- v0.2.31: Integrated documentary artwork, Python-composited vector folios and photographic brass plates and undercroft lock states. Chapter 4 frozen; browser and human pilot pending.

- v0.2.32: Chapter 2 high-contrast inset plaque audit and opaque-center torn-paper layout. Chapter 4 frozen; browser and human pilot pending.

- v0.2.33: Integrated brass and vault folder correction, curated Gemini feedback, journal and navigation shortcuts, departure evidence summary and bounded audio transitions. Chapter 4 frozen; browser and human pilot pending.

- v0.2.34: final Chapter 2 clue consolidation; 12 redundant hotspots removed, no physics or topology change. Chapter 3 design begins in a new branch. Chapter 4 frozen until Chapter 3 is complete. Live browser and student-pilot limitations remain documented.


## v0.3.23 — Chapter 3 scene-based sound engineering

All 16 supplied field recordings and four original scores integrated in 25 scene profiles. See `AUDIO-MIX-323.md` and `AUDIO-IMPORTS-323.json` in Chapter-03; earlier audio plans are historical. User requests dedicated audio release and prior-chapter audio consistency audit **after Chapter 3 is finished**. Existing 10/20/5 sliders and saved values preserved; browser cannot read OS output, Chapter 3 digital sample-peak ceiling ±0.20. No art or numerical/route/checkpoint changes. Current roadmap in `FOCUSED-PRODUCTION-ROADMAP.md`: 0.3.24 remaining research-room art, 0.3.25 railway visuals and sound retiming, 0.3.26 mechanical motion, 0.3.27 Chapter 3 acceptance/design lock, 0.3.28 prior-chapter audio audit and Unit 1 readiness. Chapter 4 frozen. Actual verification and limits in RELEASE-VERIFICATION.txt.

## v0.3.24 — Research rooms and Vale notebooks (current)
All 17 Museum primary room photographic-style candidates integrated, with matched timing door and live recorder/shutter material refinements. Vale manuscripts and undercroft evidence continuity integrated. Remaining railway and close-up/mechanical visual work and acceptance as set out in Chapter-03/FOCUSED-PRODUCTION-ROADMAP.md.

## v0.3.25 — railway artwork and cinematic timing
Current release: 0.3.25. The eight railway phases now have revised candidates, with a fixed photographic carriage, registered platform and wayside objects, matching signal-lens states, and provisional coastal masters. See `Design/Chapter-03/VISUAL-325.md`, `ART-325-PROVENANCE.json` and `FOCUSED-PRODUCTION-ROADMAP.md`. The film remains an illustrative archival map with a sepia view of the crossing, not proof of a cause for the historical halt. Both travel legs are 24 s and the film is 26 s; existing skip/reduced-motion behavior and all scientific/railway/checkpoint contracts remain. Next v0.3.26 mechanical motion and final artwork layers, v0.3.27 Chapter 3 acceptance and repository housekeeping, v0.3.28 earlier-chapter audio audit. Chapter 4 remains frozen.


## v0.3.27 — Mechanical Motion and Escapement
Cumulative v0.3.26. See `Design/Chapter-03/MECHANICAL-327.md`, `ART-327-PROVENANCE.json` and `FOCUSED-PRODUCTION-ROADMAP.md` (Chapter-03). Optional illustrative escapement has finite winding, pendulum and alternating pallets, with sound at release. Four carriage wheel sets track analytic displacement; rolling audio pauses at dwell. Coupling, drum, module, track points and signal lever are state-linked; visual-only animations never change scientific results or require extra gates. Native coastal station and matching final train-window view replace a low-resolution crop. Remaining wayside, coastal approach and close-up visual quality remain open; v0.3.28 acceptance and repository housekeeping, then v0.3.29 prior-chapter audio audit after Chapter 3 lock. Chapter 4 frozen; Unity excluded.


## v0.3.28 — artwork-focused release
Current executable 0.3.28. Independent 1254-square wayside master, registered red/green lens state, actual Athena inspection, photo carriage body/wheel and bob layers. Previous coastal approach retained after three unsuitable generations. All scientific and audio contracts unchanged; no design lock. See `Design/Chapter-03/VISUAL-328.md`, `ART-328-PROVENANCE.json`, `FOCUSED-PRODUCTION-ROADMAP.md` and `RELEASE-VERIFICATION.txt`. Remaining visual acceptance and housekeeping v0.3.29, prior-chapter audio audit v0.3.30 after lock.

## v0.3.30 — Object-driven railway and coastal handoff

Stationary railway travel uses scene targets and directional cursors; the moving train retains Skip. Inspect the monument in the scene, show the Pantheon stone inscription alone. Rear crossing is optional and reversible. Poseidon stands at the coastal station. Evening footpath closure, sheltered bench and a short morning fade establish elapsed time and mist before entry to the existing Chapter 4 house. Campaign evidence, certificates and timing module remain accessible without completing any Chapter 4 investigation. See `Chapter-03/COASTAL-330.md`. Chapter 3 not locked; Chapter 4 science frozen. Next v0.3.31 acceptance and housekeeping, v0.3.32 previous-chapter audio.


### v0.3.31 — Coastal shuttle and certificate readability
See `Chapter-03/POLISH-331.md` for scope and verification. Remaining artwork/housekeeping and acceptance now v0.3.32; earlier chapter audio audit v0.3.33.


## v0.3.32 — Wayside Controls and Hidden References

Integrated the supplied wayside patch and two illustrated Vale leaves; independent whole-centimeter displacement cylinders with preserved validation, optional discovery and journal persistence. Updated governing design, clue inventory, measurement and narrative documents.

244/244 automated tests passed before final version metadata. Browser: 10 local note discovery/layout checks at five viewports, and actual railway walkthrough with 20 layout checks, incorrect 101 cm then correct 100 cm. Both processes printed PASS; wrapper timed out after outputs. Reduced-media harness except wayside scene. Physical devices, full-media campaign and student playtesting not performed.


## v0.3.33 — Photographic Railway Mechanisms

Replaced the passenger-carriage departure handle with a registered photographic brass and wood layer, real interlock-dependent motion and physical held feedback. Reused the handle in the wayside signal; retained the route schematic, socket, checkpoint phases and existing sound hooks. Updated mechanical/art documentation.

245/245 automated tests passed before version metadata; actual railway controls including held departure, commissioning, module recovery, both reviews and onward departure passed, with 20 layout checks. Browser used reduced media and reduced motion. Full normal-motion photographic scene acceptance and physical devices remain pending.


## v0.3.34 — Level-Track and Acceleration Refinement

Improved carriage stop grips, indexed recording-strip feedback and stationary clock cue; enlarged mirror and trace manipulation handles with scoped compact layout. Preserved all scientific datasets and existing optional secant study. Added independent P1/P2 reference tests and reconciled affected design contracts.

247 automated tests in staged source; actual P1 browser walkthrough at three viewport sizes, including normal-motion stationary interval, and P2 walkthrough with direct drags, wrong and accepted trials, checkpoint, certificates and optional demonstration passed. Phone layouts may scroll vertically by design. Reduced media used in browser harness; physical devices and complete campaign remain unverified.


## v0.3.35 — Vertical Motion and Synchronization Refinement

Refined drop release catch, shield and independent clock-channel feedback. Added a state-linked shutter witness at the actual trigger coordinate, tactile cam detent index and module tray details. Preserved all numerical contracts, scientific gates, evidence scope and checkpoint records. Added independent P3/P4 reference tests and updated governing design, lore and development narrative.

249 staged automated tests passed. P3 actual normal-motion walkthrough passed (25 layout checks), including wrong sign, interlocks, independently latched clocks, checkpoint and certificate. P4 and diorama actual UI walkthrough passed (45 layout checks), including all three witness positions, incorrect and correct trials, ticket insertion, physical module recovery, dispatch, checkpoint and normal-speed diorama cancellation. A separate normal-motion photographic departure-handle test passed using the original lever asset and reduced other media. Compared all runtime files against v0.3.31: no non-Museum JS changes or deletions; shared CSS additions are Museum-scoped. Browser checks use reduced media; phone vertical scrolling remains intentional. Physical devices, full-media campaign, subjective art/audio acceptance, student timing, and final fresh-browser coastal import remain pending.


## v0.3.36 — Museum interaction and narrative review

v0.3.36: interior topology unchanged; supply contacts, optical affordances and recorder photo states refined. The 17 rooms and document evidence ledger were reviewed; remaining native-detail art acceptance is not certified.


## v0.3.37 — Railway and coastal continuity

v0.3.37 retains the existing external phases, both travel legs, optional crossing, wayside house, coastal arrival, overnight rest and morning headland transfer to the existing Chapter 4 entrance. The controller and doorway target are direct, state-linked interactions. Chapter 4 science frozen. Next audiovisual acceptance v0.3.38.


## v0.3.38 — Recorder and audiovisual refinement

The Museum route and evidence boundaries are unchanged. The morning shuttle now has a moving audio bed while its checkpoint remains in morning until arrival. Next v0.3.39; Chapter 4 frozen.

### Delivery record — v0.4.01

Coastal Navigation and Survey Office. See `Chapter-04/RELEASE-0401.md` (relative to Design) for implemented scope, tests and remaining limitations. Author-only endgame remains separate from playable evidence.

### Delivery record — v0.4.02

Flight Timer, Speed Bench and Certificate Tabulator. See `Chapter-04/RELEASE-0402.md` (relative to Design) for implemented scope, tests and remaining limitations. Author-only endgame remains separate from playable evidence.

### Delivery record — v0.4.03

Capsule Launcher and Optional Prediction Ledger. See `Chapter-04/RELEASE-0403.md` (relative to Design) for implemented scope, tests and remaining limitations. Author-only endgame remains separate from playable evidence.


### v0.4.05
Station UX audit completed. Original forecast: v0.4.06 eastward ferry and landing, v0.4.07 Harlan revelation, v0.4.08 production art/cinematics, v0.4.09 technical acceptance, v0.4.10 Unit 1 consolidation. These forecasts are historical; consult the current Chapter 4 roadmap.


## Revised Chapter 4 release sequence

| Version | Focus |
|---|---|
| 0.4.11 | Room accessibility, checkpoint compatibility, route map, chapter menu cleanup (shipped; browser acceptance pending). |
| 0.4.12 | Interactive levers and mechanical apparatus consistency. |
| 0.4.13 | Delivered: launcher/communications doorway and release feedback, bound scientific reference layouts, ink diagrams and colored Vale manuscripts. Browser acceptance pending. |
| 0.4.14 | Implemented optional projectile apex detector and photographic rotor wheel; visual acceptance pending. |
| 0.4.15 | Visual integrity and mechanical interaction: artwork hotspot registration, bound-page layout, Vale notes, native math, apex panel and all lever strokes. |
| 0.4.16 | Stable apparatus workspaces and folio pagination; handbook navigation outside the artwork. |
| 0.4.17 | Full book frames and two-row apparatus workspaces. |
| 0.4.18 | Bound archival records: transmission and duty ledger. |
| 0.4.19 | Eastern Island return journey and investigation persistence. |
| 0.4.20 | Comprehensive Chapter 4 UX, artwork, audio and gameplay audit. |
| 0.4.21 | Unit 1 acceptance candidate and cross-chapter regression testing; human acceptance separate. |

See [production roadmap](Chapter-04/PRODUCTION-ROADMAP-400.md) for the retained calculus contract and acceptance gates.

### Delivery record — v0.4.15
Visual Integrity and Mechanical Interaction: see Chapter-04/RELEASE-0415.md. Island return is deliberately not implemented; scheduled for v0.4.16. Visual acceptance remains separate.

### Delivery record — v0.4.16
Three permanent apparatus rows for timer, bench and launcher; two single-leaf folio pages; no duplicate visible handbook page range. Island return moves to v0.4.17. See Chapter-04/RELEASE-0416.md.

### Delivery record — v0.4.17
Full book frames and two-row apparatus workspaces. Island return was scheduled for v0.4.18 at this release; superseded below. See Chapter-04/RELEASE-0417.md.

### Delivery record — v0.4.18
Bound transmission and duty ledger use the shared book reader. Island return was scheduled for v0.4.19 and is delivered below. See RELEASE-0418.md in Chapter-04.

### Delivery record — v0.4.19
The verified ferry route enables westward return from the island jetty to the departure dock and repeat eastward transit by the helm lever. No reset or repeated milestone, no new destination beyond the island. Next comprehensive audit v0.4.20. See Chapter-04/RELEASE-0419.md.

### Delivery record — v0.4.20
Chapter 4 integrity audit and scene lifecycle, audio routing, route perspective and archive wording corrections. See Chapter-04/RELEASE-0420.md; next v0.4.21 acceptance candidate.

### Delivery record — v0.4.21
Unit 1 acceptance candidate: cross-chapter checkpoint replacement, mode isolation and joined coastal continuity regressions. See Chapter-04/RELEASE-0421.md and UNIT-1-ACCEPTANCE-421.md. Further releases address demonstrated acceptance issues; Unit 2 is not started here.

### Mobile acceptance sequence
- v0.4.22: contextual loupe and touch discovery.
- v0.4.23: responsive apparatus, digit cylinders, handles and tickets.
- v0.4.24: mobile books, scene target sizing and physical phone acceptance.

### Delivery record — v0.4.23
Responsive timer, comparison and launcher; shared signed swipes and touch detent alternatives. v0.4.24 book and scene usability next; real-device sign-off remains open.

### Delivery record — v0.4.24
Mobile single-leaf reading, earlier reference reflow, scene object list and all ten loupe examination alternatives implemented. Physical iOS/Android and full visual/route acceptance still required. Unit 2 remains gated.
