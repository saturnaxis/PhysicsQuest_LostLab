# Shared game mechanics and interaction contracts
Baseline v0.1.75. Detailed examples and accessibility rules remain in [STYLE-GUIDE.md](STYLE-GUIDE.md). This is the game-wide behavioral reference, not an alternate implementation. Source paths are repository-relative.

## Core gameplay
The player explores a first-person fixed viewpoint, inspects objects and documents, makes a scientific prediction or adjusts real controls, commits a trial, observes the response, records a verified result, then moves on. No reflex challenge, quiz-room lock or punitive failure. When a mechanism cannot move, explain the unmet physical prerequisite beside the control and, on explicit blocked activation, in a short dismissible contextual popup. Distinguish calculation errors (inline diagnostic only), correct calculation with missing evidence/item/power (popup and persistent apparatus status), and complete success (mechanical feedback, sound, changed state). Never reveal undiscovered values or exact clue locations, auto-collect evidence, discard settings, or show a popup on passive inspection, render, or repeated input changes. Dialog supports keyboard/Escape, touch, focus return and reduced motion. Apply to current playable Prologue/Chapters 1–2 and as a requirement for future areas; Chapter 4 remains frozen. Wrong settings are recoverable; preserve inputs and evidence. No invented calibration factors or undisclosed constants. The apparatus should be usable without reading the course website or executing code. The course supplies conceptual grounding; essential quantities and operational clues live in-world.

## Visual and mechanical design principles (v0.4.15)
The player's action must be observable before its scientific consequence. All mounted Chapter 4 levers share a preview → completed detent → visible stroke → single validation sequence, including erroneous predictions. A closed/replaced dialog cancels a pending stroke; an interlock cannot be bypassed through the alternate grip. Do not infer motion solely from the disabled or completed state. Click/tap and keyboard activate the same physical control; never commit a partial/cancelled drag. No change to scientific tolerances or progression gates. See the Style Guide's visual integrity gate for artwork-safe document areas, author typography, native equation layout, target bounds, graph-first layouts and the required viewport evidence.

## Spatial mechanics
- Registry `src/js/areas.js` defines stable area/room/view IDs. Chapter 1 uses `houseFloorPlan`, `houseConnections`, `houseDirections`, `houseExits` in `src/js/instrument-house.js` and a matching visited map. Future chapters adopt that principle: each cardinal edge fixed and reciprocal, stair ports aligned, locks gate rather than redirect movement. One viewpoint per meaningful landmark; add intermediate stairs for orientation, not padding. Chapter 4 retains legacy routing until a separate approved redesign. Cursor hotspots map to actual physical exits. Arrow keys and named accessible controls work; no diagonal routes or unexplained one-way shortcuts.
- Explicit scripted exceptions (Vale tunnel collapse, future transit) must have persistent route state, clear evidence and reachable forward clues; never silently change a destination. Replay from Select Chapter resets only that assignment as appropriate, not an unrelated campaign.

## Instruments and tactile affordances
| Mechanic | Reuse | Contract |
|---|---|---|
| Dials, digit cylinders, direct entry | `src/js/ui.js`, `src/style.css` | Units, direction, stated tick and precision, signed values, valid bounds; keyboard and touch alternatives; no hidden tolerance |
| Physical parts, cabinet, wrench, latch | `src/js/hardware.js`, `src/js/tactile.js`, `src/js/house-extension.js`, `src/js/house-discovery.js` | Stable part ID, contact/seat/withdraw, visible jam or success, deterministic accepted state; tools in Field Satchel |
| Loupe | `src/js/loupe.js` | Optional provenance, readable discovery, mouse/touch/keyboard; essential readings never hidden under tiny marks |
| Receipts, trial logs | `src/js/ui.js`, `src/js/instrument-house.js`, `src/js/rooms/lab.js` | Evidence IDs, actual settings and observed data, record once per discovery, distinct trials retained; insert physical record when relevant, no retyping acquired facts unnecessarily |
| Books, plaques, notes | `src/js/arrival.js`, `src/js/station-content.js`, shared `src/assets/paper/` | Legible live text, worn physical surfaces, colored bindings, three distinct local clue roles per investigation: operation, physics, data; separate claims from observations |
| Restoration and route interlock | `src/js/house-extension.js`, `src/js/rooms/` | Set verified flag only after valid trial; drive artwork, sound, locks and receipt from same state. Reopen restored machinery without replaying startup |

## Scientific model
Use pure deterministic functions (examples `src/js/instrument-model.js`, `src/physics.js`), with stable investigation code and scenario version, independently computed fixtures and rejection of nonfinite/invalid inputs. Specify assumptions, coordinate conventions, integer ticks or significant figures and acceptance criteria. Read displayed measurements as model inputs; no false precision, resolution ≠ standard uncertainty. Record units. Tests include negative cases, endpoints, retries, reopened state and conservation/geometry as appropriate. Python or Jupyter verification can extend the assignment after play; not a required game lock.

## Narrative, journal and assignment
Historical evidence is not automatically fact. Player observations, experimental results, historical claims and personal notes retain distinct categories. Clues use stable IDs; no fabrication of discovered records on checkpoint load. Progress is local, portable JSON checkpoint, Markdown journal and chapter-specific CSV where available. Campaign and independent assignment saves remain isolated. Unit 1 restores infrastructure; it cannot award portal cores. Keep route choice separate from scientific competency. Student record export is not secure proof of individual work; instructors can pair it with explanation/reflection. The game does not submit grades or telemetry.

## Presentation and lifecycle
Mobile investigation dialogs adapt width/height, keep critical controls accessible, and retain scrolling only when needed. Reduced motion preserves visible final outcome. Essential feedback is visual/text as well as sound. `src/ambient.js` owns the shared mix: localized ambience and sustained machinery on Ambient, finite cues on Effects, score on Music; default 10/20/5%, source-level gain, smooth fades, one loop per active state, pause/mute/visibility handling, no new persistent audio settings. Inspect existing sound before adding a recording. Use low-volume regional music, not a separate track per puzzle. State-dependent sound and photographic moving layers reinforce causal feedback. Do not put generated values or scientific scale text into artwork.

## Release acceptance
Read [DEVELOPMENT.md](DEVELOPMENT.md) for actual build and testing procedures. Test numerical models, topology, gates and backwards checkpoint parsing; desktop and mobile interaction, keyboard, reduced motion, journal/export, audio lifecycle and offline assets. Verify both independent and campaign routes, old chapters unchanged, clean vs overlay build. Use the chapter puzzle contract to record tests and explicit exceptions. First-play pacing is a flexible chapter-pair budget, including retries; actual timings require student testing.

## v0.2.00 Crown pilot additions

The shared title, route-map and journal interfaces dispatch to `Cartography` (model) and `ctState` (progress). Standalone checkpoint envelope 5 is distinct from the historical versions; embedded campaign v4 carries the optional `tower` record. Pointer movement and keyboard detent controls change the same calibrated instrument state. Rail tail snaps to the first endpoint; the sight grip can be dragged and the angle/length set at displayed resolution. Successful datum clamp records one verified A receipt, retains settings, and gates S43; the North Landing is a pilot boundary, not chapter completion.

### v0.2.01 datum controls
Reference cycle applies a passive cardinal basis rotation to relative angles. World-fixed rail directions and canonical evidence remain unchanged. The blue rail supports live pointer movement and snap seating; the two sight dials reuse bindDialPointer, fine step controls and keyboard detent fallback. Discovered local documents may be reopened inline. Verified datum allows reference comparison but prohibits apparatus changes.


## v0.2.02 — Three-digit sight registers

The Crown sight registers use three independent combination-lock digit cylinders and a movable decimal point. Tap to advance, swipe vertically to increment/decrement, or use the up/down arrow keys. Decimal placement cycles through X.XX, XX.X and XXX; leading zeros are intermediate settings, not additional significant figures. The two final readings use three significant digits (length 10.0 m; azimuth 53.1°, 323°, 233° or 143° in the four cardinal frames). The apparatus explicitly rejects out-of-range registers. Direct sight manipulation updates the same registers. Verification accepts the correctly rounded reading for the chosen frame and retains compatibility with legacy tenth-degree settings; on sealing, the arm seats at the canonical recorded direction (53.1° from east) and later coordinate changes display three significant digits without changing the canonical record. This preserves existing checkpoints and all later survey inputs. The historical component record remains unchanged. No new artwork or Survey Floor gameplay is included.

## v0.2.03 — Crown usability refinement

The existing `joined` state now serves as the Rail II latch. `seatRail` seats the tail on Rail I’s tip and is idempotent; `releaseRail` preserves the current physical tail coordinates while allowing drag. `cycleRail` changes the chosen direction by 90° and preserves the locked head-to-tail relation. Legacy joined checkpoints open latched; no schema change. The board and buttons share state, and the reference toggle preserves world-space geometry.

## v0.2.04 — Crown workspace refinement

The Crown sight registers retain the same independent digit and decimal controls. This release changes their presentation and graph range only. The receipt spans both workspace columns; the frame button still updates the verified readout. Saved rail coordinates are preserved on opening and a free rail can be repositioned inside the new visible bounds.


## v0.2.05 — bearing scope and signed carriage

`Cartography.bearingSource`, `bearingResult`, `sightTrial`, `bearingTrial`, and `bearingSettingsValid` implement the deterministic P2 measurement. The scope rotates from pointer input or 0.1° combination cylinders, with a small near-fiducial snap. A separate sight latch captures azimuth before the carriage can verify. Three component registers retain fixed decimals and independent sign toggles; the plan and elevation drawings respond to values. On verification, record `ct-bearing-v1` once and release S32. Envelope 5 and campaign envelope 4 are preserved; `Cartography.upgrade()` initializes missing optional bearing state and extends `done` to two flags; `validate()` rejects unverified lower-floor access and invented verified results. Prior notes, entries and room are preserved. P1 remains unchanged.


### Evidence gate / optical relay pattern

Model an evidence gate as distinct state from the main investigation. Use deterministic pure functions for actuator positions, transfer condition and latch; rendering and accessibility state must reflect the same model. Failed activation returns local feedback without corrupting settings. Successful activation is idempotent, persists across checkpoint import and room transitions, and unlocks actual evidence. A manually activated lever should remain separate from power alignment so the player observes cause and effect. Keep data disclosure and main acceptance gates consistent. Do not count a supporting interaction as a principal scientific investigation. Provide accessible button/digit controls and immediate feedback. Test every discrete actuator combination, blocked lever, successful activation, reopening and older-checkpoint defaults. Chapter 2 implements this with `relayInitial`, `reflected`, `relayPowered`, `turnMirror`, `openRelay`, `relayValid` and the optional `relay` state in `Cartography`; old Crown saves initialize it closed. Opening the shutter permanently exposes the two Survey B scales within that expedition and is required for carriage verification. The mirror orientations are frozen once the shutter is opened; a subsequent puzzle may choose a different latch policy if mechanically justified.


## Relay variants (v0.2.06)

`src/js/relay-model.js` contains deterministic, independent geometry and circuit-routing functions. The active Survey Floor optical relay uses three finite reflectors, each translating on a five-detent guide and rotating through four detents. `trace` returns actual beam points, hit order and receiver state; both direct pointer manipulation and step controls update the same pose. Use pointer capture and SVG coordinate transforms, `touch-action:none` only on the interactive bench, and commit/persist on pointer release. The shutter remains an explicit separate actuator. Checkpoint migration preserves previously opened v0.2.05 shutters by representing them with the verified new geometry.

The reusable `circuitTrace` reference uses three SPDT routing selectors: the correct throw of each joins the next stage; incorrect throws end at insulated posts. It is a connectivity model for an ideal low-voltage supply, not an Ohm's-law simulation. Exactly one of eight combinations reaches the receiver. Use a unique route, visible return and explicit actuator feedback; never treat several parallel alternative routes as equivalent successes in a routing puzzle. A circuit is not added to any existing tower room in this release. That original three-selector model is retained as a reference. The current standalone faculty/developer example is the exploratory four-selector board described below.

### Exploratory circuit board refinement (after v0.2.06; prototype only)

Use `Prototypes/circuit-relay.html` and `Prototypes/circuit-board-model.cjs` for the revised reference. Four unlabelled, directly operable selector assemblies are arranged around a serpentine board rather than in a labelled top row. Each throw has a wired contact block and an outgoing conductor rejoining its stage; a failed branch contains an internal open contact, not a short across the power supply. Both alternatives look equally plausible from outside. Inspect individual housings to observe the intact copper bridge or fracture; do not reveal correct switch positions, a step-by-step sequence, or a glowing partial path. The actual circuit has an explicit source, load and return. The deterministic graph checks connectivity from the positive terminal through the receiver to the negative terminal, rather than matching a secret code. Exactly one of 16 switch combinations completes this circuit. The receiver responds immediately, but the separate latch must be operated to reveal the evidence. Lock the selectors after activation. Start in a mixed configuration rather than the complement of the solution. The portrait rendering rearranges the same topology into a vertical serpentine board; spatial descriptions in accessible names identify physical controls without revealing answers. This prototype has no expedition state or checkpoint persistence; a future game integration must use the existing persistent latch architecture.

## v0.2.07 — Maze relay and trace transfer

The circuit maze uses `CircuitMaze.layout`, `initial`, `trace`, `valid`, `toggle`, and `latch` in `src/js/circuit-maze-model.js`. The runtime fixture is stripped of authoring answers. BFS follows fixed conductors and only the selected throw at each switch; open contacts are visual-only. The load and perimeter return are fixed intact components. The layout has 25 × 25 coordinates and five dispersed switches. The sole load-reaching configuration is independently checked with all 32 possibilities. Contact close-ups reveal actual continuity. A test pulse denotes reachable conductors, not current in an open circuit. `draftRelay` state remains editable until a successful separate latch action; reading the exposed C record and independent H record each creates a stable journal record.

`Cartography.draftTail`, `draftSeat`, `draftRelease` and `draftTrial` model three fixed-vector strips and signed hundredth-meter resultant settings. Drag tails, snap or seat with accessible alternatives; a seated strip tracks the preceding tip. Require all three strips, earned C and H and correct signed result before `traverseVerified`. Earlier checkpoints gain default P3 fields without fabricated evidence. The S21 gate and floor navigation retain fixed directions. Circuit maze is a supporting gate, not an additional graded calculation.

## v0.2.08 — dataset-aware linked investigations

Refine Survey Floor navigation and bearing workspace: North Landing forward enters Meridian Hall, back returns to S43; compact scope/carriage and full-width receipt; plan-view displacement plate and handbook clarify the distinction from x alone. New expeditions use 130° integer azimuth, 5.20 m plan magnitude and −1.50 m elevation; B = (−3.34, +3.98, −1.50) m. C becomes (+9.34, −6.98, +1.50) m, preserving R = (+12, +5, 0) m and amended H = (+5, +12, 0) m. Existing untagged checkpoints retain the original dataset and original 0.1° scale; no mixing of survey versions. Preserve the Crown, circuit and optical relay mechanics, fixed room adjacency and Chapter 1/4 models. Ground Floor comparator deferred to v0.2.09.


## v0.2.09 — reciprocal movement

A forward route must advance across at least the first two rooms after a stair; Back reverses it. Ordinary neighboring views on a fixed-facing floor use opposite ports. Use design-coordinate checks and sequential interaction tests, not only reachability.

## v0.2.10 — order-independent vector chains

The optional `draft.order` array stores the seated strip IDs as a unique permutation prefix. `draftSeat`, `draftRelease`, `draftTail`, `draftEndpoint` and `draftReorder` derive the geometry from that sequence. Only the next free strip joins the current endpoint; releasing one frees its descendants without moving their tails. Legacy fixed-order saves retain the contiguous A/B/C prefix; isolated old seats become free at the same positions. Verified old ABC saves migrate intact. After verification a rearrangement button cycles all six complete permutations, preserving the receipt and unlocked S21 gate. The red resultant grip updates signed x and y predictions and cylinders, with a separate z setting. The ledger shows the signed terms in chosen order and player predictions, not their target values.


### v0.2.11 — drafting input reliability

Drafting resultant capture is released on completion, cancellation or capture loss. Cylinder edits and verification commit all visible signed values and stop an active drag. Rejection feedback is marked stale on changes. The exact 0.01 m model, order permutations and persistent seal are unchanged.

## v0.2.12 — Ordered products and route commit

Ground comparator is `src/js/ground.js`, using the shared deterministic `Cartography.comparisonFor`/`productsTrial` model. Direct manipulation provides approximate settings, independent cylinders provide precision, and verification commits displayed settings. Signed normal is independent of area magnitude. The seal persists; the reverse demonstration is presentation-only. The overland boundary uses an idempotent explicit commit and a completion logbook; both common and route-specific evidence are saved. Legacy progress extends with four completion flags and a null departure. The alternate service hatch remains locked.

## v0.2.13 — reusable certificate chain

`src/js/tickets.js` supplies `LabTickets.matches`, `insert` and `slotMarkup`. A verified typed certificate can be inserted into its matching reader; the record remains available to later readers and to the journal. `Cartography.reduction` stores independent arm latches/tails, p/q/θ/area/normal, stage seals and three insertion flags. `reductionTicket`, `reductionLoad`, `reductionTrial`, `reductionFor` derive or validate the chain. P4a issues P, P4b requires P and issues Θ, P4c requires both. All use the prior verified R/H data. Stages never overwrite another arm; drag and cylinder controls commit the same model. Legacy completed P4 state recovers tickets from the already-verified comparison and marks them as recovered, without inventing trials. Incomplete old combined-comparator entries remain historical but the new apparatus must be completed. Chapter completion flags remain four. The standalone UI separates carried objects from tickets, and a matching-slot click physically seats a copy. Future chapters should use uniquely scoped ticket types and persist source evidence and insertion separately.

## v0.2.14 — optional route persistence

A service key and independent record enable the optional route after common comparison. Route-specific flags and evidence IDs are validated with room access, collapse, register and departure. Collapse is an idempotent one-way change; Back/Left remains a blocked port, not a reassigned destination. Key remains a carried object; shaft certificate is a ticket. Both exits commit different future Chapter 3 entries while retaining evidence. Four common investigation flags remain unchanged. Use separate signed register ticks and exact calculations; display final results to three significant figures.

## v0.2.14-hotfix.1 — Key and route-choice interaction

The existing `serviceKeyArtwork` is the actual `takeServiceKey` click/tap target in the Field Locker. `valeKey` and its one observation persist, and the object appears in the satchel. No memorandum prerequisite for physical collection; the note remains optional evidence. `Cartography.serviceHatchStatus` distinguishes missing key, incomplete comparison, prior departure, ready lock and open lock. The inspectable lock is not disabled. `reconsiderOverland` is an explicit confirmed action at CT-1D only before Chapter 3; it converts the former active departure milestone into historical `ct-departure-reconsidered-v1`, clears only the active departure flag, and retains all survey results, tickets and the former route record. The player must still use the key and the scientific interlock. Collapse and underground departure remain irreversible.

## v0.2.15 — Shared rotary/register controls

The service shaft provides a reusable design for coarse signed rotary input: 24 m per revolution, 0.5 m detents, 0.01 m precise cylinders, clickable minus/plus halves, arrow and Shift-arrow keyboard access. Pointer capture is released on cancellation or lost capture. Signed values remain bounded to ±99.99 m. Needle, numeric readout, exact register and saved prediction all use the same state. A seal is still required; no automatic solution or changed tolerances.

### v0.2.16 — principal artwork and readability

Room artwork may be switched by existing gate/receipt states without altering any route or puzzle logic. Register physical prop and cardinal-door bounds on the new plate; verify actual pointer target centers on multiple viewport sizes. Refresh just scene images/indicator overlays after a dialog closes rather than rebuilding live controls during dragging. The hand-lettered notes use a larger visual scale independent of equations, preserving all editable text.

## v0.2.17 discovery standard
A room hotspot identifies its furniture or physical apparatus, not a hidden document. Inspect furniture to show a cabinet/shelf/drawer close-up; select the actual volume or folded paper to read it. Record the clue only when opened. Inspection is reversible and does not add a new gate; authentic instrument plates and measurements remain directly inspectable. Collectible keys are clicked directly inside their drawers. Keep at least three local operation/physics/data clues per investigation and make essential data reachable after irreversible changes.

## v0.2.18 interaction affordances and clue forms
Keep pointers differentiated by intent: apparatus (hand), drawer (open-drawer glyph), book storage (open-book glyph), object inspection (magnifier), travel (direction arrow). In a storage close-up use the actual artifact as the accessible control. Folded letters, torn scraps, filed slips and protruding volumes are fixed authored variants, not randomized inventory. Non-evidence scenery does not have a clue action. Existing read/receipt/collection logic is unchanged.

## Early-campaign consistency (v0.2.19)
Use shared photographic physical-storage discovery when the scene depicts an appropriate drawer or bookshelf. Reading, not opening furniture, commits evidence. Existing keys, tool and gate state remain authoritative. Archive copies of fitting/timing/service records are generated from verified Chapter 1 data without consuming originals. Optional tower loupe observations have stable room-scoped IDs and never gate progress. Preserve Chapter 4 until Chapter 3 is complete.

### Small mechanisms supporting discovery (0.2.24–0.2.26)
Use meaningful physical interlocks (file index/keeper/valve) to reveal evidence, not arbitrary combination locks. State survives opening and closing, save/load and replay without duplicate journal evidence. A valid document is earned only when the player opens or reads it. New required interlocks must replace an existing action rather than introduce unrelated extra assignments; optional mechanisms may add insight without making main-route completion dependent on them. For a previously earned record, migrate the mechanism into its released state. Keep estimated additional required time low; confirm by human pilot.

## Direct manipulation and visible mechanical state (0.2.29)
Physical apparatus is the primary interface: drag slides and bolts along their travel, rotate knobs and rings around fixed pivots, pull handles/levers, and place physical tickets in readers. Keep a keyboard/tap alternative and precise digit cylinders, all routed through the same validated action. Use pointer capture, recoverable detents, realistic limits, cancellation and suppression of the post-drag click. A preview never awards a receipt or clue. Mechanical states must visibly differ independently of text or color; after release expose the actual artifact rather than a generic drawer. Preserve states on revisit and checkpoint restore; failed attempts remain recoverable and use contextual prerequisite feedback. Do not add a motor-skill gate, a redundant step or a new academic requirement merely to animate a mechanism. Apply to Prologue/Chapter 1 and future chapters; Chapter 4 remains frozen until Chapter 3 complete.

## Clue distinctiveness — v0.2.34 (binding for future chapters)
Each interactive clue should have a distinct purpose: new physics, numerical data, local operating instructions, meaningful discovery/reward, new narrative evidence, independent corroboration, or an essential backup beyond an irreversible route boundary. Do not paraphrase a clue merely to meet a quota. The three local clue roles (operation, physics, data) apply to investigations, not every corridor or room; one document may cover more than one role if readily discoverable. Leave redundant props as noninteractive scenery. Retain local instrument conventions, meaningful experiment feedback, verified tickets, and independently authored evidence even if they reinforce related concepts. A one-way event must not strand the player without information needed to complete the route. Journal records and legacy discoveries remain intact; no automatic discovery of optional lore. Review a room-by-room evidence inventory before chapter lock.

## v0.3.00 — prospective Museum instrument rules

Adopt [measurement fidelity](Chapter-03/MEASUREMENT-STANDARD.md) for Chapter 3 and later: instrument context sets precision; retain exact intermediate results, round once and compare register ticks exactly. No artificial guard-digit requirement. Reuse supporting relay concepts with independent chapter state. Retain the [counterweight platform pattern](Chapter-03/SUPPORTING-PUZZLES.md#future-reusable-pattern--counterweight-platform-deferred) for a later suitable force/torque or environmental investigation; it is not implemented in the Museum.

## v0.3.09 — independent recorder recovery
MO-S1 demonstrates optical transfer separately from a mechanical keeper, cover and crank. MO-P2 exposes current observations only after actual release and paper withdrawal. Exact detents, separate verification and physical certificate; optional certified graph study never mutates accepted state. See Chapter-03/P2-IMPLEMENTATION.md.

### Discovery-oriented feedback (pending next release)
On blocked or incorrect attempts, report the local physical blockage or scientific relationship as a hint. Do not prescribe the next room, exact numerical setting or corrective sequence. Keep physical control labels and measured outcomes explicit, and place procedures and conventions in discoverable evidence. Never silently ignore a blocked attempt. The safe return action may explicitly describe retrieval of a docked module.


### Player-facing terminology
Use concrete names for physical actions and observed states (e.g., Check track alignment, Insert timing module, Engage departure mechanism). Do not surface implementation terms, internal IDs, version plans, placeholders, or test terminology in story-facing UI. Technical scientific terms and authentic operating plates remain appropriate. Distinguish control labels from hints: label what a control does, report observable consequences, and reserve the reasoning and solution for discovery. Journal and map labels must use in-world names.

## Earlier chapter consistency review (v0.3.20)
Physical interlock feedback must not prescribe the next room or exact solution. Retain optional graduated journal hints, scientific references and clear physical control names; preserve the content locks and checkpoint contracts. See `EARLY-CONSISTENCY-AUDIT-320.md`.

## Remote mechanical dependencies (v0.3.21)
An out-of-room prerequisite must be discoverable through an existing physical connection or documentary clue, not just a generic held lamp. Describe the equipment and its relationship to the local machine; do not reveal the actuator setting or solution sequence. Preserve interlocks, and verify the blocked state, return path, recovery of carried objects, and success after the player independently restores the remote machine. The Museum dispatch document and Workshop shaft are the reference example.

## Scene-based sound standard (v0.3.23)

Chapter 3 audio is an isolated scene mixer with all three independently saved channels (10/20/5 defaults), per-scene relative gain and filtering, crossfades, state-linked mechanical cues and cinematic scores. A soft-knee digital output cap of about 0.20 FS replaces unavailable OS volume reference; no calibrated SPL claim. Recorded cues must reinforce observable physical behavior without revealing answers. Audio is never a required scientific signal. Finish Chapter 3 before back-propagating the sound design to Prologue and Chapters 1–2; Chapter 4 remains frozen. See `Chapter-03/AUDIO-MIX-323.md`.

### Document interaction and physical progression (v0.3.26)
One inspection opens one document. Reinspection is allowed; no duplicate visible transcript or prerequisite-free storage dialog. The same evidence ID is retained in the journal and exported data. Contextual return to an active instrument is allowed. A signed log can release a physical exit but is not itself the exit.


## v0.3.27 — Mechanical Motion and Escapement
Cumulative v0.3.26. See `Design/Chapter-03/MECHANICAL-327.md`, `ART-327-PROVENANCE.json` and `FOCUSED-PRODUCTION-ROADMAP.md` (Chapter-03). Optional illustrative escapement has finite winding, pendulum and alternating pallets, with sound at release. Four carriage wheel sets track analytic displacement; rolling audio pauses at dwell. Coupling, drum, module, track points and signal lever are state-linked; visual-only animations never change scientific results or require extra gates. Native coastal station and matching final train-window view replace a low-resolution crop. Remaining wayside, coastal approach and close-up visual quality remain open; v0.3.28 acceptance and repository housekeeping, then v0.3.29 prior-chapter audio audit after Chapter 3 lock. Chapter 4 frozen; Unity excluded.

### Bounded controls and observable states (v0.3.29)
A bounded digit tumbler skips illegal combinations within the selected place without carry. If no alternative detent exists, report the physical stop rather than silently ignoring input. Keep accepted values, precision, signed components and scientific models unchanged. Completed/disabled controls retain readable values. Display held-gate feedback in the actual scene, not only in assistive text. Contextual note inspection returns once to its parent apparatus. Wayside ambience is woodland with distant locomotive idle and no musical score; duck local ambience during instrument operation, preserving independent user volume settings.

## v0.3.30 — Object-driven railway and coastal handoff

Stationary railway travel uses scene targets and directional cursors; the moving train retains Skip. Inspect the monument in the scene, show the Pantheon stone inscription alone. Rear crossing is optional and reversible. Poseidon stands at the coastal station. Evening footpath closure, sheltered bench and a short morning fade establish elapsed time and mist before entry to the existing Chapter 4 house. Campaign evidence, certificates and timing module remain accessible without completing any Chapter 4 investigation. See `Chapter-03/COASTAL-330.md`. Chapter 3 not locked; Chapter 4 science frozen. Next v0.3.31 acceptance and housekeeping, v0.3.32 previous-chapter audio.

### Scheduled coastal connection (v0.3.31)
The unattended shuttle departs once daily at first light. Inspect its timetable and rest on the sheltered bench to advance narrative time. The morning forward target boards the automatic shuttle; a short skippable ride reaches the existing Chapter 4 entrance. No real-world timer or extra scientific gate. The existing phase identifiers remain compatible. Printed certificates have separate Take buttons, preserving collection/seating contracts.

### Self-contained review investigations (v0.3.32 integration)
A cumulative review may ask the player to recall earlier concepts, but all essential operating knowledge, equations, scales, and measured observations must also be recoverable within its current accessible area. Conceal optional scientific references in plausible objects rather than display a solution or a help menu. References must never auto-fill an instrument or become a progression gate; the original scientific verification remains required.


### v0.3.32 — Wayside register and references

The wayside displacement register has three independent magnitude cylinders at 1 cm increments, within ±900 cm. Preserve rail division 10 cm; no carry/borrow or direct replacement. Both hidden scientific references are optional.


### v0.3.33 — Photographic railway mechanisms
Departure handle swings from −23° to +23° only when the actual railway interlock permits departure. Held handle moves a small amount and reports physical feedback; no state change. Reduced motion commits immediately. Signal handle reuses the same photographic layer.


### v0.3.35 — Drop and synchronization presentation
Drop release latch and shutter witness are state-linked presentation only. No new interactions or gates; old controls, ticket verification and existing save states remain canonical.


## v0.3.36 — Museum interaction and narrative review

The four carriage supply selectors are direct apparatus controls with the existing isolator gate; keyboard activation must match touch and mouse. Certificate collection is a clearly named primary action; do not change the physical module or ticket dependencies.


## v0.3.37 — Railway and coastal continuity

Railway points are directly operated on their brass junctions, with equivalent Enter/Space activation. The indicator checks the selected path; the clickable timing socket inserts or withdraws the same module; the photographic lever engages the existing interlock. No redundant button bank, new prerequisite or new scientific answer. Wayside disembarkation is registered to the visible cottage doorway through the lower carriage pane. Weathered notes must preserve critical information despite cosmetic damage.


## v0.3.38 — Recorder and audiovisual refinement

The physical brass incline catch at the zero datum accepts the same guarded seat/release actions as its accessible buttons. It swings clear during a run. The recorder feeds the actual four sampled positions; the covered velocity remains an independent comparator prediction. Optical pointer movement is silent unless the gesture commits a changed detent.

### v0.3.39 — Pacing and acceptance policy
The Chapter 3–4 planning allocation is approximately 70–80 and 40–50 minutes respectively, not a measured outcome or an enforced limit. Distinguish productive reasoning/exploration from operational friction. Preserve exact science, independent analog cylinders, local discovery and frozen earlier chapters. A chapter is not design-locked by numbering alone; record actual student, device, audiovisual and license acceptance and any unresolved gates.

### v0.3.41 — Mechanical audio

Committed changes, not raw pointer samples, trigger optical detents. Earlier rooms use state-linked machinery and bounded local cues, with independent ambience/effects/music preferences and quiet output protection. Audio does not change any prerequisites, correct answers, progress or checkpoint values. Muting or failed decoding must not prevent play.

### v0.4.00 — Physical entry versus resume
A physical Museum shuttle arrival begins at the coastal approach even if Chapter 4 already has progress. Preserve seed, completed investigations, evidence, visits, notes and receipts; clear only current route history/location. Title Resume and checkpoint load retain the saved view; direct assignment retains its own slot. Historical visits are not current doorway permission. The station still requires crossing its threshold. No scientific credit on arrival.

### v0.4.03 implementation note

Chapter 4 v0.4.01–03: reciprocal approach, roof stair, launcher passage and rear-stair connections; typed timer/speed receipts transfer to matching slots via direct click or drag, without duplicated originals. Optional launcher ledger confers no completion credit; only a verified descending receiver hit opens the rear passage.

### v0.4.04 — Instrument interaction and registration

An independent cylinder is not a bounded number stepper: permit all its intermediate digits, with no carry/borrow. Bounded survey/bench/launcher settings commit only when valid; out-of-range drafts remain visible but do not change committed model state, and the test actuator is disabled. Return to a legal combination to re-enable the mechanism. A rebuilt room restores the last valid saved setting. Existing precision and acceptance contracts unchanged.

### v0.4.05 — Station UX consistency

A single physical prop may reveal multiple independent evidence IDs. A visible object must justify each object hotspot; a nine-point hit pass alone does not prove artwork correspondence. In-scene directional movement preserves the existing reciprocal routes and saves. Backward navigation is held during active physical trials; Close remains available where safe. Coastal audio uses the protected summed mixer, continuous score and state/view-specific beds with bounded cues.


### v0.4.06 — Eastward crossing

Backward navigation is always centred at bottom of the scene, not at left/right corners. One-way endpoint has no false return path.


### v0.4.08 — Production and travel polish

Ferry travel commits a verified result once, whether animation runs, is skipped or reduced-motion is selected. Returning to title before completion does not grant credit. Actual physical crossing is distinct from trial clock and decorative scenic movement.

### Stable apparatus and document navigation (v0.4.17)
Keep the graph row and combined input/lever/result/receipt row reserved through all instrument trial and ticket states. Keep the complete bound-book image visible, using the roof log as reference. No control migration, duplicate visible page-range footer or receipt-driven resizing. Folio page turns are presentation only; existing receiver gate and evidence IDs remain unchanged.

### v0.4.18 — Physical archival records

Bound props open in the shared book reader. The outgoing transmission and duty ledger are single archival entries with no page-turn controls; retain loose working copies, letters and relay/dispatch slips as paper. Preserve original attribution, evidence and loupe behavior.

### Verified ferry transport (v0.4.19)

The island is the Chapter 4 endpoint, not a one-way trap. Verified ferry service needs no repeated calculation or credit. Westbound return lands at the station dock; reboarding the helm permits eastbound transit. Skip and reduced motion are identical at arrival, and interruption leaves the origin checkpoint unchanged. Do not alter the original trial, other awards, notes or evidence.

### Scene-owned trials and unobtrusive travel (v0.4.20)

Invalidate any unfinished launch or ferry trial when leaving its scene or investigation. Only the originating live scene may commit a result. The ferry animation shows direction and Skip only; the science model, recorded time and certified return service remain unchanged.

### Unit 1 checkpoint continuity (v0.4.21)

New campaign and confirmed earlier campaign checkpoint replacement invalidate superseded continuation saves, including in-memory mirrors. Do not merge later milestones into earlier snapshots. Joined coastal checkpoints retain their Museum predecessor; assignment and linked Museum saves remain isolated. Ordinary island return is not a checkpoint replacement and must not clear investigation progress.

## Touch discovery and optical tools (v0.4.22)
The satchel and compatible inspection both toggle the same loupe state. A contextual control must be available even when the tool is put away. Touch scanning uses pointer capture, an upward offset during dragging and exact tap placement; cancelling a gesture cancels its pending observation. Preserve optional evidence IDs, discovery gates and journal deduplication. Find objects is optional, uses the existing highlight preference and does not change progression.

### Phone apparatus (v0.4.23)
Shared digit cylinders register one signed detent per 18px swipe at release, or advance by tap. On a touch display the outlined cylinder is the target of the header −/+ controls. Custom chapter reels retain their existing swipe/keyboard validation. Locked or detached controls reject the alternative; no change to precision or saves.

### Phone discovery and reading (v0.4.24)
The Find objects toggle reveals the optional Object list of current actionable scene hotspots. The list performs the original target action; no route or evidence bypass. All ten equipped loupe surfaces offer an explicit examination action using the existing record/deduplication path. Prologue single-leaf pagination retains original evidence IDs.
