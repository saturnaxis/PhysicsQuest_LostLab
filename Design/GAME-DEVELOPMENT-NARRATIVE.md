# Developing Physics Quest: The Lost Laboratory

*A running account for faculty interested in designing a course-aligned scientific adventure*

**Edition:** v0.4.04; Chapter 3 creator-approved development lock, earlier-chapter audio consistency delivered; Prologue and Chapter 1 playable, Chapter 2 content locked, Museum of Motion and railway implemented through the Coastal Signal Station entrance. Independent student, device, listening and rights evidence remains open; Chapter 4 modernization is authorized; its original numerical models remain unchanged through the instrument reliability release. This account records design and engineering, not measured learning gains.

## 1. Introduction and motivation

The project is a first-person, point-and-click investigation game developed as a companion to [PHYS 2425: University Physics I](https://saturnaxis.github.io/IntroPhysics/home.html), a calculus-based introductory physics course. Its central motivation is to give students a reason to use physics in a setting where a measurement or prediction has a visible consequence. In a traditional problem, students are told the relevant information and asked to calculate a quantity. In the game, the challenge begins earlier: they must recognize what a machine needs, identify relevant measurements among local records, choose an appropriate physical model, operate the apparatus and interpret the result. Correct physics restores part of the environment rather than merely returning a correct-answer message.

Myst and The House of Da Vinci serve as design references for spatial exploration, tactile devices and clues embedded in the setting. They are references for interaction and atmosphere, not a source of copied game content. The fictional conflict between Harlan and Vale gives the scientific investigations a reason to continue. The player awakens before a dormant portal, finds competing historical accounts and restores an abandoned research network. A credible explanation must be built from evidence, not from allegiance to either character. This mirrors a broader purpose of physics instruction: distinguish an observation from an inference, justify assumptions, test predictions, and revise an interpretation when a measurement contradicts it.

The initial target was approximately 45–60 minutes per chapter. The expanded Museum and railway justify a flexible paired budget: approximately 70–80 minutes for Chapter 3 and 40–50 for Chapter 4, aiming at about 120 minutes combined. These are provisional planning allocations, not measured student times or time limits; Chapter 4 is not being changed here. The game is a supplement to the course, not a replacement for lectures, written problems, laboratories or quantitative practice. The Research Journal and trial exports create opportunities for follow-up explanation and verification. Individual investigation codes provide repeatable scenarios where implemented; the game is not a secure examination system and does not transmit grades. These are design goals and technical features, not evidence that the game increases learning, engagement or retention. Classroom evaluation remains to be conducted.

## 2. Overview of the remaining sections

| Section | What a faculty reader will find |
|---|---|
| 3. General production method | A reusable sequence for turning a course topic into a playable investigation |
| 4. Technology and building | What the code does, how to run it locally, and why the offline design was chosen |
| 5. Chapter 1 and prologue | Implemented example: measurement, units, physical restoration, story, art and lessons learned |
| 6. Chapter 2 | Implemented datum, bearing, traverse and ground-floor investigations; both departure routes |
| 7. Chapter 3 | Implemented one-dimensional kinematics, timing reconstruction and cumulative railway reviews |
| 8. Chapter 4 | Frozen earlier prototype with connected campaign entrance; two-dimensional motion |
| 9. Future chapters and evaluation | Reserved campaign stages, evaluation questions, and the process for expanding this account |

For reproducibility, detailed technical instructions are in [DEVELOPMENT.md](DEVELOPMENT.md), global style in [STYLE-GUIDE.md](STYLE-GUIDE.md), shared mechanics in [GAME-MECHANICS.md](GAME-MECHANICS.md), and the full scientific catalog in [PUZZLE-LOG.md](PUZZLE-LOG.md). Individual chapter directories contain maps, exact contracts and local media specifications. The [story bible](STORY-BIBLE.md) and [development map](DEVELOPMENT-MAP.md) track continuity and planned release dependencies. This faculty narrative explains the reasoning behind those specifications rather than duplicating every code-level detail.

## 3. A reusable production method

### 3.1 Start from a course objective

Read the actual chapter notes and identify a few concepts that can drive practical actions. Write what a successful student will do, not merely what equation should appear. For unit conversion, the task can be to match a part stamped in one unit to a measurement in another. For vectors, a mechanism can reconstruct a survey rather than ask a standalone addition question. A successful action should require the intended reasoning, not guessing a code or repeatedly pressing a button. Keep an independent calculation or numerical test for each accepted result.

A useful design record includes the course reference, model assumptions, supplied measurements and precision, intended action, expected response, wrong-setting feedback, physical consequence and evidence recorded. Select a small set of linked investigations for the core route; optional discoveries may deepen the subject but should not be required to learn an essential concept or finish the chapter. Start with one deterministic scenario, verify its answers, then consider additional seeds. Avoid hidden calibration constants or acceptance ranges that disagree with instrument markings. Distinguish a displayed reading from an uncertainty specification.

### 3.2 Make the location a coherent place

Draw a fixed plan before generating background images. Decide entrances, exits, stair landings, cardinal directions and which rooms can be visited without passing a lock. The map is an engineering reference, not a physical survey used in a student problem. A door should lead to the same place after a repair; a lock changes accessibility, not geography. The Instrument House experience showed why art-first development creates expensive rework: attractive individual images may contain incompatible doors, misleading stairs or repeated viewpoints. The next chapter will use a machine-readable map and a low-cost functional graybox before final art.

Use navigation to establish place rather than extend the activity artificially. A short corridor can give the player a sense of travel, but an unnecessary transition is still an unnecessary click. Distinct floor layouts and clear landmarks help orientation. Every required investigation needs locally accessible information for operation, physics and actual quantities. Story clues should share the environment with these documents without turning into long compulsory reading. Physical locks should communicate why they are blocked.

### 3.3 Build a working slice and an independent model

Implement one complete sequence from room entry to accepted trial, receipt, restored mechanism and next doorway. Separate the numerical model from rendering and persistent state so that tests can evaluate results without manipulating the visual interface. Add invalid-input, boundary, rounding and restoration tests before adding more apparatus. Build accessible controls using existing dials, cylinders, named buttons and keyboard alternatives; a mouse drag is not the only valid way to set a value. The model controls the actual outcome, the animation displays it. The resulting slice provides the pattern for subsequent rooms.

### 3.4 Add artwork and sound around the working mechanism

Generate or prepare an individual environment with the previously agreed doorways and apparatus visible. For a moving part, isolate a photographic layer with a correct pivot or contact surface and animate its translation/rotation in the browser. Render calibrated arrows, scale labels and scientific data programmatically. Place live clue text over shared aged paper, metal or stone surfaces. A still image should not be the only way to access information. Maintain the visual state after closing an investigation, revisiting a room or loading a checkpoint.

The development process has used iterative AI-assisted planning, code and image generation, with instructor review of the physics and artwork. The important safeguards are to inspect actual outputs, reject promotional collages as game art, test scientific calculations independently, and document asset origin and changes. Recorded sound clips and supplied music are tracked in the attribution file. Audibility is checked at the gain level; listening tests are also necessary. Use regional themes rather than a separate score for every room, and let mechanical effects and environmental beds support the player's attention.

### 3.5 Verify and document

Test first-time traversal, wrong attempts and recovery, inaccessible routes, checkpoint restoration, independent assignments, desktop and mobile layout, keyboard access and reduced motion. Test the packaged offline output as well as the source. Preserve prior chapters when adding a new one. At the end of a release cycle, review the game-wide guide and write a short local implementation record. After each chapter release, revise this narrative's introduction and section overview, add a course-alignment explanation, discuss concrete design tradeoffs, and record measured results and limitations. Separate student data from automated engineering checks.

## 4. Technology and how to build the game

The source is a conventional browser game with HTML, CSS, JavaScript, SVG and the Web Audio API, rather than a proprietary 3D engine. Fixed illustrated views and normalized hotspots provide exploration; real HTML controls supply accessible interfaces; deterministic JavaScript functions model the scientific experiments. The architecture is deliberately reusable across laboratories. `src/js/areas.js` registers rooms and scenarios. `src/js/instrument-model.js` and `src/physics.js` hold independent models. `src/js/ui.js`, `hardware.js`, `tactile.js`, and `loupe.js` provide shared or reusable control patterns; area-specific modules compose them. `src/ambient.js` manages sound and `src/js/checkpoints.js` validates portable save data. Refer to the actual source inventory rather than relying on these names to infer capabilities that have not yet been implemented.

The project uses a small Node build script that combines the sources and embeds registered images and audio in a standalone HTML file. That permits distribution without a network connection and avoids requiring students to install a game engine. The source also supports a local web server for more reliable storage behavior. Use a Git working copy or extract the source archive at the repository root; install Node.js 22+ (24 matches the current CI), Python and Git if needed. From the root:

```sh
npm ci
npm test
npm run build
npm start
```

Open `http://localhost:8000` or the generated `dist/index.html`. Keep the manifest synchronized when changing runtime assets. `npm test` runs Node tests; the separately documented Python/Playwright suites cover interactions when the environment permits. The Pages workflow on main runs tests and build, checks the release version and style-guide review marker, deploys `dist/`, then creates a versioned release only when its tag is new. A documentation-only commit can use the existing version; an existing tag is not replaced. Only game outputs belong in `dist/`. Keep answer-bearing design records separate from student distribution (the source is not necessarily private). See the technical reference for exact prerequisites, commands, checkpoint compatibility and known browser limitations.

For another instructor, the simplest adaptation is to retain the shared control and model pattern and author a new small scenario aligned to that course, rather than duplicate the entire world. Replace the local data contract, evidence, room graph and art as a unit, then test numerical and interaction behavior. The chapter registry and checkpoint model must be extended deliberately, with independent assignments isolated. The game already offers exportable Markdown evidence and selected CSVs; an instructor can ask students to explain their reasoning in a Jupyter notebook after playing. Client-side exports are supporting evidence, not secure proof of authorship or completion.

## 5. Chapter 1 — Arrival Hall, Pantheon Walk and Instrument House

**Implemented baseline: v0.1.75.** See [local chapter records](Chapter-01/README.md). Chapter 1 introduces scientific measurement and reference systems through restoring the building. The prologue motivates exploration: the player needs the rear latch powered to leave the dormant portal, and the Greek statues and Warden's markers lead toward the house. The walk is a narrative transition rather than a sequence of compulsory quiz questions. The two colored books establish competing witness accounts and the missing-core objective. The game deliberately withholds their geographical destinations.

### 5.1 Turning measurement into a practical investigation

| PHYS 2425 topic | Physical action | Reason for design choice |
|---|---|---|
| SI units and measurement | Prepare the reference clock, inspect its shaft and caliper | Establish what a reference means before using it elsewhere |
| Unit conversion and precision | Compare measured shaft diameter in mm with stock bore labels in cm; fit within stated clearance | A correct numerical comparison produces a mechanically meaningful fit; a too-small part binds and a too-large part slips |
| Frequency, time and scale | Predict and verify a divider interval using the counted pulses and reference gate | Count, frequency and interval have concrete roles in a timing mechanism; an order-of-magnitude estimate can be added as a follow-up |
| Dimensions | Inspect the pendulum reference for L and g; find a relationship with time units | Dimensional consistency is an independent scientific check; it does not determine a dimensionless coefficient |
| Measurement uncertainty | Seat an instrument meeting the stated uncertainty; optional clearance propagation | Resolution is not the same as uncertainty; a certificate requires evidence rather than a guess |
| Applying conversion and procedures | Tighten generator coupling with fitting wrench, then operate tram interlock | Reinforce units and procedural reasoning in the environment, rather than add unrelated numerical locks |

The [course homepage](https://saturnaxis.github.io/IntroPhysics/home.html) gives the Chapter 1 source material. The game uses original scenarios. The earlier campaign plan proposed a separate SI-unit selector and an explicit order-of-magnitude lock; the shipped code instead embeds units in the clock/measurement work and directly verifies the divider prediction. Those earlier proposals should not be mistaken for implemented gates. In the fit model, values are stored as integer hundredths of a millimeter and clearance limits are inclusive. In the timing model the counted pulses and gate time define input frequency, while the divider count and displayed interval must satisfy both the predicted and target values. These details are important because a seemingly arbitrary rounding failure undermines trust in an educational game. The student can revisit notes and try again. The receipts physically transfer the outcome of the fitting and timing experiments into certification rather than merely unlock a door invisibly.

### 5.2 Architecture, narrative and sensory feedback

The building has a vertical sequence of interconnected workshops, side rooms and a rooftop tram. Iterative tests exposed confusing room connections and redundant views. The eventual fixed map established consistent cardinal doors and stairs, with cursor hotspots and accessible named objects. Photo-realistic hardware replaced toy-like proxies, while the moving components and numerical markings remain independently controlled. The clock visibly changes from faulty to repaired; the generator's coupling uses a fitting wrench, and the shafts rotate only after restoration. Optional records in the cabinet, stock drawer and timing area present contradictory authorizations. Neither the measured clock repair nor the discovered documents establish who caused the catastrophe. The closing logbook motivates the next question: was the alignment change independent of the timing failure?

### 5.3 Refinement and evidence of current readiness

The release series incorporated a responsive mobile layout, readable papers, a quiet title sequence, native high-resolution principal environments, and a more balanced soundscape. v0.1.75 rebalances the recorded room ambience and music internally without resetting preferences. Clock ticks, generator hum, tram movement and distinct wrench/gate cues respond to the machine's state, adding very little size because they are synthesized rather than new recordings. The documented baseline includes 75 passing unit tests, desktop and emulated mobile campaign regression, and an offline build around 24.36 MB. These are engineering checks. Subjective listening, physical-device verification and a student pilot remain outstanding. Principal artwork is complete for this baseline; some secondary scenes remain lower-resolution. The lesson for future development is to agree on topology and scientific response earlier, reuse the existing control library, and test before investing in high-resolution art.

## 6. Chapter 2 — Cartography Tower (content locked at v0.2.34)

The second chapter accompanies [PHYS 2425 Chapter 2: Vectors](https://saturnaxis.github.io/IntroPhysics/Chapter02/vectors.html). The implemented sequence begins at the Chapter 1 tram landing and descends through four varied floor layouts. The linear Crown, asymmetric survey suite, drafting loop and departure hub follow the spatial lessons of the Instrument House. The fixed map and machine-readable topology precede asset generation. The [local design package](Chapter-02/README.md) contains all proposed numerical values and evidence.

The four principal investigations reuse a single historical survey, rather than ask disconnected exercises. The datum table distinguishes distance and displacement and establishes graphical vector addition; the bearing scope resolves signed Cartesian and polar components including elevation; the drafting table reconstructs a traverse using head-to-tail addition and an elevation register; the ground-floor comparator exposes dot product, projection and signed cross product. The original and revised displacement vectors can have equal magnitude but different orientation. This is a physical discrepancy, not proof of intentional falsification. Both exits require the same core results. Harlan's official records lead over land; following Vale's instructions uncovers a survey vault and an unstable tunnel, where a collapse forces a short, forward-solvable escape based on a separate vector traverse. Neither route constitutes a faction choice or unequal assessment. The narrative branch applies the course concepts to a different context without requiring every student to play a longer route.

The v0.2.00 implementation starts with a graybox datum mechanism and fixed seven-location Crown-to-Survey-landing slice. Students compare a path with the displacement joining its endpoints using perpendicular calibrated arrows, a movable compass plate and a sight arm. The common scale and displayed precision make the result independently checkable. Direct dragging and independent mechanical digit registers act on the same model; a blocked clamp identifies the mismatch rather than penalizing a student. A successful trial produces an evidence record and releases the descent, providing the tangible consequence of the vector construction. The surrounding manifest and competing notes give the datum a reason to exist: a common coordinate reference is necessary before judging two surveys. Later releases add each floor's investigation, the alternate route, lore, final artwork, music, sound and reactive animation. The pilot passed model tests and embedded browser interaction checks at desktop and two mobile sizes; this is not a classroom assessment. Proposed first-play budgets are about 51 minutes for the overland route and 59 for the tunnel; these are estimates only. Subsequent releases completed all four investigations, the branch, clue consolidation and the analog control refinements. The chronological engineering notes below retain the original pilot and later decisions; student timings remain unmeasured.

## 7. Chapter 3 — Museum of Motion and the southbound railway

### 7.1 Educational purpose and progression

The Museum accompanies [PHYS 2425 Chapter 3: Motion along 1D](https://saturnaxis.github.io/IntroPhysics/Chapter03/motion-along-1D.html). It turns displacement, mean velocity, instantaneous velocity, constant acceleration and free fall into a coherent investigation of a disputed historical shutter setting. The player arrives by the overland front entrance or the undercroft service entrance; both converge in a seventeen-room Museum and neither gives scientific credit. Independent assignment mode starts at the front without predecessor evidence. The [fixed map](Chapter-03/MAP.md), [scientific contracts](Chapter-03/PUZZLE-CONTRACTS.md) and [measurement standard](Chapter-03/MEASUREMENT-STANDARD.md) define the actual progression.

The reversible carriage uses signed coordinates and indexed times, including a stationary interval; distance and displacement are distinct even though the same observations determine both. The supply relay powers the drive. On the incline, a guarded release produces a four-sample position record; an optical relay releases the recorder keeper, the player feeds the paper and measures slopes with cursors and a tangent arm. The comparator covers one velocity measurement until the prediction is verified. The vertical drop gives a separate reference with two independent clocks and a signed pre-contact velocity. The final shutter demonstrator seats all three earned paper certificates and compares the level-drive delay with the rebuilt incline event. It demonstrates that the three-second setting would be early under the current incline model, whereas four seconds aligns the shutter and fiducial. It cannot establish the historical cause. Correct experiments yield physical records and the portable timing module.

### 7.2 Discovery, narrative and cumulative review

Harlan's red file, Vale's recollection and the unsigned configuration jacket are distinct sources: testimony, reference uncertainty and documented configuration are not interchangeable. The undercroft margin appears only with the independent survey actually acquired. The optional historical film maps earlier locations and stops abruptly; the current railway interruption is not identified as the same event. Dispatch releases the platform, where the Workshop shaft, track points and timing socket restore the train. At the wayside relay house, survey and recorded-motion review investigations require signed components, magnitude, displacement and mean velocity. Optional scientific notes hidden in objects make the review locally solvable without the earlier chapters or external materials. The player resumes the railway, reaches the coastal town, discovers the damaged timetable, rests overnight and boards the unattended first-light shuttle to the existing Chapter 4 entrance. The recurring monuments connect the island's visual language; no core or culprit is revealed. See [current lore](Chapter-03/LORE.md) and [discovery inventory](Chapter-03/DISCOVERY.md).

### 7.3 Interaction, art and sound

The production process separated deterministic numerical models, map, state, visual layers and hit geometry. Digit cylinders have independent detents and incremental keyboard/touch alternatives, not carry/borrow or direct digit replacement. Large scientific graphs and physical handles have priority over compact controls. The certificate buttons are conspicuous gold when collectible; the relay contacts and track points are themselves controls. Photographic backgrounds and moving components surround exact model-generated paths, graphs and recorder ink. Vale's illustrated manuscript leaves use mathematical diagrams, handwritten reasoning and optional local clues rather than worksheet-style directions. Apparatus locks and feedback identify physical constraints without giving a numerical solution. The scene mixer uses quiet gains, motion-linked cues and cancellation on interruption; technical peak measurement is not calibrated loudness or human listening approval.

### 7.4 Evaluation and development lessons

The implementation is mature, but repeated layout, affordance and contrast corrections demonstrate why a numerical pass is not sufficient for good interaction. The audit retains historical test records, verifies the current asset manifest and investigates fresh-page checkpoint imports. Reproducible source masters and explicit provenance matter more than deleting unused art by filename. The technical release report records newly executed checks and their limitations. The final candidate requires student observation, actual laptop/tablet/phone and headphone/speaker testing, and distribution-rights review. No measured learning gains or completion-time claims are made. See [technical acceptance](Chapter-03/RELEASE-0339.md), [final candidate](Chapter-03/RELEASE-0340.md) and the [finishing roadmap](Chapter-03/FINISHING-ROADMAP-332-341.md).

## 8. Chapter 4 — Coastal Signal Station (earlier standalone prototype)

This chapter was prototyped before the complete opening campaign, making it a practical reference for translating prediction into experiment. It is independently playable in the current build, and the Museum railway and first-light shuttle now reach its existing entrance; its scientific content remains frozen. The source material is [Motion in 2D and 3D](https://saturnaxis.github.io/IntroPhysics/Chapter04/motion-in-2D-3D.html). The survey office establishes receiver displacement from a coordinate origin. The test laboratory asks for a horizontal shot's flight time and a speed comparison against its landing range, then passes both receipts to the station computer. The launcher uses independent horizontal and vertical kinematics to predict a speed and deliver a capsule to the receiver; the finite receiver tolerance and descending trajectory are part of the physical acceptance. The ferry control applies vector relative velocity to compensate for current. Optional roof instruments investigate three-dimensional range and circular motion. These are connected practical tasks, not unrelated questions.

The model uses g=9.81 m/s², displayed precision, seeded scenario parameters and physically computed trajectories. The latest trajectory is exportable as CSV. A useful follow-up assignment would ask students to reconstruct their launch using the course's Problem → Model → Math → Conclusion → Verification sequence, compare data with prediction, discuss assumptions, and plot the resulting motion in Python. The model/trajectory tests are not evidence of a learning gain; they establish internal scientific consistency. Chapter 4 retains its earlier route architecture and audio profile until dedicated redesign. See [local Chapter 4 records](Chapter-04/README.md) for actual routes, model names, assets and planned integration boundary.

## 9. Future chapters and classroom evaluation

The planned campaign continues to an eastern island, a far eastern coast and an undersea city, eventually returning to the portal with three physical cores. Exact chapter maps, puzzle topics and art are intentionally unassigned until course mapping and design approval. Chapters 5–14 have reserved folders in the design library; each will acquire a section in this narrative when developed. Preserve the reveal boundary rather than telling the complete story in the opening.

An instructor pilot could collect voluntary, appropriately handled feedback about completion time, points of confusion, whether players can explain the physics after operating the apparatus, mobile usability and perceived narrative coherence. A short concept question before/after or a transfer problem could help evaluate the educational intent; a rigorous comparison would need a suitable study design and any required institutional approval. Do not treat playtime or puzzle completion alone as evidence of learning. The current build does not collect telemetry or grades. Document negative findings as well as successes, and use them to refine clues, model assumptions and interface choices.

### Update procedure for future chapter releases

1. Revise the introduction's baseline and statement of completed/planned chapters; update the overview table to match actual sections.
2. Add or revise the chapter account: motivation/learning objectives, actual source links, physical actions, narrative/architectural choices, artwork/audio/animation decisions, technical lessons, validation and limitations. Distinguish proposals from shipped behavior and estimates from measured student outcomes.
3. Link the chapter's map, style, puzzle log, media plan, source/test notes and relevant global changes. Do not replace long implementation guides with this high-level account.
4. Update the global puzzle log, story bible and development map together; maintain version and attribution. Keep the reader-facing narrative accessible to faculty unfamiliar with the code.

**Editorial note:** This initial narrative is prepared from the v0.1.75 repository and recovered design history. It describes project rationale and decisions in a neutral authorial voice; it does not attribute personal classroom findings or unreported observations to the instructor. The faculty author can add first-person reflections and actual study results after each chapter release.

### Chapter 2 pilot refinement (v0.2.01)
Feedback on the first interactive prototype led to a stronger treatment of coordinate invariance. Rather than force a particular axis choice, the datum table permits the learner to cycle among equivalent cardinal reference frames while the physical vectors remain fixed. The reference-dependent angle and signed components change, but path and displacement magnitude do not. A worked example communicated by Vale uses a different traverse, and the blueprint manual and discoverable Signal Alcove plate scaffold the investigation without giving the required result. Paired dials provide precision alongside direct manipulation. These are design changes intended to improve scientific reasoning and usability; classroom learning effects are not yet established.


### Chapter 2 precision-control refinement (v0.2.02)

The sight arm originally used two rotary controls with fixed decimal steps. We replaced those with three combination-lock cylinders and a movable decimal to make numerical settings more deliberate and to connect the interface to significant figures in physics. The same physical vector can require different decimal placement for its angle after a change of reference axes. The clamp recognizes that correctly rounded representation rather than treating a particular number of decimal places as an invariant physical property. The canonical historical survey record is retained for subsequent floors. This is an interface and educational design refinement, not evidence of measured student learning.


### Chapter 2 playtest-driven usability refinement (v0.2.03)

Feedback on the Crown pilot showed that a torn-paper texture obscured portions of Vale’s note, rail colors were too similar, and a button labeled as seated actually reset the second vector. The revised apparatus uses a more legible sheet, a true ±15 m grid, a contrasting labeled vector palette and a small origin mark. The player rotates directions with cycle buttons and physically seats or releases the second rail without losing its location. This makes the head-to-tail construction more visible while preserving the independence of the coordinate reference. The instrument no longer reveals where the clues are found: students must discover the measurements and explanations in the environment and can revisit them in the journal. These changes address observed usability issues rather than establish measured learning gains. The scientific model and four reference conventions remain the same.

## v0.2.04 — Crown workspace refinement

A further playtest showed that precision controls need room to operate, and that a long receipt competes with the graph for vertical space. The workspace was widened, the registers separated, and the completed record moved across the full lower width. The grid was narrowed to a twenty-meter square so the physical vectors occupy more of the graph while the scale remains mathematically exact. These are presentation improvements rather than changes to the course-aligned investigation. The mobile layout retains the option to scroll rather than shrinking controls excessively.


### Survey Floor: from a bearing to a three-dimensional displacement (v0.2.05)

The second playable investigation extends the same survey, rather than introduce another unrelated exercise. The student moves down the fixed stair, explores an asymmetric instrument suite and acquires a horizontal range and a signed elevation from a gallery. The scope rotates toward a reference mark, giving a mathematical azimuth measured counterclockwise from the east axis. A separate sighting latch records the observation. Students apply the polar-to-Cartesian relationships described in PHYS 2425 Chapter 2 (x = r cos θ, y = r sin θ), recognize the quadrant, and transfer the signed elevation into the third component. The live carriage shows the plan and vertical projection separately; the player uses three fixed-decimal registers with independent signs. This choice directly addresses confusion between horizontal range and three-dimensional magnitude, as well as incorrect positive/negative component conventions. The verified B receipt includes magnitude and normalized direction without a second graded lock. The next floor will reuse A and B, creating continuity between vector representation and vector algebra.

The scientific gate is a physical action: register the sight and engage the carriage lever. The apparatus identifies a horizontal or vertical mismatch without disclosing a numerical answer. An optional archive record introduces provenance while Vale and Harlan offer competing yet scientifically plausible interpretations. The gallery supplies the observations, and the manual and instrument plate supply principles and conventions. Final photographic artwork and music remain deferred until the complete investigation route works. The current prototype is a schematic scope, not a full optical simulation. The two implemented investigations and their exported records provide a reproducible starting point for later faculty testing; no student learning results are yet claimed. The final clue-polish pass will remove redundant examples and explicit instructions that reveal a clue’s exact location.


### Supporting environmental puzzles and earned evidence (Chapter 2 development update)

A conventional vector problem supplies the measured range and elevation immediately. The Survey Floor instead places these behind shutters in the Observation Gallery. A small optical mechanism asks the student to redirect a lamp through two adjustable mirrors to a receiver. The visible light path and receiver indicator establish a physical explanation for why a lever is initially inoperative. Once the light reaches the receiver, the lever exposes the measurements; the student observes and records them, and uses them in the bearing carriage investigation. The light-path interaction provides immediate environmental feedback and an intelligible reason for exploration. It is not a separate vector calculation or an assessed optics objective in University Physics I. It introduces variety and agency while preserving the main chapter's alignment with PHYS 2425 Chapter 2. The design generalizes to other chapters: evidence should be earned through short, physically motivated actions, followed by a scientific model and experimental verification. The benefit to engagement and learning is a design hypothesis, not yet measured by student testing.


### Refining supporting mechanisms (v0.2.06)

The supporting optical challenge was expanded to three reflectors because direct manipulation is a stronger fit for an adventure than a row of switches alone. Sliding a mounted reflector and turning its handle makes beam geometry legible, while snapped positions and accessible buttons keep the supporting task short. The beam is calculated from finite line intersections and the reflected vector, rather than drawn along a predetermined correct path. The dot-product reflection relation is an authentic connection to the vector material, although students are not required to solve an additional optics problem. The evidence is still the goal: once the receiver is illuminated, a separate lever releases the measurement shutter.

An alternative electrical mechanism routes a supply through selectors with one successful closed connection and visible dead-end contacts. That offers variety in future areas without requiring unintroduced circuit algebra. Both examples demonstrate a transferable pattern: restore transmission, operate the interlock, reveal evidence, then apply the course model. The circuit model is a developer prototype, not an additional implemented chapter investigation.

### Chapter 2 development continuation — Drafting Floor (v0.2.07)

The third investigation addresses the familiar task of adding and subtracting displacement vectors. The earlier instruments produced two independent survey records; instead of entering those values again, students carry the verified records forward. The third record is inaccessible until the player restores a circuit maze and operates the drawer release. This supporting task is not a second course calculation: it gives the player an authentic reason to search for measurements. A fixed 25 × 25 board with spatially dispersed switching controls encourages tracing, examining and testing. The circuit has a single working route; incorrect branches appear plausible but contain interrupted contacts. In engineering terms, the puzzle tests continuity rather than current magnitude or resistance. The electrical return path is present, and the receiver does not energize until the full loop is closed.

The drafting table converts the abstract graphical vector-addition method into a physical manipulation: students translate strips without changing their lengths or orientations, attach each tail to the prior endpoint, and set the signed three-axis resultant. A separate elevation register emphasizes that vertical displacement can cancel even when there was motion upward and downward. The verified original and revised survey traces have equal lengths yet differ in direction, setting up the later dot- and cross-product investigation. This is a direct application of the component and geometric addition/subtraction material in PHYS 2425 Chapter 2. The differing traces create a narrative question about the amendment rather than establishing one witness as correct. The current playable release ends at the ground landing; final photographic art, music, and evaluation with students remain outstanding.

## Chapter 2 refinement — measurement language and feedback (v0.2.08)

Playtesting revealed that a straight horizontal ruler labeled “horizontal range” was naturally interpreted as the x component. The measurement was reframed as the magnitude of the plan-view vector; a diagram shows the x–y plane and its projections, while the handbook supplies the sine and cosine relationships. The azimuth now uses whole-degree cylinders for new expeditions and the signed components are noninteger readings. The underlying calculation remains a single application of trigonometry. The compact workspace and corrected landing orientation reduce navigation and interface friction rather than changing the learning objective. Since the survey is cumulative, the third vector was recalculated to preserve the original planar resultant and the planned comparison on the next floor. Existing checkpoints retain the original measurements. These are design and functional-test results, not evidence of improved learning outcomes.


## Chapter 2 refinement — movement and spatial reasoning (v0.2.09)

The first correction to the Survey Floor arrival was insufficient: both adjacent rooms pointed forward to one another. This illustrates why a fixed floor plan needs a camera and reciprocal-door contract in addition to connectivity. The corrected descent preserves the same educational sequence while allowing players to advance naturally and retrace their steps. The deliberate Drafting Floor circulation loop remains. No change to the scientific tasks.

### Refining the Drafting Floor (v0.2.10)

Playtesting revealed that the original drafting apparatus unnecessarily required students to place A before B before C, even though the underlying vector sum is commutative. The revised apparatus permits any vector to start the construction, and the intermediate path and elevation profile change with the chosen sequence. The red resultant is directly draggable, as in the datum investigation; its horizontal components synchronize with the numerical controls. To avoid reducing the experience to dragging an arrow, the live ledger explicitly shows the ordered signed component expressions and the student's current prediction. Verification still requires the correct numerical result and recovered evidence. A verified trace can be rearranged to compare all six permutations without undoing progress. The historical route is not changed by the mathematical exercise. A more compact three-column workspace uses the previously developed cylinders, receipt and pointer system. This illustrates how playtesting can reveal an interface constraint that contradicts a course learning objective; the redesign makes that objective part of the gameplay. Learning outcomes remain to be assessed with students.


### v0.2.11 — drafting input reliability

A further playtest exposed an intermittent failure when switching from graphical manipulation to fine numerical adjustment. This reinforced the need to test the whole observation–prediction–verification sequence in a single interaction, including interrupted gestures. The model remains exact; the interface now explicitly commits the displayed prediction at trial time.

### v0.2.12 — Comparing two directions and completing the main route

The Ground Floor comparator turns vector products from an algebra exercise into a scientific decision. Students bring the two reconstructed survey traces to a shared datum, calculate the dot product and scalar projection, use the cosine relationship for their included angle, and calculate the oriented area and normal of the cross product. Dragging the projection and angular pointer gives a visual approximation; the mechanical registers require the evaluated numerical predictions at the stated precision. The calculation ledger presents expressions but not answers until verification. Unlike vector addition upstairs, changing the operand order now reverses the cross product. A post-verification demonstration makes this contrast explicit without invalidating the original evidence. The mathematical comparison supports the plot: two records can have equal magnitudes and still disagree in direction. That fact cannot establish the motives or responsibility of either scientist. The certified result releases the official road; the later alternative tunnel remains optional. This completes the common Chapter 2 gameplay prototype, not a demonstrated classroom learning outcome.

### v0.2.13 — teaching decomposition through instruments

Playtesting showed the single Ground Floor comparator required the student to manage too many calculations and unfamiliar controls at once, while neighboring rooms were underused. The redesign distributes the same PHYS 2425 vector-product problem among a projection bench (dot product and orthogonal resolution), angular comparator (triangle and inverse trigonometric functions), and area integrator (cross-product magnitude and ordered normal). Certified paper tickets carry the intermediate measurements into later apparatus. The player learns that intermediate results are useful physical records rather than transient answers. One guard digit is retained through the computational reduction and the final report uses three significant figures. The geometric and component area methods agree at this resolution. The scientific notes model narrative mathematical writing: Vale explains calculations to himself, with inline equations as punctuated parts of sentences. The paper surface is independent of live text and MathML, making clues maintainable and responsive. The separate satchel Tickets menu avoids a long wall of receipts. This is a design rationale based on playtesting and course content, not a claim of measured learning improvement; assess time and outcomes in a student pilot.

### v0.2.14 — Optional application and clearer scientific writing

The three-part Ground Floor investigation worked in playtesting but the mathematical notes and ledger needed a more legible hierarchy. We retained explanatory first-person prose with properly punctuated expressions, reduced the math scale and separated known quantities from method and reporting precision. Students see the standard inverse tangent relationship appropriate for the acute included angle, rather than the programmatic function used internally. The final oriented-area instrument uses independent geometric and angular checks, distinguishing magnitude from direction.

The optional passage uses prior vector skills in a new setting: after choosing to recover Vale’s retained survey, the player encounters an environmental obstruction and resolves a separate three-dimensional displacement. This reinforces signed addition, the distinction between distance and displacement, and the idea that a calculated result identifies a physical mechanism. The narrative choice changes available evidence, not academic credit; both routes share the four mandatory investigations. The fixed map is preserved, with the underground landing viewpoints corrected before artwork production. Actual learning effectiveness and time-on-task require student assessment.

### v0.2.14-hotfix.1 — Consistent physical interaction

A playtest identified a misleading disabled hatch control after surface-route completion. Reusing the existing object pickup pattern reinforces the affordance learned in the Arrival Hall. The service lock distinguishes scientific certification, possession of the key and the route commitment. An explicit reconsideration action at the demo boundary supports testing both routes without repeating the same scientific work; the original decision remains documented in the journal.

### v0.2.15 — Making visual affordances actionable

Playtesting revealed that the shaft’s large knobs appeared usable but were merely illustrations. They now allow coarse physical adjustment in either direction, with exact numerical cylinders for precision. Both interfaces share the same signed component state and checkpoint. This reinforces decomposition into coarse graphical estimation, component calculation and precise verification. In parallel, the tower’s documents were refined to distinguish a single worked example, general method, neutral provenance and competing witness claims. Hints support each stage without requiring extra calculations or naming hidden clue locations. These are design improvements; learning outcomes and completion time still require student evaluation.

### v0.2.16 — principal artwork and readability

The first principal artwork pass (v0.2.16) separates visual production from simulation: one generated receiving hall and eleven reproducible textured 3D environments provide registered door and apparatus anchors; shutter and drawer alternatives and live ticket indicators follow the verified model. This initial pass had not yet reached the intended photographic standard; the completion pass below replaces its intermediate plates. Enlarging handwritten prose while keeping equations independent addresses the reading difficulty observed in playtesting without changing content. Testing actual hotspot centers prevents an attractive image from breaking exploration.

### v0.2.16 — completed principal artwork pass

The eleven intermediate 3D rooms and two alternate state assets were replaced by individual photographic-style game environments using the registered layout as the composition reference and the receiving hall as the visual benchmark. The Crown’s clerestory dome and compass floor, Ground Floor’s stone vault and ticket reader, Warden’s book-lined office, storage racks and relay cabinet give the scientific facilities more distinctive character. The mechanical and mathematical layers remain programmatic; the photographs establish physical context without encoding answers. The unchanged four common investigations and optional underground departure retain their original scientific and checkpoint contracts.

## v0.2.17 — spatial credibility and inquiry
Photorealistic artwork must also be credible as an explorable physical facility: the route is represented by an unobstructed door and accessible walking lane, not merely an invisible clickable region. The Survey Floor now offers a reciprocal gallery circuit without additional required steps. Reading scientific and historical documents is a deliberate act of environmental discovery; opening furniture does not automatically disclose the evidence. Heavier offline handwriting keeps the character voice while supporting contemporary students' reading and live scientific notation.

## Chapter 2 final content milestone — v0.2.34
The 42-room Cartography Tower is complete in scope: datum, bearing, traverse, and three-stage vector comparison; optional underground escape; context-sensitive discovery, tickets, tactile feedback, original regional music and localized effects. The final pass removed twelve redundant evidence hotspots without changing any physics or route gate. The design lesson is that distinct evidence, purposeful scenery, and independent corroboration are more valuable than raw clue counts. 170 automated regressions pass; student pacing and learning outcomes, physical-device use, browser visuals/audio and deployment remain unverified. Next: design the Museum of Motion with two converging entrances; Chapter 4 remains frozen until Chapter 3 is complete.


### v0.3.32 — Wayside register and references

The cumulative review now offers concealed symbolic notebook references and an independent units cylinder, allowing representable incorrect predictions without revealing answers. These are intended learning and UX benefits, not measured learning gains.


### v0.3.33 — Photographic railway mechanisms
The railway actuator now reuses a photographic handle with a registered rotation, responding to the real interlock rather than adding a separate action button. This maintains the tactile mechanical metaphor.


### v0.3.34 — Level-track and acceleration refinement
The visual refinement distinguishes recorded time stamps from continuous motion, strengthens tactile grip cues and retains the existing optional comparison between average and instantaneous velocity. Intended to reduce operational friction without reducing scientific reasoning.


### v0.3.35 — Drop and synchronization presentation
In the final timing investigations, physical apparatus feedback makes the measurement events legible without replacing the reasoning. The drop clocks latch independently at contact; the shutter witness persists at the event position even when the carriage continues. The reconstruction establishes a current experimental mismatch, not historical causation.


## v0.3.36 — Museum interaction and narrative review

The Museum now prioritizes manipulating a visible mechanism over duplicate selector menus. The photographic chart recorder separates fixed plate, lid, crank and exposed strip from deterministic trace samples. Gold certificate collection makes the physical reward distinct without guiding the scientific solution. These are design intentions and regression observations, not measured student learning outcomes.


## v0.3.37 — Railway and coastal continuity

The railway stage extends environmental discovery into transportation machinery. The v0.3.37 revision makes points, socket and latch the controls rather than duplicate abstract buttons. The damaged timetable preserves the scheduling clue while suggesting abandonment. The historical reel preserves the earlier corridor order without converting historical testimony into proven cause. The dawn grade retains the station geometry. These are implemented design choices, not measured student learning gains.


## v0.3.38 — Recorder and audiovisual refinement

The v0.3.38 playtest corrections connected the observable physical release to the modeled incline run and printed recorded positions, removing the misleading blank paper. Detent feedback was reduced from pointer-sample repetition to changed committed gestures; this is intended to improve tactile credibility, not an empirically measured learning benefit. Automated playback verification does not replace human listening.


### v0.3.40 — Museum acceptance candidate
Current implementation and narrative consolidated; no new historical claims or runtime changes. 251 Node tests; 130 scene and 150 apparatus viewport cases; actual prior-route and earlier-chapter browser regressions passed on identical runtime. No student/device/listening or complete rights approval. See RELEASE-0340.md and ACCEPTANCE-REGISTER.md for current acceptance evidence. Design lock deferred; no post-lock audio or Chapter 4 science until approval.

### v0.3.41 — Audio consistency across the earlier adventure

The creator approved the Museum content and requested the deferred Unit 1 sound pass. The same quiet digital-output protection now governs the early rooms, while ambience differentiates the archive, workshops, roof and tram. Regional scores stay continuous within regions. Local mechanical cues follow actual machine state and changed gestures, rather than pointer sampling. Existing audio was measured and reused; no scientific puzzle or story was reopened. The intended effect is better immersion and less distraction, not a measured educational outcome. See EARLY-AUDIO-341.md for tests and independent acceptance limits. Chapter 4 remains separately gated.

### v0.4.00 — Coastal Signal Station design foundation
Chapter 4 modernization begins from the tested prototype, not a new numerical model. Fixed design topology, context-dependent measurement contracts and physical arrival/resume distinction address architectural and state continuity. Three title-based changes establish the intended pre-reveal narrative while preserving the earlier witness claims. The proposed Unit 1 climax and eastward landing remain development targets, not shipped revelations. No measured student outcome.

### Delivery record — v0.4.01

Coastal Navigation and Survey Office. See `Chapter-04/RELEASE-0401.md` (relative to Design) for implemented scope, tests and remaining limitations. Author-only endgame remains separate from playable evidence.

### Delivery record — v0.4.02

Flight Timer, Speed Bench and Certificate Tabulator. See `Chapter-04/RELEASE-0402.md` (relative to Design) for implemented scope, tests and remaining limitations. Author-only endgame remains separate from playable evidence.

### Delivery record — v0.4.03

Capsule Launcher and Optional Prediction Ledger. See `Chapter-04/RELEASE-0403.md` (relative to Design) for implemented scope, tests and remaining limitations. Author-only endgame remains separate from playable evidence.

### v0.4.04 — Instrument interaction and registration

Creator playtesting identified misplaced targets on the zoomed station approach and cylinders that reverted illegal intermediate digit combinations. The corrective pass registered targets in the actual image space, reorganized the survey display and separated editable mechanical drafts from accepted numerical settings. Roof and helm workspaces were included in the wider audit. These are observed engineering improvements, not measured educational outcomes.

### v0.4.05 — Station UX consistency

The full station UX review demonstrated why mathematical hit testing does not establish visual correspondence. The roof specification targets were consolidated on the actual photographed brass plate, preserving both records. Scene-local return and turn controls, manuscript notation and a protected coastal sound mix make Chapter 4 more consistent with the earlier adventure. No new physics or historical claims were introduced; no measured learning outcome inferred.


### Delivery record — v0.4.06

Eastward Ferry and Island Landing. See `Design/Chapter-04/RELEASE-0406.md` for implemented scope, actual tests and remaining limitations.


### Delivery record — v0.4.07

Expedition Folio and Unit 1 Climax. See `Design/Chapter-04/RELEASE-0407.md` for implemented scope, actual tests and remaining limitations.


### Delivery record — v0.4.08

Production Scene and Travel Polish. See `Design/Chapter-04/RELEASE-0408.md` for implemented scope, actual tests and remaining limitations.
