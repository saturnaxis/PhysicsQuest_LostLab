# Chapter 3 — Proposed release sequence and acceptance gate
v0.2.34 source remains authoritative; no implementation before creator approves dossier. Only three numeric components. Versions below indicative milestones, never shipped/versioned here.
 
| Proposed | Descriptive changelog header | Scope and acceptance |
|---|---|---|
| 0.3.00 | Museum Arrival and Level-Track Pilot | Freeze map and data; isolated model, entry/assignment checkpoint dispatch, 17-room traversable graybox (clearly unfinished areas), one complete P1 tactile slice including MO-S2 supply relay, validated paths and old saves. No fake progress. |
| 0.3.01 | Incline Recording and Trace Reader | P2 and MO-S1 optical keeper release, vector-to-signed-motion linkage, numeric tests, trace and cursor, evidence gates. |
| 0.3.02 | Vertical Motion and Chronometer Reference | P3, shield and catch, independent timing channel comparison, receipts, free-fall tests. |
| 0.3.03 | Trigger Synchronization and Timing Module | P4 three ticket readers, comparator, physical cartridge, dispatch and actual completion log, both routes and direct assignment. |
| 0.3.04 | Museum Environment and Scientific Folios | Reviewed all room plates, moving layer registrations, integrated documentary art, overlays, distinctiveness audit and responsive geometry. |
| 0.3.05 | Mechanical Sound and Motion Finishing | State-specific effects, regional original music/room ambience, reduced motion, tactile polish, device audio QA. |
| 0.3.06 | Museum Acceptance and Design Lock | Regression, both full routes, assignment, older saves, device/browser/offline checks, pacing pilot and doc sync. Additional corrective numeric releases only as needed. |

## Integration architecture and protection
Proposed new module boundary `src/js/museum-model.js` (pure), `museum.js` (controller and rooms), `museum-art.js` (registered bounds, motion and layers) plus isolated styles/scenario fixtures and tests. Existing `areas.js` already includes ID, do not rename. Use only existing helper behavior from ui.js/tactile.js/hardware.js/loupe.js/tickets.js with area-scoped adapters; do not modify shared rendering that affects frozen chapters. Existing Chapter 2 commit functions in ground.js and underground.js publish ct-departure-v1 record; leave their physics, route map, evidence, art and acceptance unchanged. For campaign continuation use a thin new dispatcher around validated existing active departure (not a second inferred route) and new campaign UI outside earlier chapter content, with explicit Continue. Do not rewrite historic records, even if alternate departure exists; accept only current validated route. Store predecessor journal unchanged. Import old saves preserves original location until explicit continue; create museum only on explicit entry. New standalone checkpoint envelope/mode discriminator to be agreed after inspecting all parser dispatch in main.js, expedition.js, state.js and checkpoints.js. Old standalone Ch2 envelope 5, embedded campaign 4, station envelope 2 must parse exactly as before. No version numbers assigned speculatively; validate all older fixtures and station isolation. New museum payload has scenarioVersion, entry route, stable room, visited rooms, optional evidence IDs and user notes, input ticks, typed tickets, independent flags, two independent supporting relay latches and module state. Keep mode-specific storage key, no writes to independent assignment's prior campaigns. 
Proposed invariants: closed gate blocks dispatch; museum completion implies module collected and valid P4; module collection implies seal; P4 implies P1/P2/P3 and three validated seat states; P2 implies powered/latched optical relay and real trace exposed/read; P1 implies powered/latched supply relay, datum seated, observed shunt, accepted stops; P3 implies catch seated/shield closed/accepted independent clock test; valid flags imply single corresponding record and correct dataset; optional history never a gate. Checkpoint loading validates bounds, stable IDs and dependency order, rejects fabricated seals, cannot create a discovery by loading. Export JSON checkpoint, Markdown journal and optional CSV observations, no telemetry, no grade proof.
 
## Acceptance tests
- Map: reciprocal directions, coordinates and stair elevation, no competing directional targets; BFS both starts reach every non-dispatch room without seals. Dispatch unreachable until module; return from dispatch physical. No external re-entry; history separate from active choice.
- Numerics: independently verify all fixtures using Python, context-appropriate final tick equality including formatted equivalents, no padded readings, correct units and instrument-specific rounding, guard digits retained internally, negative zero, NaN/Inf, signed wrong direction, wrong units, wrong dwell, factor two, root sign, early and late settings; derive crossing analytically, test 3 and 4 s and inclusive endpoints; replay or reduced motion gives same receipt. 
- Evidence: exhaustively verify optical geometry and all 16 circuit configurations, validate separate latch and power gates, try every MO-S1/MO-S2 action order, blocked crank/cover, no DOM leak of hidden trace, duplicate success idempotence, all six ticket order permutations, incorrect/missing/forged ticket rejection, partial close/reopen, failed trials and resets; optional lore skipped entirely on full completion. Check pickup and map visited gate.
- Integration: campaign overland and underground from actual v0.2.34 checkpoint fixtures, branch reconsideration respected, independent assignment starts no inherited academic completion. Verify prior campaign and Ch1/Ch2/Ch4 standalone imports, stable journals/control defaults/metadata. Preserve Chapter 4 baseline byte-identical files and functional renders, no integration into Ch4 yet.
- Browser: desktop 1280×800; short landscape 844×390, 667×375; portrait 390×844, 360×640; touch + keyboard + typed inputs; exact hotspot target geometry, focus and Escape, labels, scroll containment, safe paper margins, contrast, frame/aria/pointer behavior. Verify both full walkthroughs, no optional secrets or browser knowledge required. Test mute, real listening, rapid scene transitions, attention to low-power device. 
- Source: rerun baseline `npm test`, new pure tests, `npm run build`, clean vs overlay reproducibility, workflow exact release review marker, source root ZIP + offline play HTML + web ZIP only for actual implementation releases; no external runtime media or libraries. Track protected files hashes, compare shared paths and Chapter 4 rendering. Freeze Ch1/2 content and Chapter 4 all modifications. 
- Pilot: 3–5 consenting students, observe without walkthrough, target 45–60 minutes, no penalty or in-game timer. Track time by station, confusion in sign/distance/derivative/trigger, meaningful discovery vs random clicking. Formative reflection: distinguish observation from inference, show how premature trigger can occur but why no historic culpability demonstrated. Course Python graph optional aftergame. 
- Before the first Chapter 3 implementation, carry forward the deferred counterweight platform pattern as future design guidance without implementing it; adopt MEASUREMENT-STANDARD.md as a prospective rule in the global gameplay/style guides; do not rewrite shipped puzzles. Before final chapter lock, update global puzzle log with MO-P1..4, Story Bible with only approved and shipped records, map and faculty narrative, Design README (stale prior status), release handoff/context log, style review marker, changelog with summary heading per release. Preserve history and all previous records. Keep Chapter 4 unmodified until separate authorization after confirmed completion. Browser testing and student pilot still unverified in baseline; don't claim from design-only checks.

## Implementation update — v0.3.00

Pilot released. Next v0.3.03 implements P2 and MO-S1 only; use same map and independent model/state. Do not change P1 dataset or Chapter 2 content. See PILOT-IMPLEMENTATION.md and rolling handoff for runtime and verification.

## Implementation update — v0.3.01 corrective release

The creator requested a presentation-only audit of earlier chapters. v0.3.01 is now assigned to that correction, with the original functional and production sequence retained and numeric versions advanced by one: P2/MO-S1 v0.3.03; P3 v0.3.04; P4 v0.3.05; environment/folios v0.3.06; sound/motion v0.3.07; acceptance/design lock v0.3.08. These later numbers are still indicative. No Museum apparatus or scope changed.


## Authoritative implementation update — v0.3.04

The three additional presentation and navigation corrections after v0.3.01 are v0.3.02 (Instrument House/Tower handoff), v0.3.03 (Ground Floor and Museum layout compaction), and v0.3.04 (comprehensive workspace and hotspot audit). These are not additional Museum investigations. Supersede the original proposed version numbers with the following sequence, preserving the approved numerical contracts and dependency order.

| Version | Scope |
|---|---|
| v0.3.05 | Incline Recording and Trace Reader — P2/MO-S1 |
| v0.3.06 | Vertical Motion and Chronometer Reference — P3 |
| v0.3.07 | Trigger Synchronization and Timing Module — P4 |
| v0.3.08 | Work: Museum Environment and Scientific Folios |
| v0.3.09 | Work: Mechanical Sound and Motion Finishing |
| v0.3.10 | Work: Museum Acceptance and Design Lock |

All previous models, ticket contracts, and map topology remain authoritative. No weighted-platform implementation.


## Authoritative implementation update — v0.3.05

Creator requested the interaction-first workspace standard and another Chapter 1/2 correction. No additional Museum investigation was implemented. Remaining functional stages: **v0.3.06 P2/MO-S1**, v0.3.07 P3, v0.3.08 P4. Production Work: v0.3.09 environment/folios, v0.3.10 sound/motion, v0.3.11 acceptance/design lock. Preserve the approved contracts, P1, both routes and all checkpoint formats.

### Two-batch corrective pass (v0.3.06)

Batch 1 v0.3.06; Batch 2 proposed v0.3.07 after creator review. Museum P2/MO-S1 v0.3.08, P3 v0.3.09, P4 v0.3.10. Production Work v0.3.11–0.3.13. No changes to numerical contracts.

### Batch 2 complete (v0.3.07)

Creator rejected carry/borrow and direct number-key replacement. Independent detents remain; traverse fractional reset only. Projection memorandum uses Matplotlib artwork and a compact equation list. Next v0.3.08 P2/MO-S1; v0.3.09 P3; v0.3.10 P4; Work v0.3.11–0.3.13.

### v0.3.08 corrective release

Whole-unit carriage registers and one-time recording-strip withdrawal now supersede the P1 pilot reporting format; raw data, drive and topology unchanged. Next v0.3.09 P2/MO-S1, v0.3.10 P3, v0.3.11 P4, Work v0.3.12–0.3.14.

### v0.3.09 implemented
P2/MO-S1 shipped. Next P3 v0.3.10; P4 v0.3.11; Work environment v0.3.12, sound/motion v0.3.13, acceptance v0.3.14. See P2-IMPLEMENTATION.md and verification.

## v0.3.10 corrective release

P1/P2 presentation and P2 cursor interlock clarity only; no scientific change. Next P3 v0.3.11; P4 v0.3.12; Work environment v0.3.13, sound/motion v0.3.14, acceptance v0.3.15.

## v0.3.11 corrective release

P1 register dividers and deployment metadata repair only. Next P3 v0.3.12; P4 v0.3.13; Work environment v0.3.14, sound/motion v0.3.15, acceptance v0.3.16.

## v0.3.12 — P3 shipped

Guarded drop frame and independent reference clocks, signed tenths registers and physical drop ticket implemented. Next v0.3.13 P4 only; Work v0.3.14 environment/folios, v0.3.15 sound/motion, v0.3.16 acceptance/design lock. See P3-IMPLEMENTATION.md.

## v0.3.13 — P4 and optional historical exhibit shipped
All four investigations functional. Work v0.3.14 environment and scientific folios, v0.3.15 sound and mechanical motion finishing, v0.3.16 acceptance/design lock. No Chapter 4 import.


## v0.3.14 update (supersedes earlier release plan)
See `Design/Chapter-03/RAILWAY-IMPLEMENTATION.md` for external transition and verified contracts. v0.3.15 visual production; v0.3.16 sound and motion; v0.3.17 acceptance. The current boundary is coastal town station, not Chapter 4.


## v0.3.15 status (supersedes older production status)
Registered illustrated visual candidate shipped; see `Design/Chapter-03/VISUAL-315.md`. Final photorealistic art remains open, along with motion/audio and acceptance. External railway ends at town station.


## v0.3.16 — first visual finishing release (supersedes earlier production schedule)
See `Design/Chapter-03/VISUAL-316.md` and `ART-316-PROVENANCE.json`. First half includes photographic Incline Hall, material finishing and folios; remaining photographic rooms and railway views, close-up art, motion and audio remain open for v0.3.17. Acceptance and design lock move to v0.3.18. Retain fixed topology, all puzzle contracts, wayside stop, recurring Pantheon motifs, and coastal town station boundary. Unity remains exploratory and is not part of this roadmap.

## Current schedule supersession (v0.3.17)
Use `FOCUSED-PRODUCTION-ROADMAP.md` for the current schedule and `VISUAL-317.md` for delivered work and blockers. Earlier schedules above are historical.


## v0.3.18 — Museum mechanics audit (current schedule)
The platform return is available before departure even with a seated module; the explicit withdrawal-and-return action safely recovers it. See `Design/Chapter-03/MECHANICS-AUDIT-318.md` and `FOCUSED-PRODUCTION-ROADMAP.md` (in Chapter-03). Next: v0.3.19 finish four public gallery plates; v0.3.20 research rooms; v0.3.21 railway environments/cinematics; v0.3.22 mechanical motion/audio; v0.3.23 acceptance. Preserve existing topology, contracts, artwork, and all earlier chapters.


## v0.3.20 schedule update
Current schedule: see `FOCUSED-PRODUCTION-ROADMAP.md`. Earlier chapter consistency pass delivered; next research rooms and apparatus artwork (v0.3.21).


## v0.3.23 — Chapter 3 scene-based sound engineering (current)

All 16 supplied field recordings and four original scores integrated in 25 scene profiles. See `AUDIO-MIX-323.md` and `AUDIO-IMPORTS-323.json` in Chapter-03; earlier audio plans are historical. User requests dedicated audio release and prior-chapter audio consistency audit **after Chapter 3 is finished**. Existing 10/20/5 sliders and saved values preserved; browser cannot read OS output, Chapter 3 digital sample-peak ceiling ±0.20. No art or numerical/route/checkpoint changes. Current roadmap in `FOCUSED-PRODUCTION-ROADMAP.md`: 0.3.24 remaining research-room art, 0.3.25 railway visuals and sound retiming, 0.3.26 mechanical motion, 0.3.27 Chapter 3 acceptance/design lock, 0.3.28 prior-chapter audio audit and Unit 1 readiness. Chapter 4 frozen. Actual verification and limits in RELEASE-VERIFICATION.txt.
