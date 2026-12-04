# The Lost Laboratory area style guide

Last reviewed release: v0.1.73

Use the coastal station as the reference for new areas. Keep its first-person exploration, physically grounded instruments, and evidence-led puzzles. Let each new location bring its own architecture, weather, materials, and sound.

## Scene and route design

- Compose each view around a place the player can recognize and an object or route they can act on. Use a square image for rooms and close navigation views. Reserve wider scenes for establishing views where the setting needs more space.
- Show connected spaces from consistent viewpoints. Use doors, stairs, window views, lighting, and familiar landmarks to establish direction. A new transition view should clarify the layout or change the player’s perspective. One intermediate view is enough for a short climb or passage.
- Place invisible hotspots over the illustrated object. Give every hotspot an accessible name and visible keyboard focus. Keep the optional hotspot highlight in the Field Satchel. In the Instrument House, show movement direction through the cursor only; on touch use the same invisible scene hotspots and optional assistance.
- In the Instrument House, Back is the explicitly defined physical backward exit; preserve route history for checkpoint navigation elsewhere. Save intermediate locations so a restored checkpoint resumes at the same view. Keep instrument retries and clue revisits quick.
- Keep each scene’s main route and working surface legible on a narrow phone. Check hotspot alignment at both phone and laptop sizes, including cropped approach views. Keep statue inspection on the figures and their pedestals. Put trail guidance on weathered wooden stakes planted along the edges of the path, not in the walking lane. Integrate sign art with scene perspective, foliage and contact shadows; use faded cursive scribbles, never arrows or visible hotspot boxes. Keep the readable message and transparent inspection target separate from the art.
- When a repair opens a new route, name the destination and point to a recognizable door, stair, or hatch. Put instructions on the apparatus, a nearby discoverable clue, or the instrument’s readout or receipt. Keep room views clear of floating instruction boxes. Signal a locked door through its latch and an accessible announcement.
- In route maps, show the player’s position and the places already visited. Style the map as a field blueprint and preserve a readable list for navigation without the diagram.

- Use a single viewpoint per landmark when the next image would only repeat a crop. Preserve travel at meaningful reveals and give repeat routes shorter links after the player establishes the connection.
- Provide three independently inspectable clues per playable subarea across its viewpoints. Assign stable evidence IDs and keep required measurements and operating cues at the apparatus or nearby.

## Art direction

- Start with believable materials, modest wear, and an identifiable source of light. The coastal station uses worn oak, cream plaster, aged brass, olive enamel, and cool ocean light.
- Carry prominent objects and lighting across adjacent views. Use a repeated window, doorway, or instrument to give the player a point of reference.
- Build instrument markings, values, status lamps, and accessible controls in the interface. Keep background art free of floating captions and generated lettering.
- Match the scale and contrast of physical traces to their scene. A beacon should sit on its receiver. Mask rain, mist, and repair effects to the relevant window, landscape, or mechanism. Keep repaired states recognizable under reduced motion and after checkpoint restore.
- Use higher-resolution art when it adds visible detail at play size. Preserve the framing of interactive objects and recheck their targets whenever art changes.
- Ground the title screen in the setting. The Arrival Hall illustration frames the starting choices with warm light and a compact brass title plate.

## Clues, books, and journals

- Use faded, lightly stained sticky-note artwork with small tears and worn or curled edges. Assign variants consistently by location, preserve clean central text margins, and render legible ink separately from the paper surface. Do not expose hidden clues or replace hotspots with visible boxes.

- Use the shared generated book, sticky-note and torn-paper assets; overlay real text and formulas. Never draw lined placeholder rectangles over discovery hotspots. Preserve keyboard focus and the optional highlight mode.

- Anchor click targets to painted furnishings or apparatus. Use the book spine, instrument face, or door hardware as the interactive object. Keep the scene free of floating rectangles that resemble generic placeholders.
- Present paper clues as legible handwritten notes a worker could have left on site. Use a natural voice, a modest paper edge, and a readable ink color. Use engraved brass for fixed ratings and specifications, and use stone for inscriptions.
- Open books as two facing pages with a visible center spine. Carry the binding color into the spread. Give manuals room to explain a mechanism and its controls. Let readers turn pages when a longer account warrants it.
- Record each distinct discovery once in the Research Journal and carry it through checkpoints. The red and blue books offer competing firsthand and official accounts. Use the brass loupe for optional secondary details while keeping essential readings plainly accessible.

## Puzzles and instruments

- Aim for a first-play chapter duration of 45–60 minutes, including calculations and retries. Do not add mandatory navigation to polish a room. Keep optional discovery and uncertainty propagation independent of progression. Use specified instrument uncertainty rather than equating it to display resolution.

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
- Keep Ambient at 10%, Effects at 20%, and Music at 5% as the station defaults. Honor saved settings and allow each channel to reach 0%.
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
- Prefer standalone square source renders at native high resolution. Preserve exact framing and inspect every object region when replacing art. Never accept baked navigation controls or release posters as room art. Native-resolution restoration of legacy images is only an interim improvement, not a substitute for a new source render. The new Clock Hall is 1254 × 1254; the other six principal rooms remain 512 × 512 pending dedicated replacement. Keep the actual interactive clock pendulum in the mechanism rather than overlaying a second bob on the room photograph.
- For transition views, restore available native detail without reusing identical stair scenes; keep landscape assets proportionate and remap inspection regions to the actual contained image. Lower staircase (519 square) and crossing (717 square) are recovered older original art; roof stair (600 square) is a clean crop of one new architectural render, not a full independent replacement. Middle stair, boarding and tower landing still need dedicated larger originals. The forward cursor hotspot is the single disembark control.

### Interlock feedback
- Do not silently disable the only physical action on a machine when a prerequisite is missing. A player may attempt the certification handle, but the mechanism must remain locked and explain exactly which prerequisite is missing in a local live status message. Update the message as each prerequisite is satisfied. A completed press remains stamped and cannot issue duplicate certificates.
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
