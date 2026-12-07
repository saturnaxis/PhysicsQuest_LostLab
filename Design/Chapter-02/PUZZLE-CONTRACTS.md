# Cartography Tower — linked vector investigations

Baseline v0.1.75; P1 implemented in v0.2.00 and refined in v0.2.01–02, P2 implemented in v0.2.05; P3 implemented in v0.2.07; P4–P5 remain design contracts. Course reference: PHYS 2425, [Chapter 2 Vectors](https://saturnaxis.github.io/IntroPhysics/Chapter02/vectors.html), sections 2.1–2.4, worked practice 2.5–2.7. Course skills: scalar/vector distinction, geometric addition, Cartesian and polar components, signed unit vectors, 3D algebra, dot and cross products. This is an original game scenario aligned to the notes, not a reproduction of their exercises. Python/NumPy verification belongs to instructor tests or optional notebook export, not a coding lock.

## Shared survey dataset (deterministic pilot)

Historical survey coordinates in meters, x east, y north, z up, right-handed, positive angle counterclockwise from +x. This is **a historical external survey**, not the grid coordinates of the tower floor plan. Distances shown on signed scale plates are exact settings for the pilot; all numerical answers are rounded to the precision of the controls. Angles on the surveying instruments use mathematical azimuth, not compass bearing measured clockwise from north. Include a conversion sketch if a nautical compass appears. Use the same origin and scale for both traces, which are alternatives to the same intended destination, not physically identical endpoints.

- A = (6, 8, 0) m; two perpendicular calibration/traverse legs, 14 m path length and 10 m resultant.
- B = (-3, 4, -2) m; horizontal length 5.00 m, azimuth 126.9° (display 0.1°), elevation change -2.00 m. Signed horizontal components round to -3.00 and +4.00 m; magnitude sqrt(29) ≈ 5.39 m. If using 126.9° in the model, derive the expected rounded ticks from exactly that displayed angle; x=-3.0021, y=3.9984 approximately. Do not carry inconsistent hidden precision into later acceptance. Pilot adopts the verified 0.01 m component readings as the historical record.
- C = (9, -7, 2) m (separate original traverse slip).
- Original reconstructed R=A+B+C=(12,5,0) m. Harlan's official revised vector H=(5,12,0) m. Both 13.00 m. H-R=(-7,7,0) m. R angle ≈22.6°, H ≈67.4°. Distinct directions despite equal magnitudes.
- Compare R·H=120 m²; R×H=(0,0,119) m²; angle acos(120/169)=44.76° approximately, display 44.8°. Projection of H along R =120/13=9.23 m. Signed lateral projection relative to R =119/13=9.15 m (left of R). Cross product is an oriented area, not a torque in this apparatus. No actual misaligned optical beam needs to point to a future portal station.

Do not randomize this pilot yet. Later use a small curated scenario bank with exact disclosed values, quadrant coverage, nonzero lengths, known rounding and independent tests. Avoid ambiguous angle sign or a hidden correction. Keep a single scenario ID with source records and expected ticks. Preserve old scenarios when reloading; no reroll on failed trial.

## P1 · Level 4: Datum restoration (2.1; 2.2 introduction)

**Location:** CT-4C Crown Rotunda; physical purpose: establish the datum to release the survey floor stair. Receiving Hall introduces two versions of the survey, optional Signal Alcove supplies provenance. Reuse existing tower landing and arrival logbook, then a short walk to the rotunda.

**Actions:** cycle a brass reference plate through +x east, north, west and south, with +y always 90° counterclockwise; preserve the physical directions while rebasing all relative readings; place the two calibrated arrow rails tip-to-tail on a drafting grid (6 m east then 8 m north); place or rotate a resultant sight arm from origin to endpoint, set its length 10.0 m (with three-cylinder registers, a shiftable decimal and keyboard alternative); pull the datum clamp. The physical board shows path length 14.0 m separately from 10.0 m displacement after successful trial. Direction is visibly northeast. Provide selectable negative arrow orientation in a practice state, not an extra gate. The chosen axes do not shift historical data arbitrarily.

**Clues (local):** fixed cardinal fiducials; engraved axis plate in CT-4D Signal Alcove; worn two-page survey manual in CT-4C with blueprint; Vale’s worked example in CT-4C; calibration slip with both lengths and scale. Vale uses a distinct 4 m east / 3 m north example, so the worked answer is not the puzzle answer. Discovered clues remain readable from the apparatus. The plate is not available inline before discovery; the explicit convention and core settings remain accessible without forcing a clue-collection gate.

**Response:** inconsistent physical rail directions show a mismatch, while every consistently rotated reference is accepted; non-coincident arrows show endpoint gap; wrong length leaves clamp unseated and identifies the mismatch type. Correct clamp seats, a brass datum seal stamps onto the shared survey card, lock S43 releases, status visible in room. `datumVerified`, evidence `ct-datum-v1`, A receipt with components, scale, path and resultant; reopen preserves clamp/receipt. Target 8–10 min including arrival.

**Asset and sound:** square rotunda with compass rose, central brass table, north stair door; isolate rotating plate, arrow rails, sight arm and clamp. Soft wind through high windows, tram fading outside, detents, clamp seating, subdued unlocking cue. No animated decorative map duplicate.

## P2 · Level 3: Bearing resolution and elevation (2.2; 3D components)

**Location:** CT-3B Bearing Room and CT-3D Observation Gallery (adjacent measurement point). Meridian Hall contains a local brief and locked descent at south; Archive optional. Player uses A datum slip; no re-entering previous floor for needed data.

**Actions:** swing azimuth scope to surveyed reference mark (126.9° from +x), sight horizontal range scale at 5.00 m, read vertical drop -2.00 m from the staff. Transfer to signed X/Y/Z orthogonal carriage with dials at -3.00, +4.00, -2.00 m and engage the sighting lever. Show actual projection on each axis and print measured B. A short optional normalized direction exercise may compare the unit vector B/|B|, but no extra lock for it; common receipt shows |B| and unit-vector direction representation. Reuse dial/typed input and physical loupe; no three redundant entry screens.

**Clues:** axis/angle reference plate; horizontal range & elevation staff; bearing manual with x=r cos θ, y=r sin θ, z=Δheight, magnitude sqrt(sum of squares), degree mode. Reproduce needed scope reading in journal. Original notes explain preserving signed descent. Sight visibility independent of sound.

**Response:** off-target scope shows missed fiducial; wrong quadrant or vertical sign triggers descriptive feedback; verify at the displayed 0.01 m ticks. Correct carriage meets reference mark; receipt feeds drafting floor; unlock S32. `bearingVerified`, `ct-bearing-v1`, B; display |B|=5.39 m; target 12–14 min.

**Assets:** meridian corridor, distinctive east-wing scope bench, gallery window/view matching distant fiducial, archive optional. Fixed scope stand; rotating azimuth ring/pivot, sliding staff and x/y/z carriage axes. Geometry drawn precisely over realistic brass textures. Ambient wind through observation windows, soft room tone, gear detents, carriage slide, sight latch and receipt sound.

## P3 · Level 2: Reconstruct the original traverse (2.1.6, 2.3)

**Location:** 2A Drafting Studio, 2B Projection Room, 2E Records Nook in the single deliberate loop, returning to 2D Central Landing. 2C Workshop optional. One investigation across the loop, not one lock per room.

**Actions:** place A and B receipt strips and C from the drafting notebook in any order on a physical map board (the historical field itinerary remains A → B → C). Use head-to-tail sliders; seat any strip first and append either remaining strip at the current endpoint. Draw signed elevations in the chosen order. Drag the red resultant tip or fine-tune its signed x/y registers (z independently); show the ordered component-sum expressions and current predictions without precomputing the answer for the player. Adjust the signed resultant carriage to (12,5,0) m. Pull tracing lever to make the original trace and overlay the revised H=(5,12,0) sheet from 2E. Projection room shows both plan and elevation; no repeated calculations. Compare lengths and displacement difference, with optional scaling/reversal of a vector via spare rails. Use one shared apparatus interaction with two nearby evidence sources; avoid requiring the student to walk the loop twice. Geometric arrow lengths use one common scale, can reposition without changing vectors. A final resultant, not distance traveled, controls the tracing arm.

**Clues:** verified A/B slips accessible in satchel and board; C in notebook; projection plate explains component-wise addition and head-to-tail construction; official amended sheet marked with datum/scale; comparison note identifies recorded claims. At least three near board; 2B/2E evidence mirrored once acquired. Optional 2C copy jacket adds provenance, not needed for puzzle.

**Response:** the traced endpoint moves when settings change; if component total fails, show which axis has an endpoint mismatch without giving answer; zero final elevation visibly closes elevation register. Correct trace aligns pen and produces comparison overlay showing differing endpoints. Receipt R, H and H-R, both magnitudes 13 m, stored as `ct-traverse-v1`; `traverseVerified` unlocks S21. Target 15–17 min.

**Assets:** distinct loop rooms with same door frames and consistent lighting, wide drafting bench with brass rails, projection frame, ledger nook. Isolate strips, sliding pen carriage, tracing arm, projection shutter; programmatically draw exact arrows and dimensions. Quiet indoor ambience, pen scrape/paper slide, rails, clamp and shutter; quiet after completion.

## P4 · Level 1: Compare the recorded directions (2.4)

**Location:** 1A Ground Rotunda comparator. This is required on both paths; neither route can avoid vector products. Ground gate releases only when a verified comparison is available.

**Actions:** seat original and amended vector strips in an ordered two-arm comparator with shared datum and right-handed orientation. The projection slider physically tracks H along R: set 9.23 m, angular dial 44.8°; rotate signed normal indicator to +z for ordered R×H. Set the comparator's oriented area plate to +119 m² (or magnitude 119 plus +z direction, not double sign entry). The device prints R·H=120 m² based on projection and original length; optionally choose whether to expose the numerical dot product as a linked setting instead of redundant entry. Pull test lever; the two light lines visibly diverge on the wall map. The geometry is exact, not a simulated torque or magic code; the fictional mechanism visualizes projection and oriented area. The apparent displacement from an official endpoint to original is not a new path instruction. Do not force choosing a character to solve it.

**Clues:** both traces from P3; comparator handbook gives dot/product formulas and cos relation; engraved right-hand-rule diagram and ordered arm slots; sign convention on normal plate. Harlan/Vale's notes on departure explain distinct routes. Unit vectors and dot projection appear explicitly; cross direction and area shown in same coordinate basis. Include a short local explanation that reversing order changes cross sign, not dot, and angle between vectors remains nonnegative.

**Response:** wrong arm order identifies swapped labels, incorrect normal gives visible opposite normal, incorrect projection or angle misses pointer; no hidden rounding. Successful comparator reveals measured angle and distinct trace, stamps shared departure record; `productsVerified`, `ct-comparison-v1`. Overland gate unlocks; Vale's route requires service key found by inspecting note and locker, not extra calculation. Target 10–12 min including ground route choice.

**Assets:** broad rotunda with dual-arm brass instrument, projection screen, east daylight gate, west office and south service corridor; rotate arms and normal marker, slide projection rule, actual beam on screen, stamp and latch. Low room bed, small detents, projector shutter, gate release; optional music duck only on commit.

## P5 · Optional Vale passage: survey-based escape

**Location:** 1C/1E note/key → 1D/1F → B1A/B1B vault → B1C/B1D/B1F → B2A/B2B collapse → B2C/B2D/B2E. B1E optional evidence niche. No extra long detours. Gate at B1F requires vault record. After entering B2B persist collapse, never ask to return for clues.

**Actions:** recover independent copy and original survey strip. When collapse blocks west, inspect backup chart and two remaining passage plates. The chart gives three actual segments (0,-6,0), (8,0,0), (4,0,2) m relative to a separate tunnel datum; total (12,-6,2) m, |D|=sqrt(184)=13.56 m, length traveled 6+8+sqrt(20)=18.47 m. Select matching signed components on route register and pull lever to identify/unlock the intact service shaft. The chart explicitly distinguishes the accessible route from straight-line displacement; no tunneling through rubble. Route segment geometry may be simplified in views but must not contradict displayed directions: south segment is earlier approach to the datum-relative shaft system; make clear the chart refers to surveying reference points, not a literal straight line or the number of room clicks. Provide a local diagram of all segments and a duplicate chart on the accessible side. No timer or randomized collapse.

**Clues:** independent vault sheet and duplicate exit-side strip; axis legend and arrow-chain sketch; visible blocked return and candidate shaft register showing signed offsets. All required after collapse are forward of it. Wrong settings show register pin mismatch and can retry. Successful register points to existing eastward escape passage; no alternate destinations on the same doorway. `valeAccess`, `vaultRecord`, `collapsed`, `escapeRouteVerified`, `ct-vault-copy-v1`, `ct-collapse-v1`, `ct-escape-v1`; route commit only at B2E. 9–11 min including optional discovery; overland branch 2–3 min. Additional Drain Gallery 1–2 min if visited.

**Assets and reactions:** cramped stone, rails and timbers; closed/open service hatch, physical key continuity; vault rack with paper; matching intact/rubble rear view at collapse; dust fade and brief optional shake, no flashing; pump drips and low creak; short distant rumble, falling debris, then quiet. Exit register wheels/latch, light from shaft, transition to museum service threshold. No real-life escape technique or danger simulation required.

## Precision and test fixture

- Use integer 0.01 m ticks for length/component settings, 0.1° for angles, integer m² for this exact cross-area example. Angle equivalents normalized within the documented domain; sign choices explicit. Use full precision internally from disclosed scenario data, round exactly once at each instrument reading. Adopt the stored rounded component readings as P3 inputs, not the undisclosed unrounded estimates. Verify the numerical fixture independently with Python/NumPy and Node tests before UI work.
- Accept any input producing the same displayed tick; reject NaN/infinite, invalid sign/units and unsupported out-of-range values. Typed input must allow six-character limits where applicable and signed decimals. Equivalent geometry accepted within one calibrated setting tick, not arbitrary pixels; accessible stepped controls always available. Test four quadrants, antiparallel/parallel/orthogonal vectors, noncommutative cross, signed elevation, zero magnitude guards, and rounding at boundary. Add deterministic fixtures before expanding seeds.
- Budget common route roughly 45–53 min (including traversal and typical retries); surface exit ~2–3 min; Vale exit ~9–11 min. Aim common play at lower end (~47–49) to keep Vale near 56–60 min. Estimate only. If tests show overflow, remove redundant operations/view clicks rather than physics content. No required time limit. Optional enhancements never gate completion or assignment credit.

### v0.2.01 acceptance refinement
The blue rail follows pointer motion continuously and snaps only when its tail is released near the first tip. The red sight grip remains draggable. A cyclic reference button rebases relative rail and sight angles without moving the world-space vectors. Accept any cardinal reference when world directions, head-to-tail join, and rounded sight length/angle are consistent. On success, the receipt shows both the chosen signed components and the canonical historical A=(6,8,0) m. The reference cycle remains usable after sealing for comparison; the apparatus is otherwise locked. The old evidence schema and checkpoint validation are retained. Optional tail coordinates support persistence without invalidating old saves.


## v0.2.02 — Three-digit sight registers

The Crown sight registers use three independent combination-lock digit cylinders and a movable decimal point. Tap to advance, swipe vertically to increment/decrement, or use arrow keys or a digit key. Decimal placement cycles through X.XX, XX.X and XXX; leading zeros are intermediate settings, not additional significant figures. The two final readings use three significant digits (length 10.0 m; azimuth 53.1°, 323°, 233° or 143° in the four cardinal frames). The apparatus explicitly rejects out-of-range registers. Direct sight manipulation updates the same registers. Verification accepts the correctly rounded reading for the chosen frame and retains compatibility with legacy tenth-degree settings; on sealing, the arm seats at the canonical recorded direction (53.1° from east) and later coordinate changes display three significant digits without changing the canonical record. This preserves existing checkpoints and all later survey inputs. The historical component record remains unchanged. No new artwork or Survey Floor gameplay is included.

## v0.2.03 — Crown usability refinement

P1 interface override: use true ±15 m plot and one-meter squares; rail directions cycle in 90° steps. Blue-tail drag snaps and latches near Rail I’s tip. Clicking Seat again leaves the latch engaged; Release preserves coordinates. The latch follows Rail I if its direction changes. The calibration slip, axes plate, example and manual are discovered in the environment and reviewed in the Research Journal, not auto-presented in the apparatus. All prior mathematical and precision contracts are unchanged.

## v0.2.04 — Crown workspace refinement

P1 display override: the visible plot now spans −10 to +10 m in each direction, 12.6 SVG units per meter. The canonical data, three-significant-digit readings, rail latch, reference invariance and scientific acceptance conditions are unchanged. Receipt placement is presentation-only.


## v0.2.05 — P2 implemented

Azimuth is displayed to the explicit 0.1° resolution of the bearing scale (four digits for 126.9°, unlike P1's three-significant-digit sight). Signed component cylinders have fixed 0.01 m resolution, three digits plus a separate sign. Displayed inputs are 5.00 m horizontal, 126.9° counterclockwise from east and a −2.00 m staff reading. Expected x and y are calculated from these readings and rounded to hundredths. The canonical B receipt uses those ticks, gives |B| = 5.39 m and the normalized direction from the verified vector. Scope can be rotated with mouse/touch, with a small visible-fiducial acquisition snap (0.65°) and keyboard digit/step alternatives. A separate sight latch records the reading; the component carriage shows live plan/elevation projections and tests signs without revealing values on failure. No extra unit-vector gate, no prerequisite clue-count lock. Verified B and its receipt persist and unlock S32; P3 is not yet open. Actual scope fiducial and staff are schematic graybox, not a photo-based optical simulation; loupe integration may be considered in art/polish pass. Crown P1 remains unchanged. See SURVEY-IMPLEMENTATION.md.


### P2a — supporting optical evidence gate (implemented)

CT-3D houses a fixed lamp at the lower-left, three finite reflecting plates on short mechanical guides and a receiver inside the upper-left quadrant. The v0.2.06 model traces the nearest actual ray–segment intersection and reflects the propagation vector using its unit normal. A mirror has five positional detents and four angular orientations (0°, 45°, 90°, 135° measured CCW from east); dragging its center moves it along its guide and dragging its brass handle rotates it. Step buttons provide equivalent keyboard/touch input. A missed mirror visibly allows the ray to continue. Exactly one of the 8,000 snapped configurations reaches the receiver, after all three reflections. A dark receiver leaves the shutter lever blocked; illumination enables it; successful pull latches both scale covers open, locks the reflectors, persists and records an observation. Horizontal range and elevation staff values and main B verification are unchanged. The old completed two-mirror latch migrates to the new completed configuration; no previously earned measurement is lost. This is planar geometric optics with fixed guides and detents, not a full optical simulation. No extra core count or numeric optics requirement.

## v0.2.07 — P3 implemented and circuit evidence gate

Approved 25×25 fixture in Circuit-Maze/ supplies notebook C only when the five selectors establish continuity, the separate drawer latch is operated and the exposed notebook is inspected. H remains a separate record in CT-2E. A/B/C strips retain exact signed components; direct translation or accessible seating attaches their tails, with explicit release. The signed carriage has two integer and two decimal cylinders plus a sign per axis (0.01 m). It checks independent axis totals and refuses an incomplete chain or missing amended trace. The plan view and separate elevation profile respond to settings. Success overlays H, produces R/H/H−R and both magnitudes in `ct-traverse-v1`, and unlocks S21; the ground landing is the present demo boundary. No extra dot/cross lock yet. Art is provisional, music and detailed apparatus reactions deferred.

## v0.2.08 — current P2/P3 data contract (supersedes old default values)

New expeditions use dataset `v2`: r_xy = 5.20 m, θ = 130° measured counterclockwise from east, Δz = −1.50 m. The azimuth is three integer cylinders; signed component cylinders are fixed at 0.01 m. Compute x = r_xy cos θ, y = r_xy sin θ, round once to the displayed resolution, then carry B = (−3.34, +3.98, −1.50) m. C = (+9.34, −6.98, +1.50) m; A and H unchanged. Therefore R = (12,5,0) m, H = (5,12,0) m and the planned P4 comparator remains unchanged. Older untagged checkpoints retain the previous B = (−3,4,−2) m and C = (9,−7,2) m, original 126.9° azimuth and tenth-degree register. The historical specifications above describe that legacy dataset, not the current default. Never mix the two record sets.

## v0.2.12 — P4 implemented

P4 uses exact R/H from either P3 dataset and the ordered model in GROUND-IMPLEMENTATION.md. Projection and included angle can be manipulated directly and refined with cylinders; area magnitude and normal use separate controls. The receipt reports dot, cross, projection and angle. A separate test lever seals the certified R × H record. The optional post-seal reversal shows H × R while preserving the official receipt. Overland gate requires all four verified common investigations; road commit records `ct-departure-v1`. Vale’s hatch remains closed until P5.

## v0.2.13 — superseding P4 sub-investigation contract

Replace the v0.2.12 combined comparator interaction with P4a/P4b/P4c in GROUND-REDUCTION.md. The values R/H and departure requirement are unchanged. Intermediate P and Θ tickets retain four significant digits; the final certificate rounds to three. The original R × H sense is fixed by the historical comparison; post-seal reversal remains optional.

## v0.2.14 — P5 shipped

The underground route uses the previously specified three passage segments and exact signed component result, with four working cylinders and a three-significant-digit printed receipt. The common area certification and key open the hatch; recovering the vault record enables the lower passage. Persistent collapse is triggered once on arrival; all necessary clues are accessible forward. See UNDERGROUND-IMPLEMENTATION.md. The earlier P4 numerical contract is unchanged.

## v0.2.15 — P5 presentation refinement

P5 coarse rotary knobs and signed four-digit cylinders address the same exact 0.01 m component registers. No change to the scientific data, gate, certified result, accepted precision or checkpoint schema. Use three-significant-digit final results and keep the tunnel datum independent of the earlier tower comparison.
