# The Lost Laboratory area style guide

Last reviewed release: v0.4.24

**Scope:** whole-game standards. Read [GAME-MECHANICS.md](GAME-MECHANICS.md) for shared behavior, [DEVELOPMENT-MAP.md](DEVELOPMENT-MAP.md) for sequence, and each chapter’s local style sheet for departures from these defaults. Chapter 1 and 4 examples below are intentionally retained as detailed reference implementations. Chapter-specific decisions do not override accessibility, numerical accuracy or saved-state invariants.

Use the Instrument House (Chapter 1, v0.1.75) as the primary reference for new areas: its connected architecture, integrated photographic apparatus, cursor navigation, documentary clues, and responsive investigations. Keep the Coastal Signal Station (Chapter 4) as a reference for prediction–test investigations and precision-consistent numerical models, not as a reason to revert to its earlier artwork or interface conventions. Let each new location bring its own architecture, weather, materials, and sound. This guide is cumulative: the detailed standards below are retained deliberately to reduce rediscovery during Chapter 2. Planned work is explicitly labeled; it is not a claim that the current build already implements it.

## Visual integrity acceptance gate (v0.4.15)

- Register transparent targets to the final artwork, not the surrounding viewport. Test actual computed rectangles, including focus outlines, against the visible object in locked and released artwork. Explicit positional overrides must supersede legacy top/right/size declarations. No overlap between direction, apparatus and centre-bottom Back targets; no target may extend beyond the visible scene.
- A bound book is a physical object: reserve the cover, binding/gutter and outer paper margins using the artwork's safe areas. Inspect every spread, not only the first. Use readable type and full page height; increase leaf count before shrinking text. Desktop/tablet spreads must fit without vertical scroll or clipping; use single-leaf paging on narrow/short displays. Extreme zoom may scroll for accessibility, never hide content. Use a sepia scientific sketch above the explanation on the left reference leaf; avoid empty ornamental space and redundant continuation headings.
- Vale-authored notes, loose letters, working copies, notebooks, and personal logs use the existing ValeHand face; retain printed type for institutional records. Colored edges identify Vale's books. Mathematics remains native, upright mathematical typography: group each block with a MathML mrow, preserve fractions, superscripts, full parentheses and axis/sign conventions. Inspect the rendered expression, not only the source; it must stay within its page's safe area.
- Apparatus layout: make the plot dominant. Group the measured values, prediction inputs and operating grip into a single compact row beneath it when the plot requires full width. Label the intended observation and the quantity the player controls. Keep results visible near the graph; no redundant textual actuator button. Narrow displays may stack.
- For every physical lever, inspect motion before the trial, while the trial runs and at the result; motion must not wait for a receipt or accepted solution. Drag previews without changing the model; incomplete, wrong-direction and cancelled drags return to rest. Click/tap and keyboard alternatives visibly move the same grip before the existing validation. A true interlock blocks actuation; avoid duplicate events and stale pending actions when a dialog closes. Preserve focus, reduced-motion support and the original scientific contract.
- Release gate: inspect artwork and prior-player screenshots, record each target/control and authored document, run real viewport screenshots and actual control interactions when available, plus automated puzzle/checkpoint tests. Clearly distinguish code/fixture checks from visual human acceptance. Do not mark a release visually accepted if the browser or full media was unavailable.

## Fixed apparatus workspaces and page-turn navigation (v0.4.17)

- Reserve two permanent rows when opening a graph-based instrument: wide apparatus and readouts above; ticket entry, numeric setting, physical lever, and receipt/result/collection columns together below. Reserve the receipt column in the initial, locked, invalid, successful and collected states. No modal resizing or moving of the controls when a receipt prints or is removed. On narrow displays, stack cells within the same reserved rows, allowing accessibility scrolling instead of clipping.
- A document's page-turn controls live outside the artwork. If the physical sheets carry page numbers, omit any visible duplicate page-range footer; announce the page range to assistive technology only. Keep both turn controls in stable positions, with unavailable directions disabled. All bindings must share the full-frame sizing of Vale’s roof log (including all four edges); color-only variants must never reset image size or position through a background shorthand. Inspect computed background geometry and every page, including blue printed handbooks and red Vale notebooks.
- Multi-part archival documents may use one leaf at a time with Previous/Next and arrow keys. Preserve sealed evidence, author identity, all existing clues and discovery gates; do not reveal hidden contents through page turning.

## Physical document fidelity (v0.4.18)

- Match the inspection presentation to the photographed prop: a ledger or bound transmission register opens as a real book with visible cover, gutter and paper edges; a loose letter, slip or receipt stays a loose sheet. Reuse the shared book reader and existing artwork. A single authored entry requires no page-turn controls or invented content on the facing leaf. Preserve the original author, evidence text and clue identity.

## Scene and route design

- Compose each view around a place the player can recognize and an object or route they can act on. Use a square image for rooms and close navigation views. Reserve wider scenes for establishing views where the setting needs more space.
- Show connected spaces from consistent viewpoints. Use doors, stairs, window views, lighting, and familiar landmarks to establish direction. A new transition view should clarify the layout or change the player’s perspective. One intermediate view is enough for a short climb or passage.
- Place invisible hotspots over the illustrated object. Give every hotspot an accessible name and visible keyboard focus. Keep the optional hotspot highlight in the Field Satchel. In the Instrument House, show movement direction through the cursor only; on touch use the same invisible scene hotspots and optional assistance.
- In the Instrument House, Back is the explicitly defined physical backward exit; preserve route history for checkpoint navigation elsewhere. Save intermediate locations so a restored checkpoint resumes at the same view. Keep instrument retries and clue revisits quick.
- Keep each scene’s main route and working surface legible on a narrow phone. Check hotspot alignment at both phone and laptop sizes, including cropped approach views. Keep statue inspection on the figures and their pedestals. Put trail guidance on weathered wooden stakes planted along the edges of the path, not in the walking lane. Integrate sign art with scene perspective, foliage and contact shadows; use faded cursive scribbles, never arrows or visible hotspot boxes. Keep the readable message and transparent inspection target separate from the art.
- When a repair opens a new route, name the destination and point to a recognizable door, stair, or hatch. Put instructions on the apparatus, a nearby discoverable clue, or the instrument’s readout or receipt. Keep room views clear of floating instruction boxes. Signal a locked door through its latch and an accessible announcement.
- In route maps, show the player’s position and the places already visited. Style the map as a field blueprint and preserve a readable list for navigation without the diagram.

- Use a single viewpoint per landmark when the next image would only repeat a crop. Preserve travel at meaningful reveals. A shorter return route may exist only if it is a physically consistent, mapped connection; never silently change the destination of an existing doorway after a repair or item collection.
- Provide three independently inspectable clues per playable subarea across its viewpoints. Assign stable evidence IDs and keep required measurements and operating cues at the apparatus or nearby.

## Art direction

- Start with believable materials, modest wear, and an identifiable source of light. The coastal station uses worn oak, cream plaster, aged brass, olive enamel, and cool ocean light.
- Carry prominent objects and lighting across adjacent views. Use a repeated window, doorway, or instrument to give the player a point of reference.
- Build instrument markings, values, status lamps, and accessible controls in the interface. Keep background art free of floating captions and generated lettering.
- Match the scale and contrast of physical traces to their scene. A beacon should sit on its receiver. Mask rain, mist, and repair effects to the relevant window, landscape, or mechanism. Keep repaired states recognizable under reduced motion and after checkpoint restore.
- Use higher-resolution art when it adds visible detail at play size. Preserve the framing of interactive objects and recheck their targets whenever art changes.
- Ground the title screen in the setting. The Arrival Hall illustration frames the starting choices with warm light and a compact brass title plate.

## Clues, books, and journals

- When an interlock depends on machinery in another room, establish the physical connection through an inspectable service document, labeled pipe/shaft, or other in-world evidence available before the gate. Local feedback identifies the affected system, not the sequence or numerical solution. Verify the remote dependency on a first visit and after checkpoint restoration.

- Use faded, lightly stained sticky-note artwork with small tears and worn or curled edges. Assign variants consistently by location, preserve clean central text margins, and render legible ink separately from the paper surface. Do not expose hidden clues or replace hotspots with visible boxes.

- Use the shared generated book, sticky-note and torn-paper assets; overlay real text and formulas. Never draw lined placeholder rectangles over discovery hotspots. Preserve keyboard focus and the optional highlight mode.

- Anchor click targets to painted furnishings or apparatus. Use the book spine, instrument face, or door hardware as the interactive object. Keep the scene free of floating rectangles that resemble generic placeholders.
- Present paper clues as legible handwritten notes a worker could have left on site. Use a natural voice, a modest paper edge, and a readable ink color. Use engraved brass for fixed ratings and specifications, and use stone for inscriptions.
- Open books as two facing pages with a visible center spine. Carry the binding color into the spread. Give manuals room to explain a mechanism and its controls. Let readers turn pages when a longer account warrants it.
- Record each distinct discovery once in the Research Journal and carry it through checkpoints. The red and blue books offer competing firsthand and official accounts. Use the brass loupe for optional secondary details while keeping essential readings plainly accessible.

## Puzzles and instruments

- Budget first-play time flexibly across adjacent chapters, including calculations and retries. Do not add mandatory navigation to polish a room. Keep optional discovery and uncertainty propagation independent of progression. Use specified instrument uncertainty rather than equating it to display resolution.

- Give the player a practical reason to take a reading or make a prediction. Place the coordinates, limits, or conventions where the player would find them in a working station, such as a specification plate, handbook, chart, or receipt.
- Use signed dials for adjustable settings and digit cylinders for fixed-place entries. Show units, sign conventions, and precision where the player enters the value. Support touch and keyboard, with direct adjustments and coarser steps where useful.
- Let players conduct a trial, observe the physical result, and adjust. Preserve the setting on a miss. Report where the trial differed from the target and keep the instrument easy to reopen.
- Show success in the room with a lamp, instrument response, receipt, or unlocked route. Record significant evidence and accepted results in the Research Journal. Reveal formulas as players discover them.
- Use materials that identify the instrument. The Instrument House uses wood frames with aged brass hardware. Coastal consoles use olive enamel. Draw mechanical pieces at a useful scale and show how gauges, gears, collars, and shafts relate.
- Make a physical sequence read from inspection through use. Show where a part seats, distinguish a bind from a loose fit, and tell the player where to take a usable part. Show carried parts in the Field Satchel and make an installation visibly affect the destination equipment.
- Give each instrument a coherent face with functional hardware, engraved references, and readable controls. Show electrical routing as continuous runs from feed to branch. Give moving machinery a visible point of contact and show optics through a bounded field of view.
- Tie decorative layers to the same state as the readout or control. Make the resting pose distinguish a partial fit, a jam, and a completed action. Keep measurements as selectable text or accessible output.
- Give rotary controls a draggable rim and keyboard equivalents. Label what a control changes in the apparatus. Show the selected line, gate position, or brake state where the player can verify it before operating the machine.
- Keep extensions optional when they deepen a topic without supporting the main route. Use the roof rotor and buoy scope as examples. Verify generated problems at the precision shown in the interface.

## Sound and interface

- Separate ambience, effects, and music. Use ambience to suggest exposure and distance, effects to confirm actions, and music as quiet background. Crossfade ambience where the player crosses a threshold. Keep the regional track playing across nearby views.
- The implemented v0.1.75 defaults are Ambient 10%, Effects 20%, and Music 5%; these are legacy baseline settings, not a proven good listening mix. Honor saved settings and allow each channel to reach 0%. v0.1.75 retains these defaults but rebalances internal source gains; subjective listening remains outstanding. Do not change Chapter 4 profiles as a side effect of tuning other areas.
- Use scene-specific source trims and filters referenced to the existing ambient/effects/music sliders. Browser code cannot read system volume; Chapter 3 has an isolated soft-knee digital sample-peak ceiling of approximately 0.20 full scale, independent of the three saved controls. Never claim this is acoustic SPL.
- Keep music continuous across related rooms; use deliberate silence and state-linked ambient beds during cinematics, stop stale sounds on scene changes, skip, reset and checkpoint restoration. Preserve non-audio evidence for every operation and do not derive scientific timing from sound. Measure source peak/RMS, retain source credits/edit ledger, and perform device listening tests before lock. After Chapter 3 is finished, audit prior chapters against this standard; preserve their locked content.
- Keep investigation tools in the Field Satchel and save, load, sound, and reset in the Menu. Return focus to the opener when a panel closes. Use in-game confirmations for replacing or clearing progress.
- Respect reduced motion and preserve the outcome of each trial when animations are shortened or disabled.

## Release review

Track remaining apparatus artwork and guidance placement in [DEVELOPMENT.md](DEVELOPMENT.md).

- Review this guide for every release. Fold changes to visuals, clue presentation, controls, navigation, sound, or accessibility into the relevant sections.
- Set **Last reviewed release** to the release version once the review is complete. If the release includes no style changes, advance the review version after checking the diff and changelog.
- Commit the updated guide with the version and changelog, then include it in the source package.

## Before releasing another area

- Trace the main route and each return path on a phone and a laptop. Check keyboard focus, touch targets, and the readability of plates and instrument values.
- Verify a failed trial, a successful trial, checkpoint restore, and the journal or data export. When there is an optional branch, check that it can be revisited after the main task.
- Check offline launch and playback with network access disabled. Retest the packaged HTML in an embedded preview. Keep media compact so the single-file build stays practical to share.

## Adventure-game interaction standards (Arrival Hall and Instrument House)

- Let players inspect rooms and dormant equipment before completing upstream repairs. Gate operation by the physical prerequisite, not by a room checklist. Keep necessary backtracking short and meaningful.
- Each major apparatus should have a close-up with at least one tangible manipulation: a cabinet, component, instrument reading, or mechanical control. Provide keyboard and touch equivalents; never require pixel hunting.
- Use physical inventory only for objects with a clear purpose. Derive carried state from collected, installed or filed flags; reopening and saving must not duplicate objects.
- Clues should supply distinct facts: physical evidence, model or convention, and operational constraints. Avoid documents that spell out every step. Keep explicit hints optional and all required data locally available.
- Let repairs change visible machinery and reveal occasional records or compartments. New evidence may complicate the story rather than prove a final cause prematurely.
- Keep Chapter 1 models limited to measurement, units, dimensional analysis and timing; the generator is a consequence of restoration, not a premature E&M assignment. Preserve exact displayed-precision acceptance.
- Preserve independent chapter saves and previous checkpoint migrations. Check failed attempts, early exploration, key and part persistence, successful physical outcomes, and optional discoveries. Keep README user-facing.


### Opening interaction polish

- Anchor drawer actions to the visible handle and keep collected objects absent from the drawer. Staked signs carry handwriting, never navigation arrows.

### Close-up and inventory continuity

- Reuse a collected object’s artwork in its source, inventory and destination. Use a scene crop when a new rendered close-up is not available; keep all dynamic indicators and controls accessible.

### Instrument scales and mechanical targets

- The main caliper scale and jaw travel use the same coordinate conversion. A precise digital reading is available; do not present a schematic scale as a calibrated vernier. Preserve keyboard controls alongside dragging.

### Physical evidence output

- Show accepted experiment records emerging from the apparatus. Keep the same readable values in the journal, and restore the paper state without rerunning the trial.

### Restoration continuity

- Persist environmental changes when the player revisits a room. Landing views should show distinct destinations without adding traversal steps; temporary reframings are not a substitute for separately rendered viewpoints.

### Closing sequence and packaging

- Travel animations have a skip path and reduced-motion equivalent. Do not add navigation screens solely for travel. Test actual Pages packaging commands, version marker, changelog and standalone build for every release.

## Interconnected discovery routes
- Each added room must offer a new perspective, a useful discovery or a shortcut, rather than an extra compulsory transition. Link visible doors to reciprocal routes; use edge turns only where the next view lies off camera. Keep return history persistent and preserve existing assignment checkpoints.
- Optional discovery puzzles should have a physical reason for their mechanism and reveal an object, evidence, or a new understanding of a system. Do not gate the physics exercises on optional discoveries. Provide at least three local clues per new room; use readable close-ups for all essential information.
- Generate unique environment art and crop only matching close-ups from it where appropriate. Keep controls and readable inscriptions separate from generated images. Test desktop and touch hotspot alignment and each route around a loop.

### Integrated apparatus artwork
- Use one working apparatus view instead of a decorative photograph followed by a separate schematic. Separate stationary surfaces from movable transparent photographic components; keep values, scales, accessible controls, and physics in code. Retain schematic diagrams only when they communicate distinct scientific information.

- When a shaft enters a collar, retain the original free-part image until the shaft emerges at the visible rim; then switch to a matching masked foreground layer so the shaft occludes the bore and rear lip. Keep blocked parts outside the shaft, and render completed states directly without replaying the trial.

- For rotating photographic components, use isolated transparent artwork and local pivots; avoid baked-in copies of moving parts in the housing. Illustrative gear teeth are not a source of quantitative measurements. Keep pulse counts and all readings live and calibrated.

- For presses and reference instruments, use one physical working representation: keep a selected tool out of its tray while at the specimen, place the moving die on its actual press axis, and preserve live numerical markings separately from generated material textures.

### Industrial equipment
- Show flywheels, pulleys, coupling and tool in one registered working view; preserve clearances and hide the tool before powered motion. Belt and pulley movement is illustrative, not a new quantitative model. Use physical lever artwork with readable live interlock labels and equivalent keyboard controls.

### Discovery mechanisms
- Use actual room-derived detail artwork as the working face. Extract movable hardware from the stationary image where possible so the same bolt or catch is not drawn twice. Match hidden hit regions to visible handles and hardware, preserve local clues, and reveal interior records only after the required physical state is reached. Carried tags and keys must be distinguishable.
- Keep related levers on the same panel with legible live state labels. A tool must not overlap indicators or remain engaged when powered machinery begins moving. Align scene hotspots to the actual painted equipment; do not leave obsolete photographic hero layers in the detail renderer or unused images in the manifest.

### Campaign narrative
- Keep geographic revelations gradual; Unit I restores infrastructure and recovers no portal cores. Preserve the difference between witnessed claims and measured evidence. Do not add mandatory lore collection or extra scientific steps.

- Summarize only inspected historical records at completion. Preserve checkpoint location and independent assignment progress. Display actual pulse frequencies as text; avoid rapid high-contrast flashing.

### Directional navigation
- Define each room's local forward, back, left and right destinations explicitly in `houseDirections`. Back is a physical exit rather than a route-history undo. Keep one invisible, scene-aligned movement hotspot per available direction; use the same up/down/left/right cursor artwork, with no permanent arrow buttons or surrounding navigation rails. Keep movement bounds separate from object bounds; preserve keyboard focus and optional hotspot assistance for touch. Arrow keys on the focused room activate the corresponding exit, not apparatus controls. Do not paint navigation arrows into backgrounds. Never reroute a doorway when progress changes. Equipment and clue hotspots stay separate from movement; retain locked-route prerequisites. Define the floor coordinates and reciprocal door ports in houseFloorPlan and houseConnections. Stair views have local forward/up and back/down directions; map vertical landing coordinates must align. See INSTRUMENT-HOUSE-MAP.md.

### Environmental artwork and source resolution
- Prefer standalone square source renders at native high resolution. Preserve exact framing and inspect every object region when replacing art. Never accept baked navigation controls or release posters as room art. Native-resolution restoration of legacy images is only an interim improvement, not a substitute for a new source render. At v0.1.74, all eight principal Instrument House backgrounds (including approach and rooftop tram platform) are native 1254 × 1254. The Clock Hall also has a cleared, matching running-state plate. Keep the actual interactive clock pendulum in the mechanism rather than overlaying a second bob on the room photograph.
- For transition views, restore available native detail without reusing identical stair scenes; keep landscape assets proportionate and remap inspection regions to the actual contained image. Lower staircase (519 square), middle stair (542 square) and crossing (717 square) are recovered older original art; roof stair (850 square) is a crop, not a full independent replacement. The boarding interior and the four 623-square discovery rooms remain legacy artwork. Tower landing is now a dedicated native 1254-square image (v0.1.72). These limitations are not a requirement to delay Chapter 2. The forward cursor hotspot is the single disembark control.

### Interlock feedback
- Do not silently disable the only physical action on a machine when a prerequisite is missing. A player may attempt the certification handle, but the mechanism must remain locked and describe the observable local blockage in a live status message without giving the corrective action or its location. Update the message as each prerequisite is satisfied. A completed press remains stamped and cannot issue duplicate certificates.
- Verify every environmental replacement against the fixed Instrument House floor plan, using genuine native detail and no baked-in UI or navigation arrows. Preserve the existing room art when generation fails to deliver a coherent replacement.

### Colored narrative bindings
The Red and Blue Books use separate textured leather skins derived from the same blank open-book master. Preserve paper contrast, live text, colored binding and ribbon across every spread and at mobile sizes. Never bake narrative text into an asset.

### Live inspection and repair states
- Magnify the same working apparatus via a noninteractive clipped lens. Keep keyboard and touch adjustment available, and never duplicate instrument controls or IDs. A lens must not alter the numerical model. For room repair animation, remove the original moving object from the stationary plate, then animate its aligned photographic layer; reduced motion retains the original still. Restrict lighting to actual equipment, and provide readable state feedback outside the artwork.

### Couplings and rotating shafts
Show a visible power path from the input shaft to the output shaft. A wrench operates a real captive fastener, never the coupling body itself. Keep both shafts stationary during service, rotate the matching wrench around the screw head, remove the tool before starting, and show the guarded assembly rotating about its common shaft axis. The service action is an illustrative fastening operation, not a torque-calculation exercise. Preserve direct feedback for wrong tool sizes.

- Hinged cabinets retain fixed dimensions during opening. Move the door about its physical hinge, leave the recess fixed, and place the collectible on an interior hook or shelf; do not shrink or rotate the whole cabinet photograph. Use the same realistic carried key in all views.

### Narrative surfaces
Use physically integrated recesses and invisible labeled targets, and do not show a portal activation before the campaign earns all three cores. Reuse page/material textures without stretching artwork behind long entries. Keep live selectable text, readable numerical values, and document-family distinctions. Awakening is a recollection, not a found document. Reject promotional layouts as source assets.
- Room-scale motion must be registered to the photographed mechanism, respect foreground occlusion, and leave fixed supports stationary. Do not use animation frequency as a scientific reading. Preserve the original still for reduced motion and pause nonessential room motion during inspections. Locked doors should provide local feedback without permitting passage or adding permanent arrows.
- Optimize source assets without resampling calibrated scale imagery or increasing compression merely to meet a target size. Test image fidelity, decoded music duration and loop boundaries; do not claim listening or physical-device verification without performing it. Shared CSS images may be deduplicated in the offline bundler without changing the development stylesheet.

- Trail markers use a weathered paper sheet nailed to wood; statue inscriptions remain stone. Keep text live and readable. When replacing a legacy landscape with square native artwork, remove legacy aspect-ratio hotspot corrections and re-register the physical targets.

### Mobile investigation workspaces
- Prefer viewport-aware reflow and proportional artwork constraints over shrinking the entire interface. Keep primary actions readable, touch targets usable, feedback accessible, and scrolling available for long evidence and short viewports. Do not change apparatus geometry or puzzle requirements to save screen space.

### Chapter 1 release polish (v0.1.74)
- Native-resolution scene replacements must register physical targets against actual objects; retain the fixed map and cursor-only movement. Title backdrop motion is optional and disabled by reduced-motion preference. Never trade readable controls or native artwork for an arbitrary file-size target.
- Portal loupe magnifies the photograph with an optional engraved clue; keep the three empty socket controls accessible. Record only actual inspections in Arrival Hall evidence. Early lore may suggest an eastward trail but must not name future destinations or identify the cause of the catastrophe.


## Chapter-building production standard — apply from Cartography Tower onward

This section turns the Chapter 1 development lessons into a reusable production method. It specifies the experience and acceptance criteria, not a commitment to a particular Chapter 2 puzzle list or floor plan. The instructor approves chapter content and architecture before implementation.

### 1. Design the investigation before rendering the environment

- Read the matching University Physics I JupyterBook chapter (https://saturnaxis.github.io/IntroPhysics/home.html) and identify the core model, conventions, quantities and skills. Choose the few concepts that deserve a physical investigation. Do not treat every textbook example as a mandatory lock. Use the current chapter's actual scope, not an invented syllabus.
- Define a single local mission that explains why the instruments need to work; connect its outcome to the next chapter and to the campaign mystery. A required scientific operation must change a visible physical state, produce a record or permit passage. A discovery puzzle may instead recover a tool, find a record or establish a connection.
- Write an investigation contract for each required and optional task: player objective; visible apparatus; local evidence and units; assumptions; deterministic scenario values; physical actions and permitted settings; success rule at the shown precision; failure feedback; visible and audible state change; evidence ID; state flags and reset/reopen behavior; expected time. Resolve the contract before generating artwork or building the UI.
- Budget first-play duration across adjacent chapters, including observation, calculation, travel and retries. Budget time explicitly for each task. Spend it on meaningful reasoning, not extra clicks between rooms. Optional evidence and extensions should have independent goals. Never enforce a countdown or require a walkthrough to meet the time target. Student timing remains an empirical acceptance check.
- Sketch a local map and an action dependency graph separately. The map answers where a door leads; the dependency graph answers when it can open. A repaired mechanism may change availability, not physical adjacency. Test navigation while the player is unsuccessful as well as after all required repairs.

### 2. Architectural continuity and navigation contract

Use `Chapter-01/INSTRUMENT-HOUSE-MAP.md` and `houseFloorPlan`, `houseConnections`, `houseDirections` and `houseExits` in `src/js/instrument-house.js` as the reference implementation. Give Cartography Tower its own equivalent developer map before commissioning room images.

- Assign stable area, room and viewpoint IDs, floor coordinates, doorway ports, elevation changes, facing direction, and reciprocal connections. Define forward/backward/left/right explicitly. A view may have fewer than four exits, never two competing movement destinations for one direction. Left/right enter genuinely adjacent spaces; forward uses the actual door, passage or stairs in front of the viewer even if the opening is offset within the image. Back is a physical backward exit, not an arbitrary history jump. Where the camera turns onto a stair, the stair's own forward direction follows the steps; reverse traversal returns to the documented landing.
- Connect visible spaces using the same doorway style, landmark, light direction and exterior geography. Repeated identical-looking rooms should not be used to imply different physical destinations. Nonfunctional openings should visibly read as closed or inaccessible, not promise an unimplemented route. Design optional rooms as spatially coherent branches; unnecessary cross-links are worse than a short return trip.
- Keep the on-scene arrow **as the cursor** when hovering an invisible navigation target. No persistent arrow buttons, navigation rails, diagonal arrows, or text burned into artwork. Touch uses the same targets with optional Highlight interactive objects; keyboard arrows use the same route table when the room has focus. Inspection targets use the appropriate inspection/interaction cursor rather than a movement arrow.
- Register targets as normalized bounds in the actual displayed image frame; account for crop, aspect ratio, and letterbox offsets explicitly. Use sufficiently large touch regions, but never let them intercept adjacent equipment or evidence. `houseMoveRegions`, `houseInspectionBounds`, `houseMovementBounds` and `houseBoundsOverlap` illustrate the approach. Verify actual pointer hit targets in the browser, not just coordinate arithmetic.
- Preserve a visible lock and meaningful message for a blocked exit, while leaving the rest of the room inspectable. Do not rely on memorizing earlier instructions. Preserve actual return routes on checkpoint restoration. The Field Satchel map should expose only visited places and remain consistent with the same authoritative graph.

### 3. Environmental art production sheet

Create a per-view brief before requesting an image. Reuse this structure for every environment:

| Field | Required content |
| --- | --- |
| View | Stable room/view ID; camera height, orientation and destination architecture |
| Navigation | Which actual visible doorway is forward, back, left or right; which openings are closed |
| Main apparatus | Position, size, physical components, working surface and access clearance |
| Evidence | At least three local inspectable clue objects, their locations and document family |
| Continuity | Visible landmarks, adjacent-room relationship, materials, light source and era |
| Restoration | Fixed plate, moving parts to isolate, repaired state, light and shadow changes |
| Output | One dedicated full-bleed native square environment (1254 × 1254 reference or larger) or explicitly justified establishing-view ratio; no baked text, borders, arrows or interface |

The illustration is an asset, not a screenshot, pitch sheet or release announcement. Never use image generation to make release-summary graphics. Reject collages, mockups, misleading scientific equipment, duplicated rooms, and pictures with baked navigation UI. Do not cut tiny views out of an infographic or enlarge a low-resolution file to pass a dimension check. If a usable image is unavailable, keep the old scene as a documented interim asset. Inspect each result independently before integrating it.

- Keep the Victorian scientific material vocabulary: oak, aged brass, dark green ironwork, glass, worn stone or plaster and natural directional light. Allow Cartography Tower to be recognizable in its own right (survey benches, sight lines, alignment instruments, maps, windows and architectural geometry appropriate to the approved plan), not a reskinned clock workshop.
- Main-room art must be sharp at play size. Keep a high-quality source master outside the deployable repository when appropriate and export optimized WebP at the actual native dimensions. Starting q76–85 is a trial range, not an absolute file-size quota. Compare visual fine detail, edge contrast and texture after encoding; preserve alpha channels for moving parts. Do not repeatedly recompress already lossy masters unnecessarily. Low-resolution close-ups cropped from a room are acceptable only when legible at their actual display size.
- Use separate layers when an object will move. Plan the fixed scene with clearance for a moving lever, needle, latch or sight arm. For an exposed mechanism, remove the original moving part from the stationary plate before compositing the animated layer. Keep pivots, supports, mounting screws and foreground occlusion fixed. Test the first, intermediate, completed and restored-on-reopen poses.
- Match collected-object appearance across its original location, inventory and installed location. Keep SVG/HTML for precise geometric and numerical overlays, not to duplicate a decorative photograph with a cartoon instrument. Calibrated marks must be computed, even when the face uses real material texture.

### 4. Build physical investigations from existing primitives

Before writing a new widget, inspect the shared implementations in `src/js/ui.js`, `tactile.js`, `hardware.js`, `loupe.js` and the working Chapter 1 dialogs in `instrument-house.js`, `house-discovery.js` and `house-extension.js`. Reuse or parameterize their logic if it fits; do not copy their chapter-specific global state. See DEVELOPMENT.md for exact source references.

- Dials, digit reels and signed settings: reuse accessible controls with visible units, direction, stepping and precision. Support pointer manipulation, touch, Tab focus and keyboard changes; add typed input where it improves efficiency. Label the physical quantity, not a generic answer field. A lever or other explicit operation commits the setting and runs the physical trial.
- Manipulable geometry: use a stable SVG viewBox or normalized coordinate system shared by artwork and model. A dragging vector, sight or dial must change the actual setting, not just a decorative depiction. If a schematic is pedagogically necessary, it should explain a distinct relationship, not repeat the same hardware below a photo.
- Precision contract: derive the full-precision reference model, then choose scenario values and display rules so a student using only displayed data can calculate an accepted result. Exhaustively test finite scenario combinations when feasible. Round at the documented step; compare using integer ticks or a justified tolerance. Never introduce a hidden calibration factor, mismatch of displayed values and expected answer, or arbitrary extra significant digits. In a vector investigation, state coordinate axes, angular reference and sense, signed components, units and reading precision; account for equivalent angles and reject physically invalid settings consistently.
- Trial sequence: show the player's preset, execute the visible action, report the actual measurement or result, and make the next action available. Preserve a failed setting for correction, expose the relevant mismatch, and do not penalize exploratory attempts. Evidence receipts and journal values must derive from the same accepted result, not a second independently rounded calculation.
- Tactile interaction: where appropriate use a physical key, movable part, layered cabinet, alignment reticle or lens investigation. At least two meaningful tactile/optical interactions per chapter are a design goal carried over from the earlier adventure interaction standard, not a requirement to manufacture extra mandatory puzzles. Use HTML/SVG/CSS and accessible equivalents. The existing caliper lens clones only noninteractive live artwork; any new lens must leave controls and IDs unique, follow the actual image on resize, and log an optional clue once after a deliberate scan.
- Interlocks: allow a blocked physical attempt when safe in the simulation and report the observable local held state or relevant physical mismatch in a live status, as a hint rather than an explicit solution. Distinguish failure, ready and completed states. Update status as requirements change; avoid silently inert controls, duplicate certificates, repeating acquisition, or animation that indicates success before the underlying model accepts it.

### 5. Local evidence, narrative and chapter closure

- Keep at least three distinct inspectable clues per playable subarea across its views: (a) the physical data or observation; (b) the relationship/convention or operating procedure; (c) the tolerance, target or operational context. Not all clues need a new asset. Reuse paper backgrounds, a book or plate and furniture as anchors. Optional hints may narrow the conceptual question without supplying the solution; essential facts must be available without the hints, external course notes, or the optional loupe.
- Assign stable evidence IDs before drafting. Record observations only when the player has inspected them and verified results only when the trial succeeds. Separate witness claim, historical record, observation, formula, result and student working note. Never replace a student's own note during a migration. If historical wording changes, deliberately version the evidence or retain the original until revisited.
- Use the shared `src/assets/paper/` families: blank/red/blue open books, field-paper, paper-scrap, sticky-note/torn/taped, stone-grain and trail-marker. Red/blue books have visible corresponding leather borders and ribbons on opened spreads; ordinary manuals remain neutral. Paper on a trail post must look nailed to weathered wood; statue messages remain stone. Use readable live ink and MathML/formulas; no generated letters or quantitative data on an asset. Paper texture must not repeat conspicuously or reduce contrast.
- Maintain the Harlan–Vale conflict as an investigation of evidence, not a predetermined good/evil choice. Director **Harlan** is the Red Book author; Dr. M. Vale the Blue Book author. Preserve their disagreements over timing and alignment. Unit 1 restores infrastructure and yields no portal core. The optional bezel inscription hints east without specifying the island or underwater destination. Do not reveal later geography, recovery locations or the culprit prematurely. The original story bible remains the separate developer-facing authority for long-range narrative decisions.
- At Cartography Tower, the unresolved Chapter 1 hook is whether the alignment readings were affected by timing or changed independently. A future vector investigation may provide independent geometric evidence, but this is a narrative question, not a predetermined numerical result. Keep claims and measured data separate. The precise Chapter 2 plot and mechanics are to be approved with its design.
- End with a physical accomplishment, an updated field log of actual discoveries, and an unresolved question that points onward. Provide export, continue (only to implemented locations) and return-to-menu choices without losing saved location or progress. Independent chapter assignments get their own appropriate entry and finale without campaign-only requirements or fabricated portal progress.

### 6. Responsive apparatus and accessible presentation

- Use the v0.1.73 compact investigations as a baseline. Respect dynamic viewport dimensions, safe areas, browser chrome, orientation changes and fullscreen availability. On short landscape phones place artwork beside live controls; in portrait reflow as appropriate. Limit apparatus art proportionally by height, not by stretching the scene or changing the scientific mapping. Keep primary manipulation, feedback and action visible together when possible.
- Test representative 844×390 and 667×375 landscape, 390×844 and 360×640 portrait, plus a desktop viewport. Measure total vertical overflow in initial and important completed/blocked states; prefer eliminating scroll for short investigations. Do not use a global CSS transform or tiny fonts to meet a zero-scroll quota. Longer books, journal entries and optional calculations may scroll; close and essential actions must remain accessible. Check no horizontal overflow, no off-paper text, readable contrast, usable touch targets and focus indication.
- Use at least 4.5:1 contrast for normal text (including text on photographic/material surfaces); visually inspect textures as well as computed solid-color checks. Modal focus returns to opener; visible names and live status supplement color, motion and sound. Arrow keys move the room only in the navigation context, and operate dials/lenses when those have focus. Reduced motion must preserve every functional result, including travel and repair state. Never use a 20–50 Hz reference frequency as a high-contrast flashing animation.
- Keep permanent controls restrained and separate from the world. Field Satchel contains journal, inventory, objectives, map, notes and investigation tools; Menu contains save/load, sound and reset. Avoid extra tutorial overlays over every scene. New titles use the existing atmospheric, vignetted treatment and immediate chapter choice; no unskippable introductory animation on resume or independent assignment.

### 7. Sound design standard — implemented baseline v0.1.75

**Principle:** the environmental and mechanical sounds should carry the scene; music is supporting atmosphere, never the dominant signal. The existing engine already provides many short synthesized effects. Audit the existing cues and mix before purchasing, downloading or generating more assets. See DEVELOPMENT.md for the measured v0.1.74 imbalance and implementation record.

- Keep separate Ambience, Effects and Music controls and honor all saved channel levels and zero/mute values. Use a documented internal gain trim per source/region, rather than relying on the listener setting music to 1%. Start listening trials at the retained 10/20/5 defaults on v0.1.75; adjust individual channels as needed. The 20/20/1 values were diagnostic settings for v0.1.74. A new mix should have useful slider range and should not overwrite an existing explicit preference. Shared Chapter 4 sound behavior must remain unchanged unless deliberately approved.
- Record source RMS/peak, effective channel and regional gain, approximate pre-filter output, decoded length and loop seam. Use both measurements and listening; RMS does not establish subjective loudness, spectral masking or device audibility. Keep headroom under simultaneous effects and during crossfades. Adjust quiet forest and indoor beds individually; avoid sudden threshold changes or pumping. Fade region beds on travel (the current engine uses ~0.8 s). Regional music should not restart on every view.
- Treat sustained mechanical beds (clock, running gear train, generator, moving tram) as state-dependent diegetic effects, with documented routing to the ambient channel or a subordinate machine bus that follows it. Short tactile cues (fastener, latch, brake, key, press) follow the Effects slider. Do not add an unexplained fourth user-facing volume control. Coordinate the cues with the real action/animation; a wrong tool size must not produce the same tightening sound as success. Keep purely decorative motion and sound separate from numerical data.
- For the clock: irregular ticking with occasional missed beats before repair, steady tick/tock afterward, local to the room or softly audible nearby. Match the visible motion where practical; the reference pulse count is a separate quantitative reading and must never be inferred from a synthesized audible beat. Stop the finite entrance cue if replaced by a sustained local bed to prevent double ticking.
- For the generator: distinguish wrench engagement, tightening, release, blocked operation, startup and steady running hum. A clamped but unpowered shaft stays quiet apart from the tool. Restore the running bed from saved state without replaying startup. Fade it away when leaving, optionally attenuated at the roof. For the tram: gate/selector/brake cues, departure, gentle cable/pulley and carriage motion while actually traveling, braking on arrival, then outdoor ambience. A parked carriage does not sound as if it is moving. Skipping a journey must also terminate its motion sound.
- Audio should never become an essential clue; all necessary states remain visible and accessible when sound is muted or unsupported. A subtle temporary music duck may help a significant action, but restore the prior gain and do not repeatedly duck on every dial detent. Sound that carries no information should be quiet enough for sustained classroom use.
- Implement source lifetime centrally: one active bed per role, no accumulating timers or audio nodes on repeated renders; cancel pending decodes and scheduled cues on room/mode change, reset, menu, teardown and journey skip. Respect browser user-gesture unlock, visibility changes and clean disposal. Use short fades to prevent clicks. Keep ambient audio and reduced-motion settings independent; reduced motion changes visual animation, not the meaning of audio cues. Preserve recorded credits and licenses; prefer existing synthesis and recorded loops where they are sufficient. No online media requests in offline play.
- Require listening tests on headphones and ordinary phone/laptop speakers for the new mix, plus automated mocked-Web-Audio checks for mute, correct state transitions, cancellation, saved settings, restoration and isolated modes. No claim of listening verification from code or waveform tests alone.

### 8. Incremental chapter development and handoff acceptance

Use small cumulative releases to reduce risk and rework. Begin v0.2.00 only after the Chapter 1 baseline is accepted. A suggested workflow is design/map and model tests → one complete playable vector-investigation vertical slice → remaining approved investigations and evidence → dedicated environment art and state feedback → full route/mobile/offline testing. This is a production sequence, not a rigid number of versions or a required set of Chapter 2 puzzles.

Each new area should reuse working architecture: stable registry and scenario version; separate pure model and persistent state; scene/actions/target definitions; existing UI and evidence helpers; deterministic tests. Inspect and extend mode-specific save/load, journal and map dispatch deliberately instead of assuming that merely registering a new area makes it playable. Do not copy Chapter 1's historical `houseStage` progression gating into a new chapter. Preserve older checkpoints and Chapter 4. Document the actual file removals, verified asset dimensions and known outstanding work. Use `STYLE-GUIDE.md`, `DEVELOPMENT.md`, the local map and the story bible as persistent references, not disposable summaries.

Before each release: validate physics and routes, inspect all new artwork in the actual game, exercise the blocked and completed states, test optional discoveries and saved progress, verify mobile reflow and exports, and run the exact Pages shell gates. Check both a clean source and an upgrade from the preceding archive. Review the style guide without losing prior lessons. Keep the source ZIP at repository root and provide a playable offline HTML and web package for actual releases. Never substitute a promotional graphic for a tested deliverable.


### 9. Reusable audio implementation (v0.1.75)

`src/ambient.js` is the shared audio controller. Chapter 1 uses a regional music trim of 0.30, indoor ambience 0.60, forest 3.0 and Pantheon river 0.30 before independent channel gains. These are source-specific calibration values, not general rules for new areas. Chapter 4 retains its original track gain and profiles. Saved sliders and defaults (10/20/5) remain unchanged.

`setHouseMachines(room, {clock,timing,generator,departed})` takes derived booleans and is idempotent on repeated room renders. `updateHouseRoom()` invokes it after repair and restoration. Reuse the architecture for Chapter 2: derive local roles from existing state, one active procedural bed per viewpoint, cache generated buffers, crossfade transitions, and keep physics independent. Clock ticks are illustrative, not a frequency reference. The tram bed lasts only in the tram-ride viewpoint and stops on landing, return or mode change. Distinct wrench failure and success sequences, gate/brake and arrival cues use Effects; major actions briefly attenuate regional music. No new audio assets, checkpoint fields or physics changes.

Use `tests/mechanical-audio.test.cjs` as the mocked-Web-Audio lifecycle reference. Check repeated renders, mute/unmute, hidden-tab transitions, disposal, route changes and saved preferences. Real listening on phones and speakers remains required; do not infer perceptual loudness from RMS alone.

### v0.2.00 reusable pilot practice

Before final artwork, use a functional illustrated room with spatially correct ports and physical objects. Render scientific overlays from the same model as acceptance; never require exact pointing precision when a keyboard/typed alternative can set the displayed ticks. Pointer capture on a stable container keeps draggable grips usable across redraws. Visible clamp mismatch feedback distinguishes reference, orientation, placement and length. Visited maps use the fixed room graph; a future release boundary is clearly labeled and not counted as full chapter completion. Preserve the verified receipt and lock state on reopen. Existing responsive layouts remain the production baseline.

### v0.2.01 reusable investigation refinement
For vector/reference investigations, distinguish a passive change of coordinate basis from a physical rotation of a mechanism. When cycling equivalent frames, re-express angles and signed components without moving the physical configuration or changing accepted physics. Keep canonical historical data for later tasks. A physically moved component follows the pointer live, with an explicit snap target on release; provide keyboard/precision alternatives. Use shared dial interaction conventions and small worked examples with different numbers from the required task. Keep discoverable plates in their actual rooms, and use a two-page blueprint book for illustrated instruction. Preserve previous checkpoints and avoid mandatory clue flags as substitutes for scientific verification.


## v0.2.02 — Three-digit sight registers

The Crown sight registers use three independent combination-lock digit cylinders and a movable decimal point. Tap to advance, swipe vertically to increment/decrement, or use the up/down arrow keys. Decimal placement cycles through X.XX, XX.X and XXX; leading zeros are intermediate settings, not additional significant figures. The two final readings use three significant digits (length 10.0 m; azimuth 53.1°, 323°, 233° or 143° in the four cardinal frames). The apparatus explicitly rejects out-of-range registers. Direct sight manipulation updates the same registers. Verification accepts the correctly rounded reading for the chosen frame and retains compatibility with legacy tenth-degree settings; on sealing, the arm seats at the canonical recorded direction (53.1° from east) and later coordinate changes display three significant digits without changing the canonical record. This preserves existing checkpoints and all later survey inputs. The historical component record remains unchanged. No new artwork or Survey Floor gameplay is included.

## v0.2.03 — Crown usability refinement

For readable long notes containing diagrams, use a rectangular field-paper surface that grows with content; reserve irregular torn paper for short notes that fit its opaque region. Verify containment in portrait and landscape. Scientific diagrams must have an explicit viewport and unit scale: on the Crown board, east and north each span −15 to +15 m, with one-meter squares and five-meter major lines. Use dark amber for Rail I, deep blue for Rail II, and a dashed rose sight arm, with labeled legends rather than relying on color alone. Small origin marks must not obscure the vectors. Replace short finite-state dropdowns with clearly labeled cycle buttons when appropriate. Physical seats and latches are idempotent; unlocking is an explicit separate action and never resets a part to an arbitrary starting position. Keep discovery hints in-world, not in the instrument interface; the journal provides access to discovered records.

## v0.2.04 — Crown workspace refinement

Use apparatus-specific dialog sizing, not a global dialog-width change. The Crown workspace may expand to 960 CSS px on desktop; on mobile it stays within safe-area viewport limits. Give adjacent three-digit registers an explicit gutter and subtle separator while retaining their full touch targets. Place completed records across the full working width in a compact two-column layout, with single-column reflow in portrait. Choose calibrated plot limits to frame the expected geometry: ±10 m for this datum, with exact 1 m grid intervals, no rescaling of the model. Offset axis labels from the axis line and cardinal labels. Preserve overflow fallback for long records and small displays.


## v0.2.05 — signed instrument readings and observation-driven clues

For a calibrated scope, separate the physical horizontal azimuth from elevation; state the mathematical angle convention on the instrument plate. When the specified resolution is 0.1°, retain all digits required by the scale rather than impose P1’s three-significant-digit rule; signed Cartesian component readings at 0.01 m use three numeric cylinders plus separate sign. Provide a physical pointer interaction and a keyboard alternative. Use two coordinated diagrams for plan and elevation instead of presenting perspective art as an accurate numerical scale. Preserve the verified signed record and unlock a fixed route without requiring a second redundant calculation. Workspaces should be broad, with horizontally oriented survey slips, sufficient contrast and mobile stacking rather than tiny controls. Use original schematic graybox artwork until gameplay and room framing are agreed. Final clue audit: manuals teach method, signed notes exemplify it, plates establish conventions and records give actual measurements; eliminate duplicated examples and explicit directions to clickable clues while preserving discovery, local sufficiency and optional hints.


### Evidence-unlocking mechanisms (game-wide standard)

Give each substantial area one or more compact environmental interactions that reveal necessary evidence for a main scientific investigation. Use the causal pattern **physical alignment/restoration → observable energy or mechanical transfer → enabled lever or switch → visible environmental change → newly discoverable measurement/record → scientific application**. A previously inert mechanism should look and sound inert; an attempted action explains the physical blockage without listing another room or the solution. Use a visible beam, power indicator, engaging gears or other state-dependent feedback, not a hidden condition. The unlocked evidence must be physically obscured or unavailable beforehand and remain accessible afterwards. Favor a few deliberate actions and local clues over long repetitive combinations. Keep core educational objectives common to alternate narrative routes. Make these compact supporting puzzles, not gratuitous additional homework; their duration belongs within the flexible paired-chapter budget. Give keyboard and touch alternatives and test interrupted/revisited states. Plan photorealistic layers and localized effects for later art/audio passes after the causal interaction is working. Do not reveal essential measurements through UI hints, premature journal entries, tooltips or accessible labels before the mechanism opens. A general operating plate is appropriate; a direct walkthrough is not. Vary the mechanism across chapters (optical relay, mechanical transmission, hydraulic linkage, electrical supply, movable counterweights) according to the area and course concepts, rather than repeat the same mirror puzzle.


## Optical and electrical routing standards (v0.2.06)

Use at least three reflectors in new optical relay puzzles. Give each a visible carriage/guide and a distinct brass rotation handle; direct mouse and touch manipulation must update the beam immediately. For the introductory tower relay, five position detents and four angular detents keep manipulation precise. Keyboard-accessible step buttons must change the same model, not a separate puzzle. Do not impose free movement if constrained slides better match the apparatus. Use finite mirror geometry and actual intersection/reflection; show a missed reflector or dead end, never teleport the ray. Use a visible dark/lit receiver and a separate interlocked actuator. Lock the solved pose only after activation. Preserve local evidence and completed states.

For electrical routing, provide a source, switches/selector contacts, visibly connected wires, actuator/load and return. Exactly one valid switch configuration must complete the prescribed connection path; every incorrect throw breaks the path or leads to a clearly insulated dead-end contact (never accidental short circuit). Render current only when the loop is closed; a selected but incomplete route may be distinguished without claiming current. Prefer intuitive connectivity challenges over unintroduced E&M calculations. Test all discrete configurations when tractable; no accidental bypass or duplicate valid combination. These standards apply to future chapters as well as the current tower relay.

### Exploratory electrical routing — additional visual standard

Distribute switch assemblies around a board or among plausible local apparatus; do not cluster all active connections in an obvious top row or label them A/B/C as a sequence to execute. Give alternative branches credible outgoing conductors that continue toward the same receiver, with a physically understandable reason for failure (e.g., a fractured internal contact behind an inspectable cover). Never represent an actual supply short as the intended solution. Use direct mouse/touch activation of the visible hardware, keyboard-operable equivalents and neutral spatial accessible names. Avoid obvious dead-end graphics, solution-coded colors or instructions that tell the player which control to operate next. Permit inspection to reveal local physical evidence and make the receiver the principal feedback; show a powered path only after a closed circuit is established. The independent lever and persistent evidence state remain required for integration. See the revised standalone circuit-board prototype under `Design/Prototypes/`.

## v0.2.07 — Exploratory circuit mazes and transfer investigations

- Use a real orthogonal connectivity graph beneath the visual artwork. The 25 × 25 grid is a production coordinate system, not a requirement to display numerical coordinates or a worksheet. Freeze a validated seeded layout for reproducible assignment/checkpoint behavior. Spread at least four, preferably five, unlabelled selectors across separate spatial regions; connect every alternative to a plausible downstream route. Concealed open contacts are interruptions, not electrical shorts. Include visually matching intact housings that reward inspection. Every switch must be necessary to the unique configuration. Exhaustively test all configurations; do not hardcode an answer sequence in the browser.
- Direct operation of integrated physical switches and contact inspection supersedes a row of numbered buttons. A continuity test may indicate the reachable feed network; distinguish that test indication from actual load current, which requires a closed supply/load/return loop. Allow zoom and scroll within the board on phones. Derive selector positions, load indication and scene changes from persistent state.
- Evidence gates enable a separate action: energized receiver → pull drawer lever → visible exposed record → inspect to file evidence. Do not populate journal or scientific registers prematurely. Preserve the state on revisit and checkpoint restoration. Keep optical, electrical and mechanical implementations distinct while sharing the discovery pattern.
- A scientific assembly should reuse records already earned, with fixed scale and physical vector strips; translating a vector must not change its components. Include a separate signed elevation profile and a compact full-width receipt. The Drafting Floor is the working graybox example; its final cabinet art, sliding drawer animation and localized audio are later polish requirements.

## v0.2.08 — survey instruments and arrival orientation

Show a natural forward route into a floor when arriving from a descending stair; the back action returns upstairs. Keep fixed topology and distinguish viewpoint direction from geographic direction. Prefer a compact two-column scope and carriage workspace, with the measured receipt spanning both columns. Show plan-view magnitude as a diagonal vector in the x–y plane, not a single horizontal ruler that can be mistaken for x. Use integer azimuth cylinders (000–359°) on instruments specified to whole degrees, and signed three-digit component cylinders at the stated precision. Numerical clues and verification must share the same dataset, including on checkpoint migration. Avoid gratuitous precision and do not reveal the computed components in the measurement plate. Audit future arrival views before shipping them.


## v0.2.09 — continuous descent and fixed camera reciprocity

A forward arrival port is not enough: test the next room’s forward port too. Align all fixed views on a floor with its intended travel direction, independent of map north. Forward proceeds through the arrival corridor; Back reverses it. Side doors use their actual positions relative to the camera. A deliberate circulation loop remains permissible, but a pair of adjacent rooms must not send Forward back and forth. Verify every ordinary same-floor exit against the architectural coordinates and its opposite return port. Test both directions across each staircase, including locked onward doors and checkpoint resume. Match visible doorways and latch indicators to their ports; no shortcuts or dynamic exit reassignment.

## v0.2.10 — graphical constructions and compact calculation ledgers

Scientific apparatus constraints must express physical laws, not arbitrary interface order. For vector addition, preserve every vector's magnitude and direction and accept all valid permutations; distinguish the historical order of an actual route from the mathematical commutativity of its resultant. Only impose order where the physical operation requires it (e.g. an ordered cross product). Let the player seat any free vector at the datum, then each other at the current endpoint; releasing an earlier strip releases dependent downstream strips at their current positions. Reopening verified apparatus preserves the result and may allow safe comparative exploration without awarding evidence twice.

Use direct pointer/touch manipulation of a resultant tip with synchronized numerical registers and visible component projections. Dragging is a graphical prediction, not an automatic verification. Include a clearly readable signed component ledger that displays the operations and current player predictions, not a calculated target before commitment. Permit independent fine adjustment with existing digit cylinders; the vertical component has its own register and profile. On wide screens distribute graph, ledger and controls across three columns; stack on narrow portrait screens, keeping readable text and touch targets. Reveal a short wide receipt only after a successful trial.


## v0.2.11 — mixed-input verification

Physical dragging and precision cylinders must represent one current prediction. Terminate a drag on pointerup, pointercancel and lostpointercapture; ignore unpressed mouse movement and terminate the graphical gesture before precision input or verification. Commit the visible signed register values before checking the scientific model. Changing a prediction invalidates previous rejection feedback, not the saved evidence. Test an approximate drag, rejected trial, click/tap or keyboard fine adjustment and successful trial without closing the apparatus. Include interrupted pointer capture and legacy checkpoints. Never broaden acceptance tolerances to hide an input bug.

## v0.2.12 — Ordered comparator and departure

Use a compact geometry/ledger/control workspace for related vector operations. Prior verified inputs transfer automatically; display the calculation method without evaluating the answer before the trial. A noncommutative operation must distinguish operand order: the player may seat either arm first, but the specified historical R × H record has a fixed order. After certification, a read-only reversal demonstration shows invariant dot/angle and opposite normal without mutating the sealed receipt. Keep numerical scale and direction labels live, physical grip alternatives and precise cylinders synchronized, and test mixed input including loss of capture. Use a wide receipt across the workspace. Departures record an actual route at a physical boundary; do not claim a future area is playable.

## v0.2.13 — decomposed investigations, certified tickets and scientific handwriting

Break a multi-operation problem into physically distinct, connected instruments when that improves cognitive load or makes exploration meaningful. A single common scientific investigation can span several rooms; the physical map does not need to be altered. Each instrument performs one scientific operation, has local clues, allows approximation by direct manipulation and precise numerical correction, and gives immediate feedback. Do not insert extra relays merely to lengthen a chapter.

A verified intermediate measurement becomes a typed, identifiable ticket. Its printed record carries units, precision, provenance and a verification mark; a matching embossed reader physically receives the record only after a player action. Never award a certificate before verification; never consume the only research record, silently load a downstream instrument, reset another seated component or print duplicate milestones. Preserve printed records and loaded slots across checkpoints. Keep collected tickets in a separate Field Satchel menu; instruments may show their own concise working receipts. Use the shared LabTickets contract, with unique namespaced types for future areas and runs where needed.

Numerical working registers should use target significant digits plus one guard digit where subsequent calculations depend on them. For this dataset p and q have four cylinders at 0.001 m, θ at 0.01°, and area at 0.1 m². Report the final record at three significant figures, not every intermediate; exact discrete conventions (such as normal sign) are separate. Decimal placement must fit the physically permitted range; use shiftable decimal or separate sign if a later dataset needs it. Verify that different equivalent calculation routes agree at the instrument precision. Do not manufacture significant precision from a physical measurement; the guard digit is a calculation convention for the certified records.

Artwork supplies the physical paper surface; live prose supplies the narrative; programmatic math supplies the science. Use editable handwriting overlays with an author-specific CSS font family, local handwritten fonts and readable serif fallback, and native MathML for vectors, unit-vector hats, subscripts, fractions and radicals. Integrate expressions into sentences with correct commas, semicolons and periods; Vale writes explanatory notes to himself for later reduction, not instructions addressed to the player. Keep notes readable on narrow phones and separate texture from text. Final uniform font packaging and wear/ink/art direction are a polish task. No promotional release graphics.

Regression: both seating orders, drag by tail, independent latched state, lost pointer capture, tap/swipe/keyboard corrections, rejection followed by immediate success, wrong/absent ticket, partial restore, final receipt, and reverse-order demonstration. Scrollable dialogs must not place a grip behind the sticky heading. Test actual hit targets, not only model calls.

## v0.2.14 — Scientific document hierarchy and optional commitments

Keep equations as grammatical parts of the surrounding scientific prose, even when a long expression is placed on its own line. Preserve commas and periods, short explanatory paragraphs, readable inline or displayed MathML, handwritten prose and independent paper textures. Group working ledgers into known quantities, reduction/setup, and precision; distinguish scalar magnitude from vector orientation. Use ordinary inverse tangent notation for an acute comparison (clarify the quadrant for general bearings), not implementation-specific atan2 in student-facing prose. Code may retain atan2. Use intermediate tickets for meaningful independent checks, not redundant answer entry. One apparatus per hotspot: retire obsolete graybox layers rather than stacking new mechanisms over old ones.

An optional committed route must leave all common academic requirements unchanged, preserve meaningful backtracking until the environmental event, and provide all necessary information on the accessible side after a one-way gate. Persist location and event before playing reduced-motion-respecting animation. Never use the collapse as a punishment for incorrect physics. A choice is expressed through discovery and physical actions, not faction selection. Verify both departure boundaries and resume, and document any viewpoint rotation with matching port/coordinate checks.


## v0.2.14-hotfix.1 — Physical collection and interlock feedback

Collectible tools are the click/tap targets themselves, using consistent artwork, with accessible names and visible focus. Remove the object from its recess after pickup and show it in the satchel. A discovered clue should explain an object’s purpose, not arbitrarily prevent picking it up. Inspectable locks must remain actionable even when blocked, and their feedback must name the actual interlock. Distinguish a locked mechanism from a completed route commitment. Never bypass scientific certification or irreversible physical events. Before a future chapter is implemented, allow a deliberate, confirmed withdrawal of a provisional surface departure; keep the former choice in the journal and preserve verified investigations.


## v0.2.15 — Actionable instrument faces and clue organization

A visible knob or dial that invites manipulation must be a real control, not decorative. Coarse pointer/touch rotary detents and fine signed cylinders share the same numerical state; both update the displayed physical needle and value. Clearly label coarse scale and precision, support keyboard steps, preserve partial settings and disable interaction after sealing. Mechanical indicators show current state, not undiscovered answers.

Use one numerical worked example per method; a technical manual may contain a general unnumbered schematic instead. Keep private notes in a character’s own explanatory voice, with concise paragraphs, correctly punctuated live equations, accessible notation and independently readable paper textures. Distinguish an observation from a witness claim, and do not repeat explicit room directions in optional notes. Retain the discovery of relevant clues and refresh revised instructional journal text without adding duplicate entries or rewriting measured evidence.


## v0.2.16 — handwriting scale and registered environment plates

Handwritten narrative overlays use a nominal size 20% larger than their prior body scale to compensate for the smaller apparent letter height and lighter strokes. Keep technical formulas independently sized, retain legible line spacing and punctuation, and test notes at narrow portrait and short landscape viewports. Do not enlarge printed certificates, number cylinders or all UI indiscriminately. Continue using editable text and MathML rather than rasterized lettering. A uniform bundled handwriting font remains a later polish item.

Each static square room plate has reviewed normalized coordinates for every physical prop and valid cardinal exit. Use a separate registry, and derive alternate shutter/drawer states and indicator layers from existing state flags; artwork never defines a gate or contains a numerical solution. Verify all action centers using actual browser hit testing and keep live scientific geometry in its calibrated coordinate frame. Generated mockups, collages and promotional art are not game assets. Locally rendered textured geometry is an intermediate option when dedicated photographic artwork is unavailable, not evidence that photographic quality has been achieved.

### Completion of the principal art pass (v0.2.16)

A registered graybox is a composition reference, not a deliverable quality benchmark. Re-render individual scenes against both the layout reference and a photographic-style architectural reference, retaining all necessary door and object positions. Review each result visually before compression, recalculate normalized prop and lamp anchors where needed, and author state alternates from the accepted base scene. Keep clues, vector geometry, exact calculations and moving controls live. The reference renderer now writes only to an ignored preview directory, preventing accidental replacement of the approved art.

## v0.2.17 — believable circulation and environmental discovery
- Every navigable door is visible down to its threshold; never place furniture, machinery, a continuous cabinet or shelf across the door or its approach. Preserve usable walk lanes and do not paint extra traversable-looking doors that lack a mapped exit. Review closed and changed-state artwork, not only hitbox centers.
- Distinguish floors and functions through architecture and composition: corridors, archives, instrument galleries, specialized workbenches, recessed storage and asymmetric room layouts. Avoid endlessly repeating a centered desk and rear doors.
- Hide personal notes, manuals and historical correspondence in actual desk drawers, cupboards, document jackets and bookshelves. A player inspects the furniture and then clicks the physical document. Do not expose document titles as room hover hints or record evidence merely from opening a drawer. Keep engraved operating plates and necessary instrument measurements directly inspectable; post genuine signs/notices where appropriate. No pixel hunting, no compulsory unrelated book reads, no decorative papers presented as critical affordances.
- Bundle Dancing Script 700 for Vale's live handwriting within the Chapter 2 scientific-note class; upright rather than synthetic italic, dark ink, 20% enlarged body and unchanged live mathematics. Retain SIL OFL 1.1 copyright and license in source and standalone. A legibility-first fallback and keyboard-accessible storage controls are essential.

## v0.2.18 storage discovery visual grammar
The ordinary pointing hand means apparatus operation; an open-drawer icon with a downward arrow means furniture inspection; a book icon denotes bookshelf inspection; the magnifier means object/document inspection. Navigation arrows retain their existing meaning. Keep keyboard focus and optional hotspot highlighting; cursor art is not essential on touch screens. Avoid revealing concealed clue contents in room labels.
Use context-rich photographic drawer or shelf close-ups, not a synthetic panel with a single text button. A folded letter has a visible fold/flap, a loose scrap has a ragged silhouette amidst other papers, a filed slip protrudes from organized records, and a relevant book sits slightly out from neighboring volumes. Use a stable evidence-specific selection of these forms. Select the visible physical object through a registered transparent accessible control. Do not duplicate evidence on reopening or force unnecessary clicking through unrelated objects. Actual text and scientific notation remain live, readable and separate from scenery.

## v0.2.19 early-campaign consistency
Use the four registered photographic storage treatments for actual desks/shelves; visible signs, scales and already-accessible books remain direct. Scope cursor and handwriting updates to the early campaign. Archived Chapter 1 receipts reflect earned records and do not consume or duplicate physical slips. Optional loupe targets use static registered artwork and an accessible direct reading when equipped, never a required clue. Chapter 4 stays frozen until Chapter 3 completion.

## v0.2.20 secondary environment pass
Every playable tower view has a dedicated native square production plate and normalized registration. Match door and clue targets to visible objects, preserve uninterrupted floor paths, and keep physical gates and collapse artwork tied to the existing model flags. No changes to Chapter 4.

## v0.2.21 — audio interaction standard

Use area-based music, crossfades rather than restarts on room changes, material-specific interaction cues, separate gains, short varied detents, no audio-only clues, and visible confirmation for every state change. Reuse discovery and ticket effects in Prologue/Chapter 1 where physical actions match; do not apply new samples to Chapter 4 before Chapter 3 is complete. Keep offline source provenance, CC0 credits, and audio import status explicit. Never claim a source recording was included when a procedural fallback is active.


## Release versioning
Use three numeric components only for all subsequent releases, including corrections. Increment the patch number rather than adding a qualifier.

## Contextual prerequisite feedback (0.2.24 onward)

Use the shared dismissible prerequisite dialog only on an intentional activation or blocked passage. Keep scientific validation inline; if the prediction is valid but required evidence is absent, acknowledge numerical success explicitly and explain the missing physical prerequisite, without giving a waypoint or answer. Restore focus and retain progress. Integrate sepia engineering notebook studies with precise live SVG labels; formal instruments remain accurate engravings.

## Evidence and moving apparatus (v0.2.29)
Use physical folder/folio, book, receipt, worn folded sheet and scrap identities, observed object images and engraved plates rather than one universal document. Renaissance notebook-inspired sepia ink, construction marks, hatching and compass studies may aid interpretation; never hallucinate measurements, change signed values or expose answers prematurely. All calibrated geometry and critical text are live, exact and readable. Preserve sight/lighting continuity. Use separate movable hardware on matched backgrounds, visible positions and stops rather than changing a status border. A gesture provides a live preview, then commits through the same logic as touch/click and keyboard alternatives. Local sounds reinforce actual state changes; reduced motion preserves the final state. Full browser and student pacing verification is required before Chapter 2 freeze.

### Finishing treatment (v0.2.30)
Use individually framed, detailed historical instrument studies with exact live diagrams alongside. Tie each non-conversational clue to a material and subject. A photo-mounted actuator may be a native button semantically, but show a physical grip that follows the gesture; retain the secondary keyboard/tap control and existing model gate. Never use generated engineering art as quantitative data. Keep Chapter 4 frozen; validate on desktop and portrait/landscape before freezing Chapter 2.

### Integrated documentary art — v0.2.31
- The document is the surface: use one readable paper, book, folder or metal plate, never a decorative thumbnail of another copy of the same artifact.
- Show illustration only where it explains a device, geometry, provenance, or an environmental observation. A short record can be text alone.
- Place precise schematic linework and pen studies on the same paper surface, with live text and equations arranged alongside or around them. On a book spread, reserve the illustration page; on narrow screens, reflow rather than shrinking the text. Do not infer calibrated data from generated art.
- Photographic mechanical state variants must show the actual changed part, not only a label or colored highlight. Preserve accessible alternatives and existing scientific gates.

### Plaque and scrap legibility — v0.2.32
- When a diagram loses contrast on a textured metal face, mount it in a smooth, contrasting inset with readable, labeled lines; preserve scientific meaning, exact data and loupe alignment. Color reinforces but does not replace labels.
- Polish or lighten the underlying metal under text when patina reduces legibility; retain physical edges and fittings.
- Use a verified opaque writing-safe region on irregular paper. Nine-slice the torn perimeter rather than stretching an image behind unconstrained text. Let content determine height and keep diagrams, equations and signatures inside the safe area. Reflow at phone widths; never clip long records to fit a silhouette.

### Integrated brass and discovery — v0.2.33
- Metal typography is engraved-style live dark text on a continuous polished metal field. Avoid separate rounded highlights and visibly modern title/body cards. Fade any readability wash into the patina; use a metallic inset seam rather than a bright white panel when a diagram requires a separate plaque.
- A clue's storage must match its physical identity: books on shelves, tied files and copy jackets in real filing drawers. Preserve the clue ID, access gates and optional loupe.
- Do not expose undiscovered apparatus through map progress markers or bypass physical navigation with teleport shortcuts. Journal filters operate on recorded evidence only; diagnostic feedback matches meaningful near misses without granting acceptance or revealing solutions.

## Clue distinctiveness — v0.2.34 (binding for future chapters)
Each interactive clue should have a distinct purpose: new physics, numerical data, local operating instructions, meaningful discovery/reward, new narrative evidence, independent corroboration, or an essential backup beyond an irreversible route boundary. Do not paraphrase a clue merely to meet a quota. The three local clue roles (operation, physics, data) apply to investigations, not every corridor or room; one document may cover more than one role if readily discoverable. Leave redundant props as noninteractive scenery. Retain local instrument conventions, meaningful experiment feedback, verified tickets, and independently authored evidence even if they reinforce related concepts. A one-way event must not strand the player without information needed to complete the route. Journal records and legacy discoveries remain intact; no automatic discovery of optional lore. Review a room-by-room evidence inventory before chapter lock.

## Measurement fidelity (prospective from v0.3.00)

[MEASUREMENT-STANDARD](Chapter-03/MEASUREMENT-STANDARD.md) governs Chapter 3 and later work. Natural readings, instrument-specific increments, unrounded calculations and exact quantized acceptance replace the old universal significance quota for new apparatus. Do not change locked Chapters 1–2 or frozen Chapter 4.

## Early-chapter presentation refinement (v0.3.01)

- Treat explicit marginalia as distinct handwritten annotations on the side of the parent paper; retain the date, attribution and canonical evidence text. On narrow phones, place the annotation beneath the main text with a margin rule rather than reducing handwriting to an illegible size. Standalone scraps with “margin note” in the title are not artificial two-column documents.
- Design required scientific workspaces to fit a single laptop or tablet viewport, not as a vertically stacked phone-first form. Place the apparatus and controls side by side where practical; prioritize instrument readings, feedback, prerequisite state, physical actuation and reward. Keep optional calculations and extended evidence collapsed or independently inspectable.
- Retain the phone scroll fallback and native zoom; never hide overflow to falsely satisfy a layout test. Verify initial, attempted, accepted and reward states at common laptop and tablet sizes.


## Workstation and hotspot acceptance (v0.3.04)

Design active and certified states together. On laptop and tablet, use width before adding vertical sections: arrange a graph or apparatus beside a ledger, divide ledger into known quantities and reduction setup, span the precision note, then place registers and the lever below. Keep evidence and ticket retrieval adjacent without obscuring the controls. Test at 1280×720, 1024×768 and 820×1180; keep touch-sized controls, avoid horizontal overflow at phone sizes, and allow vertical scrolling for short screens or enlarged text. Inspect actual post-feedback and post-certification rendering; mounted levers add their own footprint. For physical target registration, inspect the actual scene art and sample the interior and edges of each target with DOM hit-testing; test before and after state changes. Keep direction targets distinct from evidence and apparatus targets, retain accessible names, and do not modify the map to correct artwork. Separate coincident draggable markers into independently reachable grip lanes without changing their coordinates or the underlying model.


## Interaction-first workspace design (v0.3.05; governing)

The interactive scientific surface is the primary purpose of each apparatus popup. **Maximize useful interactive area; optimize data entry for compactness.** A popup fitting the viewport is necessary on normal laptop/tablet displays, but not sufficient: a small graph centered in a large empty box is a failed layout even if no scrolling occurs.

- Size the live graph, rail, optical assembly or mechanical apparatus first, preserving its aspect ratio and legible axes and grip targets. Measure the actual transformed SVG content, not the width of a wrapper that may contain letterboxing. Allocate remaining space to compact registers, evidence and feedback. Avoid unnecessarily wide dialogs and decorative dead space.
- Use parallel register columns and place labels close to their controls; collapse to fewer columns when required. Keep scientific units, signs, instrument precision, and meaningful feedback explicit. Keep adequate touch targets and keyboard access rather than reducing all font sizes or scaling the whole UI.
- A physical rotary control and exact digit cylinders may coexist: coarse and fine controls must share a single bounded value and synchronize immediately in both directions. Retain useful tactile manipulation rather than replacing it with text entry.
- Design for active, incorrect, newly verified and reopened certified states; avoid append-only solved panels. A physically discovered slip or long cabinet record should open in its own inspection popup, retain its journal identity, and allow return to the apparatus.
- Test the complete workspace at 1280×720, 1024×768 and 820×1180, and inspect phone layouts separately. Compare actual graph dimensions with the previous release, check active/solved states and post-trial feedback, and verify clickable controls. Allow narrow/short phone scrolling, not clipping or horizontal overflow. Never change physics or acceptance tolerances to simplify a layout.

### Interaction-first refinements (v0.3.06)

- Keep action controls immediately adjacent to the physical object or register they operate; isolate nested layout rules from outer-grid placement. Comparison lamps and trial feedback must fit without obscuring the mechanism.
- Indicate drag affordances before the first interaction, including separate slide and rotation symbols on optical relay grips; preserve the physical model and keyboard alternatives.
- For a circuit board, default zoom should show the complete electrical network, including supply and return. Panning is intentional only after the player chooses to zoom.
- Verify actual nested column occupancy, not just overall dialog overflow.

### Analog register fidelity (v0.3.07)

Digit cylinders on analog instruments are independent mechanical selectors. Tap, rotate/swipe, or use up/down arrow detents; do not allow direct number-key replacement or automatic carry/borrow across cylinders. A 9-to-0 transition changes only the selected cylinder. Preserve explicit sign selection and the established decimal precision. Where appropriate, a labeled fractional reset may zero only the fractional cylinders, retaining the whole-number portion and sign; it must not round, guess the answer, change the scale, or bypass verification. Certified controls stay locked. This principle applies prospectively to new Museum apparatus; existing Chapter 4 is frozen.

Use Matplotlib mathtext (or verified typeset mathematical artwork) for static scientific diagrams with accented variables and Greek symbols. Group related definitions into a punctuated equation list, retaining explanatory narrative and readable phone wrapping.

### Documentary workspace acceptance (v0.3.08)
Include books, private memoranda, official records, technical folios and gated evidence in each laptop/tablet layout audit. Use horizontal space and concise mathematical lists before reducing type. Preserve source voice, full evidence, author attribution, context and distinction between testimony and observation. Do not add redundant clues or invent plot events to fill pages. One-time physical withdrawals should remain visibly recovered; no redundant action after discovery.

### v0.3.10 — Contrast, grouping and interlock clarity

Group registers by scientific purpose, preserve natural artwork aspect ratios, and check actual computed foreground contrast on both light paper and dark apparatus. If a correct numerical prediction is blocked by an independent physical prerequisite, show the observable interlock state as a hint, without prescribing a setting or action, and keep documentary evidence separate from feedback.

### v0.3.12 — Register group separation
Use subtle vertical dividers and spacing between adjacent scientific register groups; when groups wrap, use horizontal separation as appropriate. Preserve readable labels and independent cylinder controls.

### v0.3.13 — Mechanically triggered historical exhibits
A successful scientific operation may activate an optional historical exhibit. Keep the exhibit’s fictional timing and artwork independent of the scientific experiment. Preserve first-view evidence, replay without duplicate credit, and an accessible static final frame. No forced cutscene or speculative historical causation.

### v0.3.14 — Railway and cumulative review
Keep travel restoration separate from the four Museum certificates. Preserve optional historical discoveries and Pantheon recurrence; skip travel only, never the wayside gates.

### v0.3.15 — registered scene candidate
Keep artwork separable from live scientific overlays and registered hotspots; existing Pantheon sculpture silhouettes may be reused as reference cutouts in new compositions. Texture-based illustrated plates are production candidates, not final photorealistic acceptance.

### v0.3.16 — visual finishing, part I
Photographic replacements must be inspected against actual prop bounds. Preserve live calibrated overlays and state-specific geometry. Do not bake answers or inscriptions into generated images. Photograph-derived material tiles may be shared by Museum apparatuses; keep graph labels legible and scientific positions independent of texture. Only Incline Hall has a new photographic plate in this pass.

### v0.3.17 — room-specific image registration
Use inspected door bounds per room, retaining fixed topology and the bottom-edge reverse convention. Preserve supplied photographic plates when regenerating illustrations. Record native crop resolution separately from delivered image dimensions. Promotional sheets are not game assets.

### Chapter 3 interlock audit (v0.3.18)
- Never silently ignore a visible navigation action because a temporary inventory object is seated. Provide explicit, safe withdrawal and return without destroying progress; retain all operational interlocks for boarding/departure. Working Notes and the route map identify external transition locations rather than the last interior room.

### Discovery-oriented feedback (integrated v0.3.19)
Report observed physical state, measured disagreement or a conceptual question. Never turn automatic feedback into a checklist of actions, exact settings, a room destination or a solution. Keep control labels and accessibility text clear; separately discovered plates and notebooks may give operating procedures, conventions and actual data. Display combined interval readiness rather than highlighting each correct endpoint individually. Safe inventory retrieval/return, certificate acceptance, and navigation status remain explicit actions or confirmations. Preserve all progression gates, original evidence and numerical contracts.


### Player-facing terminology
Use concrete names for physical actions and observed states (e.g., Check track alignment, Insert timing module, Engage departure mechanism). Do not surface implementation terms, internal IDs, version plans, placeholders, or test terminology in story-facing UI. Technical scientific terms and authentic operating plates remain appropriate. Distinguish control labels from hints: label what a control does, report observable consequences, and reserve the reasoning and solution for discovery. Journal and map labels must use in-world names.

### Consistency review at unit boundaries
Back-propagate new player-facing and discovery standards to earlier chapters while retaining content locks, evidence IDs, historical records, scientific precision and routes. Distinguish observed physical states, explicit control labels and optional discovered operating instructions. Record cosmetic and verification limitations rather than reopening locked chapters.

### Integrated scientific notebook leaves (v0.3.24 planned)
Personal research manuscripts may combine deterministic Python-authored linework, mathematical annotation and first-person prose on a common paper surface. The manuscript must have a readable live transcript and meaningful description. Reuse existing unique evidence identities; separate schematic drawings from calibrated data and avoid invented measurements, solution values, or new historical claims. Route-specific personal observations require actual recovered evidence. The notebook is a scientific artifact rather than an instruction screen.

### Railway visual continuity (v0.3.25)
Keep the passenger compartment stationary; exterior layers may move and crossfade only inside the window. The stop remains a gameplay boundary, not an optional cinematic detail. Retain stationary views and reduced-motion/skip behavior. Match visible objects to inspection targets and do not identify new historical causes from illustrative footage. Low-resolution scenic crops and composite workbenches are provisional, not accepted production masters.

### Single-surface documents and physical exits (v0.3.26)
- Open documents directly from their physical hotspot. No empty drawer popup or reveal button unless a genuine lock or manipulation is involved.
- An illustrated leaf is the reading surface, not a preview followed by repeated prose. On narrow screens use a single readable text-and-ink layout instead; keep accessible alternatives and journal/export data. Field observations are distinct from historical authorship, in a contrasting right margin where space permits.
- Use the established open-book artwork and bindings for actual books. Physical onward travel uses a visible passage and normal directional cursor rather than a navigation button embedded in a document.

### Operational mechanical exhibits (v0.3.27)

Animate physical parts in accordance with their role: rolling hubs follow signed track displacement, a driven escapement advances only as its pallets release, and a module moves between its socket and storage. Illustrative clockwork is not a calibrated timing instrument. Decorative transitions must not change the scientific model, gate, or checkpoint; reduced motion shows the same final state, and closing an exhibit cancels its local animation. Sound should follow actual motion, including stationary intervals.

### Interactive readability and physical inspection (v0.3.29)
Register passages across the visible opening and objects across their usable physical extent without overlapping neighboring targets. Verify phone portrait and landscape as well as laptop/tablet; prefer 44 CSS px where feasible, with 24 CSS px as the minimum audit threshold at supported test sizes. Maintain at least 4.5:1 text contrast for legible completed or held states, including seated tickets and locked cylinders. Do not fade meaningful status text. Make graphs larger than decorative inputs where practical, identify markers directly, use meaningful column widths and genuine tabular observations with units. Nested documents have a single contextual return; ordinary notes have one close. Monument inspection isolates the statue with the established stone inscription style rather than repeating the entire environment.

### Railway transitions and monuments (v0.3.30)
Stationary railway scenes use physical targets and directional navigation, not duplicate action lists. Inspect monuments in the scene; present only the same stone inscription used on Pantheon Walk. Keep elapsed narrative time visible through environmental evidence and an intentional player interaction. The coastal station bench provides shelter overnight; morning opens the headland path to Chapter 4. Do not change a scientific result or fabricate a completed investigation to advance a narrative transition.

### Printed certificates and status labels (v0.3.31)
Removable printed certificates have a separate named Take button; mounted exhibits remain directly inspectable. All text within a pale slot, including nested small labels, must use dark ink. Check actual foreground and background pairs, not just the parent button color.


### v0.3.32 — Wayside register and references

Wayside scientific leaves use the existing responsive Vale manuscript treatment: one illustrated surface on wide screens, readable text and symbolic diagram on narrow screens. No duplicate visible text or reveal button.


### v0.3.33 — Photographic railway mechanisms
Reuse the isolated brass-and-wood photographic handle with fixed plate, pivot and arc; register it beneath the carriage window at (250,370) on the 500-square scene. No decorative duplicate control.


### v0.3.34 — Level-track and acceleration refinement
Stop flags use distinct nonoverlapping grip lanes, textured edges and full accessible labels. Paper strip tab communicates retrieval; trace and optical grip sizes increase locally without scaling the scientific geometry.


### v0.3.35 — Drop and synchronization presentation
Distinguish clock channels by label and border, and show latched text in dark ink. Use a separate physical witness marker for a completed shutter event and a textured cam with a detent index. Preserve exact coordinate transforms under decorative artwork.


## v0.3.36 — Museum interaction and narrative review

Direct physical controls replace redundant side-button rows when a visible contact or lever is available; use keyboard focus and equivalent incremental operation. Released certificate acquisition uses the gold primary color. Recorder art uses separate photo layers and remains state linked.


## v0.3.37 — Railway and coastal continuity

Weathered documents use a safe opaque interior for live text at all tested widths; ragged edges and holes may obscure only nonessential material. Use direct visible controls with focus and hover affordances, and legible legends separated from map landmarks. Distinguish an enlarged scenic fragment from a native-resolution master in provenance.

### Physical paper and quiet detents (v0.3.38)
A recorder must show actual model-derived data on the exposed paper, not a decorative or fabricated trace. Registered photographic layers must not stretch unrelated fixtures into visibly distorted patches. Label a physical catch where the player can inspect and operate it. Trigger optical detent audio once per changed committed gesture; unchanged pointer samples are silent.

### v0.3.39 — Pacing and acceptance policy
The Chapter 3–4 planning allocation is approximately 70–80 and 40–50 minutes respectively, not a measured outcome or an enforced limit. Distinguish productive reasoning/exploration from operational friction. Preserve exact science, independent analog cylinders, local discovery and frozen earlier chapters. A chapter is not design-locked by numbering alone; record actual student, device, audiovisual and license acceptance and any unresolved gates.

### v0.3.41 audio consistency

Use isolated summed digital-output protection for supported completed regions; quiet defaults 10% ambience, 20% effects, 5% music; do not equate gain with operating-system volume. Measure individual recordings before adjusting trims (quiet forest requires compensation). Use room perspective and actual machine state; preserve regional score continuity. Trigger sound only for committed changes, throttle repetition and cap overlapping voices; cancel stale local cues when context ends. Verify real browser decoding/output as well as subjective listening; preserve existing preferences and avoid unrelated changes to frozen chapters.

### v0.4.00 — Chapter 4 foundations
Adopt the cardinal target map and existing Chapter 3 standards for staged modernization. No source artwork or apparatus layout changed yet. Baseline 30-case layout audit records oversized prototype dialogs; fix in workstation releases. Use title-based pre-reveal references to Harlan; no identity spoiler in early journals.

### v0.4.03 implementation note

Chapter 4 v0.4.01–03: use independent signed registers, compact measured-model plots with explicit axis units/scales, and physical controls. Do not demand intermediate guard-digit settings for a final prediction. Keep failed/successful outcomes legible; lock the physical control on verified completion.

### v0.4.04 — Instrument interaction and registration

When a scene zooms/crops, bind object targets to the same image-space transform. Avoid transparent navigation strips that intercept visible controls; use compact edge/corner arrows when required. Test nine interior points at five viewport sizes, not merely centre clicks. For a graph and three short controls, prefer a prominent full-width plot above three aligned columns. Out-of-range intermediate cylinder combinations remain editable; interlock the trial and show the invalid range rather than reverting the digit.

### v0.4.05 — Station UX consistency

Visually register every object target against the actual source photograph, including composite crops and each saved view. Test object existence and extent separately from hit samples; never attach a second target to blank railing/floor for a specification when one plate can present both records. Use in-scene backward/turn targets with directional cursors and touch/keyboard equivalents; no redundant room-footer Back control. Dialogs retain one clear Close action. Use grouped initial-speed expressions and proper subscripts in mathematical notes. Measure decoded audio and apply quiet protected mixes, not blanket gain.

### Directional navigation (v0.4.06)
All available backward scene navigation is bottom center; side corners are reserved for turning. No backward target at the one-way Unit 1 endpoint.


### v0.4.13 — Physical navigation and bound reference spreads
Use an actual photographed doorway, never a window or arbitrary upper edge, for room traversal. A successful instrument trial should leave a durable in-scene change: matched open door and lit receiver/door lamp, not a persistent simulated trajectory over real scenery. Preserve cursor-only left/right rotation and separate centre-bottom Back. For references, use the bound photographic spreads, with illustrated left leaf and live mathematical notation, colored edge and ValeHand for Vale-authored writing. Fit pages to normal laptop/tablet viewports, turn single leaves on short or narrow screens, and preserve overflow access for exceptional zoom. Never clip equations or use a second transcript beneath the book.

### Verified transport continuity (v0.4.19)

After solving a travel mechanism, enable repeatable physical transit where the story permits. Keep the established scene-local Back and physical operating grip; distinguish the recorded experiment from present location. Use truthful direction-specific art and commit saved location only on arrival, including skip/reduced motion. Preserve all evidence and unlocks on return.

### Scene ownership and audit evidence (v0.4.20)

A delayed apparatus stroke or trial frame belongs to its originating scene and investigation. Leaving, resetting or restoring must invalidate queued work; stale Skip handlers must never certify a new visit. Give each room its own audio routing identity even when it reuses an existing ambience. Audit actual registered artwork, physical grip targets, book edges, fixed result space and route feedback together; source inspection is not equivalent to rendered or human acceptance.

Travel overlays display the direction and a Skip animation control only. Keep timing values in the scientific instrument and journal, not as a clock or progress bar covering the first-person scenery.

### Campaign replacement (v0.4.21)

A campaign checkpoint must resume the chapter it records, not a superseded downstream visit. Explain replacement scope before confirmation; cancellation must preserve every save. Independent chapter assignments and linked Museum visits are not campaign replacement targets. A standalone checkpoint conflict must use the same destination mode as the restore.

## Phone interaction standard (v0.4.22)
Required actions must work without hover or a keyboard. Show direction arrows on touch devices and provide optional Find objects outlines without altering registered hotspot geometry. Aim for 44 × 44 CSS pixel touch targets; where artwork prevents that, provide a non-overlapping alternative. Compatible inspections expose the brass loupe and its equipped state; drag with the lens above the finger or tap the exact point. Suppress scrolling only on the active scan surface. Keep hidden markings undisclosed until examined. Test portrait and short landscape, rotation, cancellation and keyboard parity. Do not certify physical phone acceptance from source tests alone.

## Phone apparatus standard (v0.4.23)
Keep the two-row desktop instrument. In portrait allow natural height with reserved receipt space, and on short landscape put the graph beside the controls. Prefer vertical scroll to clipping or unreadable graph labels. Touch selections need visible feedback; signed digit swipes and explicit −/+ detents must use the same model path as keyboard controls, with no carry. Preserve 44px target height where possible, tap alternatives for levers and tickets, and ordinary scrolling outside control surfaces.

## Phone reference and navigation standard (v0.4.24)
Use a readable single-leaf layout on narrow/short screens with a genuine colored edge. Keep navigation and Close outside the paper; maintain the anchored leaf through rotation. Permit natural vertical overflow in small viewports or large text, but never clip math or bury content behind navigation. Earlier legacy books reflow with live diagrams and text. Do not enlarge overlapping art hotspots indiscriminately; an opt-in list must invoke the live named scene target, omit hidden/disabled targets and reject stale targets. Every compatible loupe surface offers an explicit examination alternative while equipped; reveal only on deliberate action.
