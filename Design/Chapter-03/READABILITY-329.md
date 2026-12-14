# v0.3.29 — Chapter 3 interaction and readability audit

Baseline: cumulative v0.3.28. Scope: all Museum and railway apparatuses, stationary scene interaction targets, document navigation, monument inspection and wayside ambience. No new required puzzles, no changes to accepted numerical answers, existing evidence IDs or checkpoint schema. Chapter 4 frozen.

## Findings and implemented corrections

- Registered targets: enlarge undersized or narrow objects and passage targets without overlap. The Dispatch Office railway exit now covers the visible arch (27.2% of scene width and 50% of scene height, approximately 2.8 times its prior area). Preserve the fixed room graph and conditional gates. Scene feedback is visibly displayed when an attempted action is held or a module is retrieved; do not reveal undiscovered solutions.
- Completed state: scoped Chapter 3 apparatus styling keeps locked or seated controls and register digits legible; never substitute faded text for the physical locked state. Preserve control semantics and disabled behavior.
- Wayside survey: enlarge the north-up grid, widen the middle register column, align labels and cylinders. The displayed radial arm follows the signed components rather than an unrelated fixed diagonal. Preserve scale and accepted values.
- Wayside motion: label A/B cursors in the graph, distinguish colors and dash patterns, handle coincident markers, use a semantic two-column table with units for the three observed pairs. The graph represents the original observations, not an invented interpolated dataset.
- Bounded digit cylinders: advance to the next legal detent in the selected place, skipping illegal combinations without carry. If only one setting is available, report the mechanical stop. Review corresponding feedback in the other Museum controllers. Preserve bounds and validation.
- Nested Vale note: one header return to survey cabinet, including Escape behavior; ordinary journal/scene inspection closes directly. Synchronous cleanup prevents stale dialog closure from overwriting scene feedback.
- Monuments: isolate Hephaestus and Athena with registered silhouette masks; use existing isolated Pantheon artwork for Hermes and Poseidon. Use the established stone inscription treatment instead of a paper note beside a full landscape; retain Athena crest discovery. Optional stationary inspection for the passing monuments is available after travel. Hand-registered masks are not new photographic masters.
- Wayside ambience: stopped carriage has idle and muffled woodland; relay house uses stronger forest and distant filtered train idle; apparatus inspection ducks those two sounds. No wayside score. Existing audio controls and limiter unchanged.

## Coverage and verification

The expanded browser audit visits 17 Museum rooms and six stationary railway scenes at 1280x720, 1024x768, 820x1180, 390x844 and 844x390. 115 scene/viewport states, 400 registered targets and 3,600 sampled hit points passed. Minimum sampled target dimension: 24.5 CSS pixels. This is a minimum measured at those viewport sizes, not a universal touch-target guarantee. Prefer larger targets where physical artwork allows. Two moving phases retain the cinematic skip controls.

15 apparatus views (fixed rail datum, supply relay, level carriage, escapement, incline, historical reel, optical relay, trace reader, vertical drop, timing bench, coupling, departure controller, wayside survey, wayside motion and signal lever), each in two representative states at five viewport sizes: 150 layout checks. All 460 visible disabled-control measurements had contrast >=7.34:1 (rounded); no horizontal overflow. Laptop/tablet workspaces fit; narrow/short phones can scroll vertically. State coverage uses controlled fixtures and is not a substitute for manual playtesting. Actual mouse, touch and keyboard interactions verify bounded register behavior, graph markers/table, nested return and monument presentation.

Final automated suite 241/241; build passed. Focused actual UI walkthroughs: P1 and P2 on an earlier v0.3.29 candidate, P3, P4/historical reel, platform and railway on final runtime; wayside leaf on an earlier candidate. Railway layout 20/20. Real Chromium Web Audio: all 20 supplied recordings decode; 17 source-start/stop checks, independent channel mute and cinematic transitions pass; sample peak 0.20 at all sliders 100%. Browser fixtures are reduced media unless stated otherwise. Full-media campaign status in RELEASE-VERIFICATION.txt. Raw current expanded audit measurements in READABILITY-329-BROWSER-RESULTS.json.

## Open acceptance work

Residual coastal approach and close-up artwork, native-detail/architectural continuity, repository housekeeping, subjective listening, physical-device testing, student completion-time assessment, license re-verification and live deployment remain open. Do not lock Chapter 3 on the strength of automated layout checks alone. Next v0.3.30 acceptance and housekeeping; v0.3.31 early-chapter audio after lock.

Final uninterrupted full-media browser replay passed after updating a stale monument-title test expectation. It recovered every Museum clue and wayside record, completed all four investigations and both railway reviews, restored a docked-module checkpoint, reached town and verified journal/CSV and resume. The first journey used normal speed; other animations used reduced motion. Simulated localStorage, actual checkpoint files. Earlier native-device and artwork acceptance limitations remain.
