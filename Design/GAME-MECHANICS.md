# Shared game mechanics and interaction contracts
Baseline v0.1.75. Detailed examples and accessibility rules remain in [STYLE-GUIDE.md](STYLE-GUIDE.md). This is the game-wide behavioral reference, not an alternate implementation. Source paths are repository-relative.

## Core gameplay
The player explores a first-person fixed viewpoint, inspects objects and documents, makes a scientific prediction or adjusts real controls, commits a trial, observes the response, records a verified result, then moves on. No reflex challenge, quiz-room lock or punitive failure. When a mechanism cannot move, explain the unmet physical prerequisite, preferably beside the control. Wrong settings are recoverable; preserve inputs and evidence. No invented calibration factors or undisclosed constants. The apparatus should be usable without reading the course website or executing code. The course supplies conceptual grounding; essential quantities and operational clues live in-world.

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
| Books, plaques, notes | `src/js/arrival.js`, `src/js/station-content.js`, shared `src/assets/paper/` | Legible live text, worn physical surfaces, colored bindings, 3 local clues per subarea: operation, physics, data; separate claims from observations |
| Restoration and route interlock | `src/js/house-extension.js`, `src/js/rooms/` | Set verified flag only after valid trial; drive artwork, sound, locks and receipt from same state. Reopen restored machinery without replaying startup |

## Scientific model
Use pure deterministic functions (examples `src/js/instrument-model.js`, `src/physics.js`), with stable investigation code and scenario version, independently computed fixtures and rejection of nonfinite/invalid inputs. Specify assumptions, coordinate conventions, integer ticks or significant figures and acceptance criteria. Read displayed measurements as model inputs; no false precision, resolution ≠ standard uncertainty. Record units. Tests include negative cases, endpoints, retries, reopened state and conservation/geometry as appropriate. Python or Jupyter verification can extend the assignment after play; not a required game lock.

## Narrative, journal and assignment
Historical evidence is not automatically fact. Player observations, experimental results, historical claims and personal notes retain distinct categories. Clues use stable IDs; no fabrication of discovered records on checkpoint load. Progress is local, portable JSON checkpoint, Markdown journal and chapter-specific CSV where available. Campaign and independent assignment saves remain isolated. Unit 1 restores infrastructure; it cannot award portal cores. Keep route choice separate from scientific competency. Student record export is not secure proof of individual work; instructors can pair it with explanation/reflection. The game does not submit grades or telemetry.

## Presentation and lifecycle
Mobile investigation dialogs adapt width/height, keep critical controls accessible, and retain scrolling only when needed. Reduced motion preserves visible final outcome. Essential feedback is visual/text as well as sound. `src/ambient.js` owns the shared mix: localized ambience and sustained machinery on Ambient, finite cues on Effects, score on Music; default 10/20/5%, source-level gain, smooth fades, one loop per active state, pause/mute/visibility handling, no new persistent audio settings. Inspect existing sound before adding a recording. Use low-volume regional music, not a separate track per puzzle. State-dependent sound and photographic moving layers reinforce causal feedback. Do not put generated values or scientific scale text into artwork.

## Release acceptance
Read [DEVELOPMENT.md](DEVELOPMENT.md) for actual build and testing procedures. Test numerical models, topology, gates and backwards checkpoint parsing; desktop and mobile interaction, keyboard, reduced motion, journal/export, audio lifecycle and offline assets. Verify both independent and campaign routes, old chapters unchanged, clean vs overlay build. Use the chapter puzzle contract to record tests and explicit exceptions. First-play target 45–60 minutes per chapter, including retries; actual timings require student testing.

## v0.2.00 Crown pilot additions

The shared title, route-map and journal interfaces dispatch to `Cartography` (model) and `ctState` (progress). Standalone checkpoint envelope 5 is distinct from the historical versions; embedded campaign v4 carries the optional `tower` record. Pointer movement and keyboard/typed controls change the same calibrated instrument state. Rail tail snaps to the first endpoint; the sight grip can be dragged and the angle/length set at displayed resolution. Successful datum clamp records one verified A receipt, retains settings, and gates S43; the North Landing is a pilot boundary, not chapter completion.

### v0.2.01 datum controls
Reference cycle applies a passive cardinal basis rotation to relative angles. World-fixed rail directions and canonical evidence remain unchanged. The blue rail supports live pointer movement and snap seating; the two sight dials reuse bindDialPointer, fine step controls and keyboard/typed fallback. Discovered local documents may be reopened inline. Verified datum allows reference comparison but prohibits apparatus changes.


## v0.2.02 — Three-digit sight registers

The Crown sight registers use three independent combination-lock digit cylinders and a movable decimal point. Tap to advance, swipe vertically to increment/decrement, or use arrow keys or a digit key. Decimal placement cycles through X.XX, XX.X and XXX; leading zeros are intermediate settings, not additional significant figures. The two final readings use three significant digits (length 10.0 m; azimuth 53.1°, 323°, 233° or 143° in the four cardinal frames). The apparatus explicitly rejects out-of-range registers. Direct sight manipulation updates the same registers. Verification accepts the correctly rounded reading for the chosen frame and retains compatibility with legacy tenth-degree settings; on sealing, the arm seats at the canonical recorded direction (53.1° from east) and later coordinate changes display three significant digits without changing the canonical record. This preserves existing checkpoints and all later survey inputs. The historical component record remains unchanged. No new artwork or Survey Floor gameplay is included.

## v0.2.03 — Crown usability refinement

The existing `joined` state now serves as the Rail II latch. `seatRail` seats the tail on Rail I’s tip and is idempotent; `releaseRail` preserves the current physical tail coordinates while allowing drag. `cycleRail` changes the chosen direction by 90° and preserves the locked head-to-tail relation. Legacy joined checkpoints open latched; no schema change. The board and buttons share state, and the reference toggle preserves world-space geometry.

## v0.2.04 — Crown workspace refinement

The Crown sight registers retain the same independent digit and decimal controls. This release changes their presentation and graph range only. The receipt spans both workspace columns; the frame button still updates the verified readout. Saved rail coordinates are preserved on opening and a free rail can be repositioned inside the new visible bounds.


## v0.2.05 — bearing scope and signed carriage

`Cartography.bearingSource`, `bearingResult`, `sightTrial`, `bearingTrial`, and `bearingSettingsValid` implement the deterministic P2 measurement. The scope rotates from pointer input or 0.1° combination cylinders, with a small near-fiducial snap. A separate sight latch captures azimuth before the carriage can verify. Three component registers retain fixed decimals and independent sign toggles; the plan and elevation drawings respond to values. On verification, record `ct-bearing-v1` once and release S32. Envelope 5 and campaign envelope 4 are preserved; `Cartography.upgrade()` initializes missing optional bearing state and extends `done` to two flags; `validate()` rejects unverified lower-floor access and invented verified results. Prior notes, entries and room are preserved. P1 remains unchanged.


### Evidence gate / optical relay pattern

Model an evidence gate as distinct state from the main investigation. Use deterministic pure functions for actuator positions, transfer condition and latch; rendering and accessibility state must reflect the same model. Failed activation returns local feedback without corrupting settings. Successful activation is idempotent, persists across checkpoint import and room transitions, and unlocks actual evidence. A manually activated lever should remain separate from power alignment so the player observes cause and effect. Keep data disclosure and main acceptance gates consistent. Do not count a supporting interaction as a principal scientific investigation. Provide accessible button/digit controls and immediate feedback. Test every discrete actuator combination, blocked lever, successful activation, reopening and older-checkpoint defaults. Chapter 2 implements this with `relayInitial`, `reflected`, `relayPowered`, `turnMirror`, `openRelay`, `relayValid` and the optional `relay` state in `Cartography`; old Crown saves initialize it closed. Opening the shutter permanently exposes the two Survey B scales within that expedition and is required for carriage verification. The mirror orientations are frozen once the shutter is opened; a subsequent puzzle may choose a different latch policy if mechanically justified.
