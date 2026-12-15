# Master puzzle log — course alignment and implementation status
Developer/instructor only. Stable catalog IDs here are documentation identifiers, not runtime IDs. Details and numerical fixtures live in local chapter contracts; do not use these entries as student solutions. Status: **shipped** (runtime; v0.1.75 Chapter 1 and v0.2.00 Crown pilot), **prototype** (existing standalone Chapter 4), **designed** (not runtime), **concept**, **reserved**. Test status is inherited from baseline verification unless explicitly recorded; no new student learning data.

| ID | Chapter / location | Student action and physical concept | State / evidence | Status / detailed source |
|---|---|---|---|---|
| A0 | Arrival Hall | Recover service key, correct reserve transfer and release latch; inspect circuit and identify load | Door opens, local evidence; prologue not graded E&M | Shipped; `src/js/arrival.js` |
| 1A | Clock Hall | Inspect reference clock and exposed shaft; recognize units on later readings (no standalone SI selector) | Reference preparation | Shipped; `instrument-house.js` |
| 1B | Fitting Workshop | Read caliper, convert cm to mm, select and seat collar with specified clearance | Verified fit receipt, repaired clock | Shipped; `HousePhysics.fit` |
| 1C | Timing Workshop | Derive interval N/f from pulse count and gate time, predict and test divider; order-of-magnitude estimation is an optional instructional extension | Timing receipt | Shipped; `HousePhysics.time` |
| 1D | Certification Office | Compare reference instrument uncertainties, seat checks and receipts, operate press | Certified generator access | Shipped; `HousePhysics.referenceTrial`, house certify |
| 1E | Reference Archive | Dimensional analysis of pendulum time; inspect L/g, optional uncertainty propagation in reference case | Concept/evidence; optional extensions | Shipped; house archive/reference case |
| 1F | Generator | Convert 1.20 cm across flats, choose tool and tighten captive screw before drive | Restored generator | Shipped; `house-extension.js` |
| 1G | Roof / tram | Select route, gate, brake, traction in valid order | Dispatch and Chapter 1 boundary | Shipped; `house-extension.js` |
| 1O | Side rooms / loupe | Cabinet keepers, dispatch tag, signal trace, grille and optional magnification | Historical provenance, not required | Shipped; `house-discovery.js`, `loupe.js` |
| 2A | Crown | Set datum and graphical resultant | A, unlock stair | Shipped in v0.2.00; [P1](Chapter-02/PUZZLE-CONTRACTS.md) |
| 2B | Survey | Resolve signed components from range/bearing/elevation | B, verify carriage | Shipped v0.2.05; [P2](Chapter-02/PUZZLE-CONTRACTS.md) |
| 2C | Drafting | Combine A/B/C, compare original R and revised H | Traverse receipt | Shipped v0.2.07; P3 |
| 2D | Ground | Dot/cross, projection, orientation comparison | Common comparison certified; overland gate unlocked (tunnel planned) | Implemented v0.2.12; P4 |
| 2E | Vale tunnel | Reconstruct separate signed traverse to intact shaft | Vault copy, collapse, escape, optional route | Designed; P5 |
| 3A | Museum | Compare level/incline motion, predict trigger time using position/time data | Timing module concept | Concept; not a fixed puzzle |
| 4A | Survey Office | Relative coordinates and receiver alignment | Receiver beacon | Prototype; `surveyAlignment` |
| 4B | Test Lab | Horizontal test flight time, range/time speed, transfer both receipts | Verified lab report | Prototype; `horizontalTest`, `speedTest` |
| 4C | Launcher | Predict target flight and set projectile speed; observe descending receiver intersection | Delivered capsule; trajectory CSV | Prototype; `requiredSpeed`, `projectile` |
| 4D | Ferry | Relative velocity and heading with current; cross safely | Ferry success, station log | Prototype; `helmCrossing` |
| 4O | Roof | Optional 3D buoy displacement/range and circular-motion period | Optional readings | Prototype; `roofRange`, `roofRotor` |
| 5–14 | Reserved | Course analysis and puzzle design pending | No data yet | Reserved |

Chapter detail: [01](Chapter-01/PUZZLE-LOG.md), [02](Chapter-02/PUZZLE-CONTRACTS.md), [03](Chapter-03/README.md), [04](Chapter-04/PUZZLE-LOG.md). Keep records of failed approaches as engineering notes, not required tasks. New entry fields: ID, chapter and room, course section/source, observable player action, given quantities and model, precision/acceptance, local evidence, response and gate, optional or required, scenario version, accessibility, tests, measured playtime, status and last release. Update at each milestone; after chapter release add an accessible faculty explanation to the narrative.

**2A refinement (v0.2.01):** same vector objective and verified record; four equivalent coordinate frames, live tail manipulation, precision dials, Vale’s independent example and discovery plate/manual. P2–P5 remain planned.


## v0.2.02 — Three-digit sight registers

The Crown sight registers use three independent combination-lock digit cylinders and a movable decimal point. Tap to advance, swipe vertically to increment/decrement, or use the up/down arrow keys. Decimal placement cycles through X.XX, XX.X and XXX; leading zeros are intermediate settings, not additional significant figures. The two final readings use three significant digits (length 10.0 m; azimuth 53.1°, 323°, 233° or 143° in the four cardinal frames). The apparatus explicitly rejects out-of-range registers. Direct sight manipulation updates the same registers. Verification accepts the correctly rounded reading for the chosen frame and retains compatibility with legacy tenth-degree settings; on sealing, the arm seats at the canonical recorded direction (53.1° from east) and later coordinate changes display three significant digits without changing the canonical record. This preserves existing checkpoints and all later survey inputs. The historical component record remains unchanged. No new artwork or Survey Floor gameplay is included.

## v0.2.03 — Crown usability refinement

P1 Crown usability refinement: same canonical A=(6,8,0) m, 14 m path, 10 m displacement; the actual graph displays ±15 m with one-meter squares. Direction buttons, explicit seating/release and discovery-only records replace dropdowns and automatic clues. No new physics investigation in this patch.

## v0.2.04 — Crown workspace refinement

P1 presentation refinement: ±10 m plot, exact one-meter squares, compact full-width verified datum slip and separated sight registers. Canonical A=(6,8,0) m, 14 m path and 10 m displacement, acceptance conditions and evidence remain unchanged.


### CT-P2a — Observation Gallery optical relay (supporting investigation)

Implemented v0.2.05. Two four-position plane mirrors redirect a fixed lamp to a receiver; the receiver energizes a shutter catch. The player pulls a separate lever to expose horizontal range and elevation measurements needed by CT-P2. Reflection geometry is consistent with the law of reflection (optional conceptual preview of optics, not a new PHYS 2425 assessed calculation); the main objective remains signed vector components. Local operating plate and visible ray/receiver feedback suffice. Neither range nor elevation is logged before the shutter opens. No additional core completion flag. State and evidence persist; S32 still depends on the verified B record. Future chapters should log evidence-unlocking dependencies separately from core puzzles, including source room, actuator, revealed record, scientific consumer, and recovery path.


### P2a optical relay refinement (v0.2.06)

Three directly draggable sliding/rotating reflectors now expose the existing range and elevation readings after a unique valid path lights the receiver and the separate shutter lever is pulled. This remains a short supporting gate, not a graded optics question. Future circuit-routing gates require exactly one complete switch configuration; a reusable model and reference demo are available, but no new chapter puzzle is assigned yet.

### Electrical supporting mechanism — exploratory prototype refinement

**Status:** standalone prototype, not a new Cartography Tower gate. Four unlabelled selectors, eight inspectable contact blocks, one complete loop through the receiver out of 16 possible configurations. Both branches are visibly wired onward; internal continuity determines success. The player inspects contacts and operates the physical selectors, then independently releases the latch to reveal a placeholder record. No additional scientific calculations or automatic clue disclosure. For integration, specify actual chapter evidence, persistent state, room locations and local environmental reactions.

### CT-P3a — Projection Room circuit maze (implemented v0.2.07)

Supporting interaction: inspect the wall cabinet, trace a unique complete circuit through five distributed selectors and inspect concealed open/intact contacts; energize the receiver, pull the separate drawer lever, and inspect notebook C. `draftRelay.latched`, `ct-draft-relay-v1`, `ct-draft-c-v1`; the latter is earned only after opening and reading. No optics or electrical calculation required. Fixture and independent validator: [Circuit-Maze](Chapter-02/Circuit-Maze/README.md). Main P3 combines certified A and B with C, checks 3D signed components, overlays H, stores R/H/H−R in `ct-traverse-v1` and releases S21. Course alignment: PHYS 2425 Chapter 2, geometric addition and component-wise vector algebra.

## v0.2.08 — P2 and P3 data revision

New P2 data: 130°, r_xy = 5.20 m, Δz = −1.50 m; the three signed 0.01 m registers verify B = (−3.34, +3.98, −1.50) m. P3 uses C = (+9.34, −6.98, +1.50) m. Original and amended planar resultants remain unchanged. Older untagged saves use the original B/C pair. P4 and P5 remain unimplemented.

### Chapter 2 P3 refinement — v0.2.10 (implemented)

P3 now accepts all six orders of A, B and C, explicitly distinguishing commutativity and associativity of vector addition from the historical route order. The red resultant can be dragged and adjusted with signed cylinders; the visible signed sums connect graphical construction to component arithmetic. The elevation profile follows the chosen chain. A sealed trace can be rearranged without losing the verified R/H comparison. No change to A/B/C datasets, resultant or evidence gates.


### v0.2.11 — drafting input reliability

P3 input reliability refinement only: approximate graphical construction, signed precision adjustment and immediate verification. Dataset, target, order freedom, evidence and stair unlock unchanged.

### v0.2.12 — P4 implemented

Ordered comparator: R and H from prior receipt; evaluate dot product, projection, angle and cross area/normal. Read 0.01 m, 0.1° and integer m²; do not enter dot product redundantly. Correct seal releases the overland gate. The reversal demonstration shows noncommutativity without loss of evidence. P5 remains planned. See [Ground implementation](Chapter-02/GROUND-IMPLEMENTATION.md).

### v0.2.13 — P4 decomposed into P4a/P4b/P4c

P4a (Field Locker): latch R and H independently, determine signed parallel p and perpendicular magnitude q, print P. P4b (Warden Office): insert P, determine included angle from the triangle, print Θ. P4c (Ground Rotunda): insert both, determine base-times-height or |R||H|sin θ and ordered normal. Four working significant digits; three on the final comparison. Prior dataset and gate unchanged; no new compulsory relay. See Chapter-02/GROUND-REDUCTION.md for exact contracts.

### v0.2.14 — P5 implemented and P4 presentation refined

P5 is optional: collect the service key, recover the vault copy, traverse the old passage and sum the separate tunnel-datum vectors after collapse. The signed shaft register requires (12,-6,2) m and reports displacement 13.6 m and surveyed path 18.5 m, three significant figures. The service boundary does not open Chapter 3. Both routes retain common academic completion. P4 remains three linked investigations with unchanged four-digit intermediates; notes and working ledgers clarify inverse tangent and area cross-checks.

## v0.2.15 — P5 interface and tower clue refinement

P5 still uses A=(0,−6,0), B=(8,0,0), C=(4,0,2) m and exact signed component sum D=(12,−6,2) m. New live rotary controls update the same hundredths registers; no changes to acceptance or receipt. P1 numerical example remains solely in Vale’s note; P1–P5 optional hints distinguish concept, equation and substitution check. All four common completion flags and both route records are unchanged.

### v0.2.16 — principal artwork and readability

The v0.2.16 art and typography pass changes no puzzle contracts, mathematical data, tolerances, ticket dependencies or progression flags. Scientific diagrams remain live while the room props, state plates, material finishes and readable notes are improved.

## Chapter 2 final scope lock — v0.2.34
P1–P4 and optional P5 are implemented, all model/receipt/gate contracts unchanged from v0.2.33. Twelve redundant clue targets removed; post-collapse survey backup and vault milestone preserved. [Audit](Chapter-02/CLUE-CONSOLIDATION-034.md). Automated regressions passed; human/browser acceptance limitations are documented in release verification.

## Museum v0.3.00 — pilot

MO-P1 and MO-S2 implemented: reversible shunt and supply relay. The recorded level ticket is `mo-level-v1`; see [contracts](Chapter-03/PUZZLE-CONTRACTS.md). MO-P2/MO-S1, MO-P3 and MO-P4 remain approved design only. No module, dispatch access or chapter-completion record can be earned in this release.

## Museum v0.3.09 — P2 and MO-S1 shipped
The incline catch and indexed current run, optical keeper, drum cover/crank, trace recovery, interval cursors, tangent and acceleration comparator issue `mo-incline-v1`. P1 is not a prerequisite; both tickets will be required later. [Implementation and art registration](Chapter-03/P2-IMPLEMENTATION.md). P3/P4 still unimplemented.

## Museum v0.3.12 — P3 shipped

MO-P3 independent guarded reference drop: seat catch at −180 cm, latch shield, reset two clocks, predict flight time and signed pre-contact velocity, release and verify. `mo-drop-v1` records current agreement at 0.1 s resolution, not proof of historical clock synchronization. P1/P2 not prerequisites. See [P3 implementation](Chapter-03/P3-IMPLEMENTATION.md). P4 remains designed only.

## Museum v0.3.13 — P4 and optional coastal railway exhibit
Three collected reference tickets seat in typed slots. Cam trial compares shutter event independently against the crossing; wrong early/late settings and velocity remain retryable. Seal generates timing certificate; physical cartridge collection opens dispatch. MO-C23 is optional, powered by P2 but independent of its scientific model and credit.

## v0.3.14 — External railway
MO-S3 keyed drive coupling; MO-S4 two-point route selector and temporary module commissioning. WR-P1 survey scale/components/magnitude (+30, −40, 50 m); WR-P2 trolley displacement/velocity (+100 cm, +20 cm/s). Both review confirmations and local restore lever gate onward departure, independent of optional lore.


### v0.3.32 — Wayside register and references

Wayside review: 0,2,5 s at 20,60,120 cm; correct full-interval displacement +100 cm and mean velocity +20 cm/s. Register increment 1 cm for displacement; wrong whole-unit settings remain representable.


### v0.3.33 — Photographic railway mechanisms
The carriage handle remains the existing departure action; no new railway prerequisite. The module must be recovered and commissioning complete; signal requires both references.


### v0.3.34 — Level-track and acceleration refinement
P1: indexed record, signed travel and stationary clock. P2: current acceleration comparator, original secant study retained, no additional required puzzle.


### v0.3.35 — Drop and synchronization presentation
P3 release latch, shield handle and clock state appearance refined. P4 shutter witness, cam index and module tray refined; no puzzle, reward, precision or route contract changes.


## v0.3.36 — Museum interaction and narrative review

MO-S2 direct selectors retain the approved circuit topology and unique connected path; P2 recorder photo preserves keeper, cover, observed run, crank and read gates.


## v0.3.37 — Railway and coastal continuity

Railway restoration gates and review data remain unchanged; the direct control artwork, doorway target, worn timetable and reel label layout are presentation changes. No new academic gate at the coastal station.


## v0.3.38 — Recorder and audiovisual refinement

P2 refinement: directly operate the brass catch after the fixed-plate discovery; optical gestures play one changed-setting cue, and fed paper displays the indexed position samples. Existing answer and dependencies unchanged.

### v0.3.39 — Technical acceptance reconciliation
Existing MO-P1–P4 and railway-review numerical contracts remain authoritative; no runtime calculation or schema changed. See Chapter-03/PUZZLE-CONTRACTS.md, MEASUREMENT-STANDARD.md and RELEASE-0339.md. The whole-centimeter wayside displacement register does not alter the rail graduations. The current-model shutter event is not historical proof.

### v0.4.00 — Chapter 4 foundations
Use Chapter-04/PUZZLE-CONTRACTS.md and MEASUREMENT-STANDARD.md for the staged modernization. Preserve existing 4A–4D science, optional roof investigations, numerical models, seed and legacy checkpoints. No new numerical answers or progression gates shipped.

### v0.4.03 implementation note

Chapter 4 v0.4.03: original scientific model retained; survey plus timer/speed calibration and launcher have been modernized. Optional ledger requires no intermediate D entry; computed unrounded value remains internal. Refer to Chapter-04/PUZZLE-CONTRACTS.md and RELEASE-0403.md.

### v0.4.04 — Instrument interaction and registration

Chapter 4 survey, timer, bench, reader, launcher, optional rotor/range and legacy helm examined; bounded draft interlocks and responsive layout revised without any model change.
