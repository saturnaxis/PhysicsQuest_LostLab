# Physics Quest: The Lost Laboratory — Chapter 3 finishing roadmap

**Original planning baseline:** v0.3.31 plus wayside reference patch. **Current executable:** v0.3.41; the delivery records below supersede original planning assumptions.

**Status:** Implemented through v0.3.41. Creator explicitly approved Chapter 3 for development on 2026-12-14 and authorized post-lock audio; independent acceptance and public distribution evidence remain open. This schedule supersedes the future-release sections of `Design/Chapter-03/FOCUSED-PRODUCTION-ROADMAP.md` from v0.3.32 onward. Preserve the delivered-release history through v0.3.31. Suggested repository location: `Design/Chapter-03/FINISHING-ROADMAP-332-341.md`.

## Governing constraints

- Preserve the 17-room Museum map, both Chapter 2 arrivals, independent assignment mode, four principal scientific investigations, restoration relays, historical reel, railway reviews, and automated coastal transfer. Chapter 4 science remains frozen until separately approved. No new required scientific puzzle or room is proposed.
- Preserve deterministic physics, evidence and ticket identities, checkpoint compatibility, and the distinction between current experiments and historical claims. Later implemented numerical contracts supersede the original design proposals.
- Keep the analog controls: independent digit cylinders with tap/swipe and existing incremental keyboard access; no direct keyboard digit replacement, automatic carry/borrow, or arbitrary answer tolerances. Register setting increment is not a claim of measurement accuracy.
- Maximize usable graph/mechanism area; compact related registers and keep readable column separators. Laptop/tablet controls and necessary observations should fit a screen in ordinary play; portrait phones may scroll. Do not shrink essential controls to achieve fit.
- Make actions discoverable from the environment, physical state and affordances. Hints describe observations or constraints, not exact steps, numerical answers, or room destinations. Optional records and local reference notes must not become progression prerequisites. No permanent highlights, new tutorial layer, forced external research, or duplicate clues.
- Use photo-based materials and separately registered moving artwork for hardware; retain exact programmatic scientific geometry, live labels, overlays, and hit-testing. Keep a single reading surface for each manuscript, accessible alternative text/reading mode, and existing certificate Take buttons.
- Maintain existing mixer and saved settings. New sound tuning should honor the quiet-output policy; actual OS volume cannot be inferred from browser audio gain.

## Revised pacing policy

Replace the strict per-chapter one-hour acceptance target with a flexible two-chapter allocation. The Museum and railway together may take longer than one hour if the Coastal Signal Station chapter is correspondingly shorter. A provisional planning example is 70–80 minutes for Chapter 3 and 40–50 for Chapter 4, aiming at roughly 120 minutes combined if both were originally budgeted for one hour. These are not measured durations, hard time limits or an instruction to change Chapter 4 now. Do not assume the current Chapter 4 is short until measured. Assess the full Unit 1 workload after Chapter 4 is opened for development. Record productive calculation/exploration separately from accidental navigation, awkward input and stalled discovery. Do not simplify scientific reasoning or cut the railway solely to hit 60 minutes.

## Design documentation and narrative continuity (cross-release requirement)

Maintain design documentation alongside implementation, not solely at design lock. The original governing documents and Chapter 3 discovery revision are available for reference; reconcile their proposed content against the latest cumulative source when available. Preserve historical release records and superseded plans rather than silently rewriting history.

| Document or group | Required reconciliation |
|---|---|
| `Design/STORY-BIBLE.md` and `Design/Chapter-03/LORE.md` | Separate established events, attributed testimony, player observations, reproducible present experiments, unresolved hypotheses and future proposals. Update the chapter reveal boundary, both arrivals, restored railway, wayside interruption, offshore monument, overnight clock-controlled shuttle and Chapter 4 handoff. Preserve the mystery and the distinction between Harlan's and Vale's accounts. |
| `Design/GAME-DEVELOPMENT-NARRATIVE.md` | Update the faculty-facing development account: pedagogical purpose, implemented investigations, discovery and mechanical interactions, railway review, artistic/audio decisions, technical lessons, validation and limitations. Distinguish intended learning outcomes from measured student results. |
| `Design/GAME-MECHANICS.md`, `STYLE-GUIDE.md`, `CHAPTER-TEMPLATE.md` | Reconcile analog controls, nested text contrast, certificate collection, local self-contained reviews, object-driven navigation, optional lore and flexible chapter-pair pacing; propagate only approved general principles. |
| `Design/PUZZLE-LOG.md`, Chapter 3 puzzle contracts, measurement standard and discovery inventory | Align actual datasets, instrument resolution versus register increments, prerequisite and reward states, clue IDs, clue locations and optionality. Preserve approved scientific answers. |
| `Design/DEVELOPMENT-MAP.md`, Chapter 3 map and route data, art/audio/animation specifications | Reconcile actual 17-room Museum, both approaches, railway phases and handoff, hotspot registrations and physical layers; distinguish environmental viewpoints from rooms. Verify maps against runtime before declaring them authoritative. |
| Chapter README, roadmap, release handoff, context log, changelog, verification and attribution records | Maintain a consistent current version and status, asset provenance, open limitations and historical release records. |

Audit the story in v0.3.36 and the railway/coastal narrative in v0.3.37. Reconcile the complete document set and the development narrative in v0.3.39, then revise and approve both the player-facing story and faculty-facing account during v0.3.40 acceptance. No additional numbered release is required. A documentation discrepancy alone does not authorize changing locked earlier chapter content or Chapter 4 science.

## Ten focused releases

### v0.3.32 — Wayside register and hidden scientific references

**Scope:** Correct the displacement control in the wayside motion recorder; integrate the existing wayside-reference patch, and finish the two hidden reference leaves.

- Replace the fixed trailing zero in the displacement register with an independently interactive units cylinder. A setting can represent whole centimeters (including nonmultiples of ten) before verification, within the existing authorized range. Retain a separate sign control and visual dividers. Do not enable changes after the reference is confirmed unless the existing reset/replay behavior explicitly allows them. Inspect the step, digit rendering, state normalization, model validator and save/restore together: a CSS-only fix is insufficient if the unit digit is quantized away. Preserve the current measured data (0, 2, 5 s and 20, 60, 120 cm), verified displacement and average-velocity answers, and existing measurement context. A 1 cm setting increment does not make the 10 cm rail divisions more accurate. Avoid fixed zero, clamping that traps digits, direct replacement, and carry/borrow.
- Integrate the optional survey-offset leaf in the closed leather folio and the recorded-interval leaf in the small drawers. Add compact Python/Matplotlib diagrams with correct mathematics and Vale-style handwritten annotations. Use generic symbolic examples, not the wayside answer dataset. Keep both hidden, discoverable independently, nonmandatory, and journaled once. Preserve the separate historical folded note.
- Inspect the table, A/B marker labels, and all active/locked/reopened wayside register states; make only demonstrated layout fixes. Keep review order independent.

**Exit gate:** Click/tap/swipe each magnitude cylinder and sign before solving, including the final digit; demonstrate nonmultiple-of-ten settings persist, correct values pass, incorrect values fail the established scientific validation, no digit is trapped at boundaries, completed state stays readable and locked, and legacy valid checkpoints import. Test both notes before/after solving and via Journal, without either note, both review orders, and five viewport sizes. Reproduce the separate fresh-browser checkpoint timeout if feasible and record a concrete test case for v0.3.39; fix immediately if it is a real progression blocker.

### v0.3.33 — Photographic train controls and departure feedback

**Scope:** Replace the train's departure lever/handle with a registered photorealistic moving component. Audit other railway levers for consistent operation without rewriting the railway model.

- Use brass or aged steel handle, pivot, slot, mounting plate and matched resting/engaged states; separate static panel, rotating handle and foreground occlusion. Use the existing carriage departure interaction and actual interlock as source of truth. Artwork must not be a decorative duplicate of a button. Preserve direct clicking and accessible equivalent control, and make operating direction clear before interaction.
- Apply the same material style selectively to the platform point levers, signal lever and module socket if their current appearance or affordance warrants it. Do not add visible action rows to stationary scenes. Keep Workshop transmission dependency discoverable from existing notes and sketch.

**Exit gate:** Registered lever hit region at all viewport sizes, actual motion and sound aligned with accepted state, held/ready/departed states distinguishable, blocked attempt gives a physical clue, no bypass of drive/timing/route checks, safe return with module, cancel/reopen/replay and reduced motion verified. Inspect actual carriage and platform views before approving assets.

### v0.3.34 — Level-track and acceleration apparatus refinement

**Scope:** P1/P2 and their associated relays, recorder and graphs only.

- Inspect existing turnaround/final stop grip lanes, stationary interval, drum feed, and physical correspondence of rail pointer and recording strip; repair only remaining deficiencies. Maintain the full elapsed time and signed return motion.
- Make finite optical reflector slide/rotate grips, tangent arm and cursor handles visually obvious without revealing their solution. Retain computed beam path, relay connectivity and graph geometry; improve housing/material layers. Enlarge interactive plots/relay board where existing space is wasted; preserve register grouping and high contrast. Check whether an optional post-verification slope exploration is already available before adding one; do not introduce a new required task.

**Exit gate:** P1/P2 actual-control walkthrough, blocked supply/keeper, wrong predictions, correct verification, ticket recovery, movement/clock consistency, model/plot/receipt agreement, drag and tap alternatives, narrow and wide layout checks. No changes to approved datasets.

### v0.3.35 — Vertical drop, synchronization and module finishing

**Scope:** P3/P4 and optional escapement presentation.

- Improve shield, release catch, falling-body layers, contact plane and independent timing displays. Ensure labels and clock events correspond to the model and stated resolution.
- Improve timing cam, shutter, printed timing record and module tray artwork; distinguish the original early trigger from the verified reconstruction through the experiment itself. Confirm all three certificate-slot labels, their light/dark contrast, and explicit Take versus physical module pickup semantics. Check optional escapement's finite winding and stopping feedback; no calibrated-clock claim or additional gate.

**Exit gate:** Independent timing and sign checks, release/catch/guard interlocks, 3 s historical versus 4 s corrected trial, three-ticket seating, module recovery, wrong trials, completed-state contrast, replay, interruption and checkpoint preservation. All graphical and acoustic events use the existing deterministic models.

### v0.3.36 — Museum architecture and scientific folio acceptance

**Scope:** Seventeen primary Museum views, room-to-close-up correspondence, existing clue presentation and Museum narrative continuity.

- Inspect native source detail (not merely exported pixel dimensions), door sightlines, orientation, undercroft convergence, room transitions and actual hotspot overlap. Selectively replace visibly deficient upscaled images or composites; do not regenerate every accepted view. Prioritize dispatch doorway/platform continuity and apparatus anchors. Preserve topology and access constraints.
- Review the 23 Museum evidence items and five Vale leaves for distinct purpose, accurate math, legible ink and margins, no redundant transcript or intermediate popup. Check route-specific undercroft observation against validated predecessor evidence. Retain the open-book handbook and one-close behavior. No new historical claims or mandatory lore.

- Trace the narrative from Arrival Hall and Cartography Tower through both Museum arrivals, archival testimony, current investigations and dispatch. Check each clue against its source, author, date (if established), role and actual discovery condition. Audit the Story Bible and Chapter 3 lore against implemented evidence; eliminate stale draft language and duplicate claims without assigning blame, inventing motives or revealing future core locations. Keep the optional undercroft evidence distinct and the science identical across both routes. Update the development narrative's Museum section in draft form.

**Exit gate:** Story and evidence ledger reconciled against the implemented Museum; no unsupported historical verdict or prerequisite lore. All 17 room/view registrations and their locked/unlocked states, keyboard/cursor/touch directions, no overlapping active targets, both routes, hidden clue discovery, Journal reinspection and accessible reading surface. Confirm physical documents align with backgrounds. Keep source masters/provenance.

### v0.3.37 — Railway geography and coastal visual continuity

**Scope:** Remaining environmental art, cinematic transitions and railway/coastal story continuity, not additional puzzles.

- Replace the provisional low-resolution coastal approach with a native-resolution master. Ensure the reel map's earlier locations and actual railway journey agree in relative order; maintain partial map, archival ambiguity and abrupt stop. Keep Hermes reachable via back direction and Athena/Poseidon inscriptions consistent with Pantheon Walk. Preserve offshore Poseidon composition.
- Improve the morning station if the color-grade lacks plausible mist; use matched architectural geometry. Give the automatic headland shuttle a recognizable, separate railcar view/clock-controlled departure appearance if needed, using the existing once-daily first-light schedule and brief skippable ride. No staff, real waiting, new clock puzzle or extra mandatory stop. Preserve handoff to existing Chapter 4 approach.

- Audit the historical reel, earlier geographical landmarks, actual journey, halt and restoration, the recurring monuments, dispatch purpose and first-light shuttle timetable as one continuous narrative. Distinguish archival events from the player's current railway interruption. Correct stale statements that the chapter ends at dispatch or that the onward route is a staffed path closure. Reconcile the approved coastal reveal sequence against the current Story Bible (including any earlier partial map/reel reveal); do not disclose the later islands, cores or ultimate cause. Verify player-facing notes, objectives and chapter-end log do not reveal undiscovered evidence or claim an explanation beyond what was measured. Update the route map, local lore and narrative draft.

**Exit gate:** Approved railway/coastal continuity and reveal boundaries, with consistent documents and player-facing text. All railway phase views, registered targets, final window/arrival match, both normal-speed travel legs, reel and skip, rear crossing, overnight rest and morning transfer, reduced motion and interruption recovery. Review scene-to-scene continuity with actual rendered game.

### v0.3.38 — Chapter 3 audiovisual acceptance

**Scope:** Scene-based Chapter 3 listening and event timing only; no earlier chapter remix.

- Review the 20 imported recordings and 25-scene mix, including gallery/research room ambience, level-track dwell, gear/escapement/recorder, drop and shutter cues, projector interruption, train travel, wayside woodland and idle locomotive, coastal sound and shuttle transition. Retain quiet defaults and digital peak ceiling. Tune only demonstrated imbalances and transitions, and avoid continuous music at the wayside if existing atmospheric sound suffices.
- Confirm independent sliders, crossfades, loop cancellation, pause/visibility, mute, audio-unlock behavior and no repeated pickup cue after reopen. Test at consistent device volume with headphones and speakers; actual OS gain is not controllable in the browser.

**Exit gate:** Real listening review and reproducible digital peak checks, synchronized state-linked events, no leakage after close/save/load/skip, all audio decodes and attribution verified against source records. If actual listening is unavailable, document it as a lock blocker, not a pass.

### v0.3.39 — Technical regression, checkpoint and repository audit

**Scope:** Release reliability, storage, deployment, performance and housekeeping.

- Resolve the final separate fresh-browser coastal import timeout from v0.3.31 by distinguishing harness/media performance from a runtime/save failure. Verify actual file export/import in clean contexts with real browser storage; normal resume, assignment isolation, both predecessor routes, docked module, wayside partial states, morning shuttle, Chapter 4 carried history, and no accidental Chapter 4 science credit.
- Audit runtime manifests, dynamic asset references, source masters and generation scripts, CSS/JS handlers, historical test outputs, redundant copies and licenses. Keep reproducibility and historical evidence; identify deletions explicitly with dependency checks, not based solely on filenames. Check source archive root, build version, standalone and web ZIP equality/integrity. Inspect the roughly 78 MB standalone for startup/memory/offline problems; optimize only proven issues without degrading accepted art or audio. Reconcile current handoff/roadmap vs historical descriptions.
- Perform a complete documentation-to-runtime audit using the cross-release inventory above. Consolidate the draft revisions of the Story Bible, local lore and `GAME-DEVELOPMENT-NARRATIVE.md`; revise the latter's introduction, baseline, overview, Chapter 3 account, source/test links and educational limitations. Preserve historical plans and prior chapter canon. Check general pacing, interaction and measurement standards against their approved wording; record discrepancies and fix them before the lock candidate.

**Exit gate:** Final automated suite and full-media browser regression on candidate, clean-browser checkpoint import (no unresolved timeout), regression of locked earlier chapters, working build and Pages staging/deployment check where authorized, archive verification, documented deletion and licensing ledger, current design documents and narrative reconciled with the candidate, no unverified scientific changes.

### v0.3.40 — Chapter 3 student and device acceptance; design lock

**Scope:** Actual playability and pedagogical acceptance, not a new feature release.

- Pilot with 3–5 representative students if available, with no instructor-supplied answers. Test laptop/monitor and physical tablet as primary experiences; phone portrait/landscape as supported secondary experiences. Record time spent on productive reasoning, meaningful exploration, mechanical interaction, searching without progress, navigation and recovery. Include wayside completion without external research, notes discovered naturally, and correct interpretation of historical evidence. Check both arrival routes and independent assignment, all four scientific investigations, and optional discoveries without compulsory reading.
- Correct only reproducible high-impact issues, verify the final cumulative build through the coastal transfer, export the Journal, confirm device/offline behavior, review source/art/audio license ledger and consolidate current design documents. Finalize and approve the Story Bible, Chapter 3 lore and `GAME-DEVELOPMENT-NARRATIVE.md`, including actual student feedback and limitations if obtained, the approved chapter reveal boundaries, outstanding historical questions, and the handoff into the frozen Chapter 4 prototype. Confirm the Journal and completion narrative reflect only discoveries actually made and distinguish measured results from historical interpretations. Assess duration against flexible paired Chapter 3–4 policy; Chapter 4 remains frozen, so paired total is provisional until its own acceptance.

**Exit gate:** Instructor acceptance of actual art/audio and device behavior, student evidence supporting self-contained solvability and acceptable pacing, final full-media route and checkpoint tests, approved documentation, narrative continuity, evidence/reveal ledger and license checks. Design lock only after these pass; if participants/devices are unavailable, release a candidate and explicitly defer the lock rather than claiming completion.

### v0.3.41 — Earlier-chapter sound consistency and Unit 1 readiness

**Scope:** Separate post-lock activity for Prologue, Pantheon Walk, Instrument House and Cartography Tower. Do not reopen their scientific or narrative content; do not unlock Chapter 4 development merely by completing this release.

- Apply lessons from Chapter 3's scene-based audio to legacy levels, ambience, mechanical cue timing and crossfades. Preserve saved user settings and existing sound hooks; adjust only verified problems. Review entire available campaign audio and checkpoint continuity through the Chapter 4 approach.
- Confirm Unit 1 readiness documentation and handoff. The final paired Chapter 3/4 time balance will be measured when Chapter 4 is independently approved for development and testing.

**Exit gate:** Earlier-chapter audio and regression checks, consistent quiet mix, actual listening where possible, uninterrupted campaign playback to the Chapter 4 entry, retained history and verified archive. Start only after Chapter 3 is actually locked.

## Release discipline (all stages)

Start from latest cumulative verified source, integrate only that release's scope, review governing `Design/` documents and approved contracts, update affected design/narrative files in the same release, and do not advance a failed acceptance gate merely to keep numbering. Run Node regression/build and targeted actual-control browser tests; use five viewport sizes (1280×720, 1024×768, 820×1180, 390×844, 844×390) or a documented equivalent. Use full media for relevant art/animation and final campaign tests. Inspect screenshots and actual hit geometry, not just rectangular dimensions. Distinguish a historical pass from a new pass and fixture checks from human/device testing. Keep existing schemas and earlier chapters protected; compare changed runtime files to baseline.

Each implemented release delivers a cumulative root-level source ZIP, standalone playable HTML, web ZIP, release handoff, context log and verification report, with a descriptive changelog heading, scoped provenance and explicit limitations/deletions. Keep a current roadmap pointer in the governing handoff and mark historical schedules superseded. Avoid adding unrelated changes to a failed release.

## Audit evidence and limitations

Sources: original `Museum-of-Motion-Chapter-3-design-discovery-revision.zip` (59-minute pre-railway estimate); `MEASUREMENT-STANDARD.md`; v0.3.31 implementation, production roadmap and verification reports; v0.3.32 wayside-reference integration report; current wayside motion recorder screenshot; creator's updated pacing and analog-control requirements. Previous test results are documentary evidence, not newly executed tests. The current screenshot is of a confirmed reference state; it displays a fixed trailing zero but does not prove the precise runtime cause or active-state behavior. Inspect current source in v0.3.32 before changing the control and validator. The latest cumulative source was not accessible for extraction in the audit environment; this file updates the plan, not the repository or code. No new artwork is generated or game mechanics modified by this planning deliverable.

**Documentation revision:** This roadmap now explicitly schedules the story and faculty-facing development narrative audits before lock. The original v0.2.34 governing narrative files and revised Chapter 3 design package were inspected for document roles; current v0.3.31 source files were not available for direct reconciliation. These are planned updates, not claims that the repository documents or runtime have been changed.


### Delivery record: v0.3.32
Integrated the supplied wayside patch and two illustrated Vale leaves; independent whole-centimeter displacement cylinders with preserved validation, optional discovery and journal persistence. Updated governing design, clue inventory, measurement and narrative documents.
244/244 automated tests passed before final version metadata. Browser: 10 local note discovery/layout checks at five viewports, and actual railway walkthrough with 20 layout checks, incorrect 101 cm then correct 100 cm. Both processes printed PASS; wrapper timed out after outputs. Reduced-media harness except wayside scene. Physical devices, full-media campaign and student playtesting not performed.


### Delivery record: v0.3.33
Replaced the passenger-carriage departure handle with a registered photographic brass and wood layer, real interlock-dependent motion and physical held feedback. Reused the handle in the wayside signal; retained the route schematic, socket, checkpoint phases and existing sound hooks. Updated mechanical/art documentation.
245/245 automated tests passed before version metadata; actual railway controls including held departure, commissioning, module recovery, both reviews and onward departure passed, with 20 layout checks. Browser used reduced media and reduced motion. Full normal-motion photographic scene acceptance and physical devices remain pending.


### Delivery record: v0.3.34
Improved carriage stop grips, indexed recording-strip feedback and stationary clock cue; enlarged mirror and trace manipulation handles with scoped compact layout. Preserved all scientific datasets and existing optional secant study. Added independent P1/P2 reference tests and reconciled affected design contracts.
247 automated tests in staged source; actual P1 browser walkthrough at three viewport sizes, including normal-motion stationary interval, and P2 walkthrough with direct drags, wrong and accepted trials, checkpoint, certificates and optional demonstration passed. Phone layouts may scroll vertically by design. Reduced media used in browser harness; physical devices and complete campaign remain unverified.


### Delivery record: v0.3.35
Refined drop release catch, shield and independent clock-channel feedback. Added a state-linked shutter witness at the actual trigger coordinate, tactile cam detent index and module tray details. Preserved all numerical contracts, scientific gates, evidence scope and checkpoint records. Added independent P3/P4 reference tests and updated governing design, lore and development narrative.
249 staged automated tests passed. P3 actual normal-motion walkthrough passed (25 layout checks), including wrong sign, interlocks, independently latched clocks, checkpoint and certificate. P4 and diorama actual UI walkthrough passed (45 layout checks), including all three witness positions, incorrect and correct trials, ticket insertion, physical module recovery, dispatch, checkpoint and normal-speed diorama cancellation. A separate normal-motion photographic departure-handle test passed using the original lever asset and reduced other media. Compared all runtime files against v0.3.31: no non-Museum JS changes or deletions; shared CSS additions are Museum-scoped. Browser checks use reduced media; phone vertical scrolling remains intentional. Physical devices, full-media campaign, subjective art/audio acceptance, student timing, and final fresh-browser coastal import remain pending.


### Delivery record: v0.3.36

Museum direct control, recorder and certificate updates implemented; room/folio and narrative review recorded in `Chapter-03/RELEASE-0336.md` (relative to Design). 249 Node tests; 85 scene/viewport, 350 target and 15 reward checks passed. Native-detail acceptance and physical device testing remain open. Next v0.3.37.


### Delivery record: v0.3.37

Railway direct points, socket and photographic lever; doorway target, torn timetable, corrected reel labels, incremental coastal scene and dawn art implemented. 249 Node tests; 45 scene/viewports, 155 target cases, five controller/notice/reel checks, railway review walkthrough and normal/skip/reduced-motion travel and shuttle tests passed. Native independent coastal master and remaining acceptance checks not complete. See RELEASE-0337.md. Next v0.3.38 audiovisual acceptance.


### v0.3.38 implementation status
Recorder/catch/optical corrections and technical audiovisual pass implemented. 251 automated tests, focused P2 and shuttle walkthroughs, 20/20 real audio decodes and source hash checks passed. Subjective listening, device and license acceptance remain open and must be completed before v0.3.40 design lock. Next v0.3.39. See RELEASE-0338.md.


### v0.3.39 — Technical, repository and narrative acceptance
251 tests, full-media independent Chapter 3 walkthrough and 8 fresh-page checkpoint cases pass; 364 runtime files unchanged. Current narrative, pacing, design inventory and source licensing audit reconciled. See Chapter-03/RELEASE-0339.md and acceptance register. Human, native storage, full predecessor campaign, license and deployment gates remain open.


### v0.3.40 — Museum acceptance candidate
Current implementation and narrative consolidated; no new historical claims or runtime changes. 251 Node tests; 130 scene and 150 apparatus viewport cases; actual prior-route and earlier-chapter browser regressions passed on identical runtime. No student/device/listening or complete rights approval. See RELEASE-0340.md and ACCEPTANCE-REGISTER.md for current acceptance evidence. Design lock deferred; no post-lock audio or Chapter 4 science until approval.

### Delivery record: v0.3.41

Creator approved Chapter 3 for development on 2026-12-14; remaining independent acceptance and distribution evidence is open. Earlier-chapter protected scene mixing, localized machine beds, recorded cue reuse and committed optical detents implemented. 254 automated tests, measured early peak at maximum sliders 0.199999 FS, actual reduced-media earlier campaign through Crown datum, focused optical interaction and Museum real Web Audio regression pass. Full-media Tower survey timed out; full uninterrupted paired-route campaign, human/device and distribution checks remain open. See `../EARLY-AUDIO-341.md`. Chapter 4 remains frozen until separate approval.

### Delivery record — v0.4.00

Chapter 4 foundation complete; map and scientific contracts established as design targets, targeted Harlan wording and compatibility adapter shipped, physical entry separated from resume/load. 258 Node tests and four fresh/prior route cases plus old Hall journal/export browser check passed. No scientific or media changes. Next v0.4.01. See Chapter-04/RELEASE-0400.md. Independent rights/device/listening/deployment/student gates remain open.
