# Developing Physics Quest: The Lost Laboratory

*A running account for faculty interested in designing a course-aligned scientific adventure*

**Edition:** v0.2.04; Chapter 1 implementation complete as a development baseline, Chapter 2 Crown pilot playable and remaining floors planned, Chapter 3 concept, Chapter 4 standalone prototype. This is a living account, not a report of demonstrated learning gains. Update the introduction, overview and appropriate chapter section after every chapter release. Earlier design choices are retained to explain the development process; proposals are clearly labeled.

## 1. Introduction and motivation

The project is a first-person, point-and-click investigation game developed as a companion to [PHYS 2425: University Physics I](https://saturnaxis.github.io/IntroPhysics/home.html), a calculus-based introductory physics course. Its central motivation is to give students a reason to use physics in a setting where a measurement or prediction has a visible consequence. In a traditional problem, students are told the relevant information and asked to calculate a quantity. In the game, the challenge begins earlier: they must recognize what a machine needs, identify relevant measurements among local records, choose an appropriate physical model, operate the apparatus and interpret the result. Correct physics restores part of the environment rather than merely returning a correct-answer message.

Myst and The House of Da Vinci serve as design references for spatial exploration, tactile devices and clues embedded in the setting. They are references for interaction and atmosphere, not a source of copied game content. The fictional conflict between Harlan and Vale gives the scientific investigations a reason to continue. The player awakens before a dormant portal, finds competing historical accounts and restores an abandoned research network. A credible explanation must be built from evidence, not from allegiance to either character. This mirrors a broader purpose of physics instruction: distinguish an observation from an inference, justify assumptions, test predictions, and revise an interpretation when a measurement contradicts it.

The intent is for a chapter to fit an approximately 45–60 minute first playthrough without an enforced time limit. The game is a supplement to the course, not a replacement for lectures, written problems, laboratories or quantitative practice. The Research Journal and trial exports create opportunities for follow-up explanation and verification. Individual investigation codes provide repeatable scenarios where implemented; the game is not a secure examination system and does not transmit grades. These are design goals and technical features, not evidence that the game increases learning, engagement or retention. Classroom evaluation remains to be conducted.

## 2. Overview of the remaining sections

| Section | What a faculty reader will find |
|---|---|
| 3. General production method | A reusable sequence for turning a course topic into a playable investigation |
| 4. Technology and building | What the code does, how to run it locally, and why the offline design was chosen |
| 5. Chapter 1 and prologue | Implemented example: measurement, units, physical restoration, story, art and lessons learned |
| 6. Chapter 2 | First playable datum investigation and the planned remaining tower and branch |
| 7. Chapter 3 | Conceptual direction: one-dimensional motion and experimental timing |
| 8. Chapter 4 | Existing earlier prototype: simultaneous components of motion and a model-to-trial sequence |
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

## 6. Chapter 2 — Cartography Tower (v0.2.00 pilot)

The second chapter accompanies [PHYS 2425 Chapter 2: Vectors](https://saturnaxis.github.io/IntroPhysics/Chapter02/vectors.html). The planned sequence begins at the Chapter 1 tram landing and descends through four varied floor layouts. The linear Crown, asymmetric survey suite, drafting loop and departure hub follow the spatial lessons of the Instrument House. The fixed map and machine-readable topology precede asset generation. The [local design package](Chapter-02/README.md) contains all proposed numerical values and evidence.

The four principal investigations reuse a single historical survey, rather than ask disconnected exercises. The datum table distinguishes distance and displacement and establishes graphical vector addition; the bearing scope resolves signed Cartesian and polar components including elevation; the drafting table reconstructs a traverse using head-to-tail addition and an elevation register; the ground-floor comparator exposes dot product, projection and signed cross product. The original and revised displacement vectors can have equal magnitude but different orientation. This is a physical discrepancy, not proof of intentional falsification. Both exits require the same core results. Harlan's official records lead over land; following Vale's instructions uncovers a survey vault and an unstable tunnel, where a collapse forces a short, forward-solvable escape based on a separate vector traverse. Neither route constitutes a faction choice or unequal assessment. The narrative branch applies the course concepts to a different context without requiring every student to play a longer route.

The v0.2.00 implementation starts with a graybox datum mechanism and fixed seven-location Crown-to-Survey-landing slice. Students compare a path with the displacement joining its endpoints using perpendicular calibrated arrows, a movable compass plate and a sight arm. The common scale and displayed precision make the result independently checkable. Direct dragging and precise typed alternatives act on the same model; a blocked clamp identifies the mismatch rather than penalizing a student. A successful trial produces an evidence record and releases the descent, providing the tangible consequence of the vector construction. The surrounding manifest and competing notes give the datum a reason to exist: a common coordinate reference is necessary before judging two surveys. Later releases add each floor's investigation, the alternate route, lore, final artwork, music, sound and reactive animation. The pilot passed model tests and embedded browser interaction checks at desktop and two mobile sizes; this is not a classroom assessment. Proposed first-play budgets are about 51 minutes for the overland route and 59 for the tunnel; these are estimates only. At Chapter 2 release, replace this proposed account with implemented room/mechanism choices, changes from the design, actual test outcomes and any student feedback. Retain the original chapter design contracts as useful provenance.

## 7. Chapter 3 — Museum of Motion (concept)

This area is planned as a museum/library with a Renaissance-style inventor's workshop. Its source topic is motion in one dimension; the precise mapping to the course notes and scientific models will be established during Chapter 3 design. The earlier concept uses a straight test track or incline, a position/time record and the prediction of a trigger-line crossing to examine the disputed carriage timing. The two Chapter 2 exits should converge early at a common experimental task. A proposed calibrated timing module connects to Chapter 4; the historical trigger-delay explanation is a hypothesis, not yet settled canon. No chapter map or playable prototype is claimed. See [Chapter 3 concept](Chapter-03/README.md).

## 8. Chapter 4 — Coastal Signal Station (earlier standalone prototype)

This chapter was prototyped before the complete opening campaign, making it a practical reference for translating prediction into experiment. It is independently playable in the current build, but the campaign connection from the museum remains a later task. The source material is [Motion in 2D and 3D](https://saturnaxis.github.io/IntroPhysics/Chapter04/motion-in-2D-3D.html). The survey office establishes receiver displacement from a coordinate origin. The test laboratory asks for a horizontal shot's flight time and a speed comparison against its landing range, then passes both receipts to the station computer. The launcher uses independent horizontal and vertical kinematics to predict a speed and deliver a capsule to the receiver; the finite receiver tolerance and descending trajectory are part of the physical acceptance. The ferry control applies vector relative velocity to compensate for current. Optional roof instruments investigate three-dimensional range and circular motion. These are connected practical tasks, not unrelated questions.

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
